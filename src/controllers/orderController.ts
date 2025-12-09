import { Request, Response } from 'express';
import { Pedido } from '../models/Order.js';
import { barramento } from '../event-bus.js';
import { logger } from '../utils/logger.js';

export const criarPedido = async (req: any, res: any) => {
  try {
    const { nomeCliente, itens } = req.body;
    
    // Validação básica de entrada
    if (!nomeCliente || !itens || itens.length === 0) {
      return res.status(400).json({ 
        erro: "Dados inválidos. Informe 'nomeCliente' e uma lista de 'itens'.",
      });
    }

    // Instanciação da classe de domínio (Abstração)
    const novoPedido = new Pedido(nomeCliente, itens);

    // Dispara evento para processamento assíncrono (Observer)
    // O controller não precisa saber como salvar no banco, apenas avisa que o pedido existe.
    barramento.emitirPedidoCriado(novoPedido);

    res.status(201).json({
      mensagem: "Pedido criado com sucesso. Status: PENDENTE.",
      idPedido: novoPedido.id,
      dados: novoPedido.paraJSON()
    });
  } catch (error) {
    res.status(500).json({ erro: "Erro interno ao processar pedido." });
  }
};

export const buscarPedido = async (req: any, res: any) => {
  try {
    // Importação dinâmica para evitar dependência circular na inicialização
    const { db } = await import('../db.js');
    const dadosPedido = db.data.pedidos.find(p => p.id === req.params.id);
    
    if (!dadosPedido) {
      return res.status(404).json({ mensagem: "Pedido não encontrado." });
    }
    
    return res.json(dadosPedido);
  } catch (error) {
    return res.status(500).json({ erro: "Erro interno do servidor." });
  }
};

// Endpoint para simular o sistema externo recebendo o Webhook
export const receberWebhook = async (req: any, res: any) => {
  const payload = req.body;
  logger.info("📡 [SISTEMA EXTERNO] Webhook recebido com sucesso!", payload);
  
  // Simula um delay de processamento externo
  setTimeout(() => {
    console.log("   ✅ [SISTEMA EXTERNO] Dados processados pelo ERP.");
  }, 500);

  return res.status(200).json({ recebido: true, timestamp: new Date().toISOString() });
};