import { EventEmitter } from 'events';
import { Pedido } from './models/Order.js';

export enum TipoEvento {
  PEDIDO_CRIADO = 'pedido.criado',
  PAGAMENTO_RECEBIDO = 'pagamento.recebido',
  PEDIDO_PAGO = 'pedido.pago'
}

/**
 * [PADRÃO DE PROJETO: OBSERVER]
 * A classe BarramentoEventos atua como o "Subject" (ou Event Bus).
 * Ela permite o desacoplamento total entre quem emite um evento (ex: Controller de Pagamento)
 * e quem reage a ele (ex: enviadores de e-mail, logs, banco de dados).
 * 
 * Benefício Arquitetural: Se precisarmos adicionar SMS no futuro, basta criar um novo ouvinte,
 * sem alterar o código do Controller de Pagamento.
 */
export class BarramentoEventos extends EventEmitter {
  
  public emitirPedidoCriado(pedido: Pedido) {
    this.emit(TipoEvento.PEDIDO_CRIADO, pedido);
  }

  public emitirPagamentoRecebido(idPedido: string, valor: number) {
    this.emit(TipoEvento.PAGAMENTO_RECEBIDO, { idPedido, valor });
  }

  public emitirPedidoPago(pedido: Pedido) {
    this.emit(TipoEvento.PEDIDO_PAGO, pedido);
  }
}

// Singleton: Exportamos uma única instância para ser usada em toda a aplicação.
export const barramento = new BarramentoEventos();