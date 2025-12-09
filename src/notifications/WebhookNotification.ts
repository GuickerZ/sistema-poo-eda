import { NotificacaoBase } from './NotificationBase.js';
import { Pedido } from '../models/Order.js';
import { logger } from '../utils/logger.js';

// Herança: Estende a funcionalidade base da NotificacaoBase
export class NotificacaoWebhook extends NotificacaoBase {
  
  /**
   * [PILAR DO POLIMORFISMO]
   * Sobrescrita do método 'enviar'. 
   * AQUI ACONTECE UM DISPARO REAL HTTP PARA A ROTA DE TESTE.
   */
  public async enviar(pedido: Pedido): Promise<void> {
    const payload = {
      evento: 'ORDER_PAID',
      destino: this.destinatario,
      timestamp: new Date().toISOString(),
      dados: pedido.paraJSON()
    };
    
    logger.info("🔄 [Webhook] Preparando disparo HTTP POST...", { url: this.destinatario });

    try {
      // Disparo real usando fetch do Node.js
      const response = await fetch(this.destinatario, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        logger.info(`✅ [Webhook] Sucesso! Servidor respondeu status ${response.status}`);
      } else {
        logger.error(`❌ [Webhook] Falha. Servidor respondeu status ${response.status}`);
      }
    } catch (error) {
      logger.error("❌ [Webhook] Erro de conexão:", error);
    }
  }
}