import { Request, Response } from 'express';
import { barramento } from '../event-bus.js';
import { db } from '../db.js';
import { Pedido } from '../models/Order.js';

export const simularPagamento = async (req: any, res: any) => {
  try {
    const { idPedido, valor } = req.body;

    // Validações de entrada
    if (!valor || valor <= 0) return res.status(400).json({ erro: "O valor do pagamento deve ser positivo." });
    if (!idPedido) return res.status(400).json({ erro: "ID do pedido é obrigatório." });

    await db.read(); 
    const dadosPedido = db.data.pedidos.find(p => p.id === idPedido);

    if (!dadosPedido) return res.status(404).json({ erro: "Pedido não encontrado no banco de dados." });

    // Hidratação: Transforma dados brutos do JSON em Objeto de Domínio (Abstração)
    const pedido = Pedido.doJSON(dadosPedido);

    if (pedido.status === 'PAGO') {
      return res.status(400).json({ erro: "Este pedido já foi pago anteriormente." });
    }

    // Regra de Negócio: Verifica se o valor é suficiente
    if (valor < pedido.total) {
      return res.status(400).json({ 
        erro: "Pagamento insuficiente.",
        esperado: pedido.total,
        recebido: valor,
        faltam: pedido.total - valor
      });
    }

    let msg = "Pagamento aprovado com sucesso.";
    if (valor > pedido.total) {
      msg = `Pagamento aprovado (Troco: R$ ${(valor - pedido.total).toFixed(2)})`;
    }

    // Padrão Observer: Emite evento para que outros módulos (Email, Logs) reajam
    barramento.emitirPagamentoRecebido(idPedido, Number(valor));

    res.json({ mensagem: msg, status: "APROVADO" });

  } catch (error) {
    res.status(500).json({ erro: "Erro interno ao processar pagamento." });
  }
};