import { NotificacaoBase } from './NotificationBase.js';
import { Pedido } from '../models/Order.js';
import { logger } from '../utils/logger.js';

// Herança: Estende a funcionalidade base da NotificacaoBase
export class NotificacaoEmail extends NotificacaoBase {
  
  /**
   * [PILAR DO POLIMORFISMO]
   * Sobrescrita do método 'enviar'. Para esta classe específica, 'enviar' significa
   * formatar um texto de e-mail e registrar a saída. O sistema chamador não precisa
   * saber os detalhes desta implementação.
   */
  public enviar(pedido: Pedido): void {
    const mensagem = `
      [SIMULAÇÃO DE EMAIL]
      DE: no-reply@discente.ifpe.edu.br
      PARA: ${this.destinatario}
      ASSUNTO: Pedido #${pedido.id} Aprovado!
      CORPO: Olá ${pedido.nomeCliente}, confirmamos o pagamento de R$ ${pedido.total.toFixed(2)}.
    `;
    
    logger.info("Módulo de E-mail acionado:", mensagem);
  }
}