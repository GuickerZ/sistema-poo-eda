import { Pedido } from '../models/Order.js';

/**
 * [PILAR DA ABSTRAÇÃO]
 * Esta classe abstrata define o contrato para qualquer tipo de notificação.
 * Ela não pode ser instanciada diretamente (new NotificacaoBase), servindo apenas
 * como molde para subclasses mais específicas.
 */
export abstract class NotificacaoBase {
  /**
   * [PILAR DA HERANÇA]
   * O modificador 'protected' permite que as classes filhas (Email, Webhook)
   * acessem e reutilizem esta propriedade 'destinatario', evitando duplicação de código.
   */
  protected destinatario: string;

  constructor(destinatario: string) {
    this.destinatario = destinatario;
  }

  // Método abstrato: Obriga as subclasses a implementarem sua própria lógica de envio.
  abstract enviar(pedido: Pedido): void;
}