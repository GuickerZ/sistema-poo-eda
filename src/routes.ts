import { Router } from 'express';
import { criarPedido, buscarPedido, receberWebhook } from './controllers/orderController.js';
import { simularPagamento } from './controllers/paymentController.js';

const router = Router();

// Rotas traduzidas para português para o projeto final
router.post('/pedidos', criarPedido);
router.get('/pedidos/:id', buscarPedido);
router.post('/simular-pagamento', simularPagamento);

// Rota REAL para receber o disparo do Webhook (Teste de Integração)
router.post('/webhook-teste', receberWebhook);

export { router };