// Arquivo centralizador de strings
export const STRINGS = {
  LOGS: {
    SERVIDOR_INICIADO: "🚀 Servidor rodando na porta",
    DB_CONECTADO: "💾 Banco de dados (LowDB) inicializado.",
    LISTENER_REGISTRADO: "Ouvinte de evento registrado para:",
    PEDIDO_PERSISTIDO: "✅ PEDIDO SALVO NO BANCO:",
    PAGAMENTO_PROCESSADO: "💰 PAGAMENTO PROCESSADO E APROVADO:",
    PAGAMENTO_RECUSADO: "❌ PAGAMENTO RECUSADO:",
    NOTIFICACAO_ENVIADA: "📨 NOTIFICAÇÃO ENVIADA:",
    ERRO_GENERICO: "⚠️ Ocorreu um erro interno:"
  },
  HTTP: {
    PEDIDO_CRIADO: "Pedido criado com sucesso. Status inicial: PENDENTE.",
    PEDIDO_NAO_ENCONTRADO: "Erro: Pedido não encontrado com este ID.",
    DADOS_INVALIDOS: "Erro: Dados do pedido inválidos (nome ou itens faltando).",
    PAGAMENTO_RECEBIDO: "Pagamento aceito. Processamento iniciado.",
    PAGAMENTO_VALOR_INVALIDO: "Erro: Valor do pagamento deve ser positivo.",
    ERRO_INTERNO: "Erro interno do servidor."
  },
  NOTIFICACOES: {
    ASSUNTO_EMAIL: "Atualização do Seu Pedido",
    CORPO_EMAIL_PAGO: "Boas notícias! Seu pagamento foi confirmado e estamos preparando seu envio.",
    PAYLOAD_WEBHOOK: "Enviando dados para sistema externo (ERP)..."
  },
  STATUS: {
    PENDENTE: "PENDENTE",
    PAGO: "PAGO"
  }
};