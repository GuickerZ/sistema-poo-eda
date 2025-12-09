import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { router } from './routes.js';
import { barramento, TipoEvento } from './event-bus.js';
import { db } from './db.js';
import { Pedido } from './models/Order.js';
import { NotificacaoEmail } from './notifications/EmailNotification.js';
import { NotificacaoWebhook } from './notifications/WebhookNotification.js';
import { NotificacaoBase } from './notifications/NotificationBase.js';
import { logger } from './utils/logger.js';
dotenv.config();

// 👻 Obrigado pela segunda chance, professora S2! :) -- Guilherme

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json() as any);

// Configura o Express para servir a interface visual (Frontend na pasta public)
app.use(express.static(path.join(__dirname, '../public')) as any);

app.use(router);

const PORTA = process.env.PORT || 3000;

// --- CONFIGURAÇÃO DO PADRÃO OBSERVER (EVENT LISTENERS) ---

// 1. Persistência
barramento.on(TipoEvento.PEDIDO_CRIADO, async (pedido: Pedido) => {
  try {
    logger.info(`[Observer] Evento capturado: ${TipoEvento.PEDIDO_CRIADO}`);
    await db.update(({ pedidos }) => pedidos.push(pedido.paraJSON()));
    logger.info("[Persistência] Pedido salvo no LowDB com sucesso.");
  } catch (err) {
    console.error("Erro ao persistir pedido:", err);
  }
});

// 2. Regra de Negócio
barramento.on(TipoEvento.PAGAMENTO_RECEBIDO, async ({ idPedido, valor }) => {
  try {
    logger.info(`[Observer] Evento capturado: ${TipoEvento.PAGAMENTO_RECEBIDO}`);

    const indexPedido = db.data.pedidos.findIndex(p => p.id === idPedido);
    if (indexPedido === -1) return;

    const dados = db.data.pedidos[indexPedido];
    const pedido = Pedido.doJSON(dados);

    // Encapsulamento
    pedido.marcarComoPago();
    
    // Atualiza no banco
    await db.update(({ pedidos }) => {
      pedidos[indexPedido] = pedido.paraJSON();
    });

    logger.info("[Domínio] Status do pedido atualizado para PAGO.");
    
    // Dispara novo evento
    barramento.emitirPedidoPago(pedido);

  } catch (err) {
    console.error("Erro ao processar pagamento:", err);
  }
});

// 3. Integração (Notificações)
barramento.on(TipoEvento.PEDIDO_PAGO, (pedido: Pedido) => {
  try {
    logger.info(`[Observer] Evento capturado: ${TipoEvento.PEDIDO_PAGO} - Iniciando notificações.`);

    // Ajuste da URL do Webhook dependendo do ambiente
    const baseUrl = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : `http://localhost:${PORTA}`;
    const urlWebhook = `${baseUrl}/webhook-teste`;

    const notificadores: NotificacaoBase[] = [
      new NotificacaoEmail('aluno@discente.ifpe.edu.br'),
      new NotificacaoWebhook(urlWebhook)
    ];

    notificadores.forEach(notificador => {
      notificador.enviar(pedido);
    });
  } catch (err) {
    console.error("Erro no envio de notificações:", err);
  }
});

// Inicialização do servidor (apenas se não estiver rodando como serverless function exportada)
if (process.env.VERCEL !== '1') {
  app.listen(PORTA, () => {
    console.log(`\n>>> Servidor iniciado na porta ${PORTA}`);
    console.log(`>>> Acesse o Dashboard Visual em: http://localhost:${PORTA}`);
  });
}

// Export para Vercel
export default app;