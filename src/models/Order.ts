import { nanoid } from 'nanoid';

// Interface para tipagem dos itens
export interface Item {
  nome: string;
  preco: number;
  quantidade: number;
}

// Interface para persistência no banco (LowDB)
export interface DadosPedido {
  id: string;
  nomeCliente: string;
  itens: Item[];
  total: number;
  status: 'PENDENTE' | 'PAGO';
  criadoEm: string;
}

/**
 * [PILAR DA ABSTRAÇÃO]
 * A classe Pedido representa um conceito do mundo real simplificado para o sistema.
 * Escondemos a complexidade de como os dados são calculados ou formatados, expondo
 * apenas métodos públicos claros para interação (como marcarComoPago ou acessar o total).
 */
export class Pedido {
  /**
   * [PILAR DO ENCAPSULAMENTO]
   * Utilizamos modificadores de acesso 'private' para proteger o estado interno do objeto.
   * Nenhuma classe externa pode alterar o 'id' ou 'total' diretamente, garantindo a
   * integridade dos dados e evitando estados inválidos.
   */
  private _id: string;
  private _nomeCliente: string;
  private _itens: Item[];
  private _status: 'PENDENTE' | 'PAGO';
  private _criadoEm: Date;

  constructor(nomeCliente: string, itens: Item[]) {
    this._id = nanoid();
    this._nomeCliente = nomeCliente;
    this._itens = itens;
    this._status = 'PENDENTE';
    this._criadoEm = new Date();
  }

  // Getters públicos para leitura controlada das propriedades privadas
  public get id(): string { return this._id; }
  public get nomeCliente(): string { return this._nomeCliente; }
  public get status(): string { return this._status; }
  
  // O cálculo do total é encapsulado na classe. Se a regra mudar, mudamos apenas aqui.
  public get total(): number { return this.calcularTotal(); }

  private calcularTotal(): number {
    return this._itens.reduce((acc, item) => acc + (item.preco * item.quantidade), 0);
  }

  /**
   * Método público para alteração de estado controlada.
   * Impede, por exemplo, que um pedido seja "despago" ou alterado incorretamente.
   */
  public marcarComoPago(): void {
    if (this._status === 'PENDENTE') {
      this._status = 'PAGO';
    }
  }

  // Serialização para salvar no banco de dados
  public paraJSON(): DadosPedido {
    return {
      id: this._id,
      nomeCliente: this._nomeCliente,
      itens: this._itens,
      total: this.total,
      status: this._status,
      criadoEm: this._criadoEm.toISOString()
    };
  }

  // Factory method para reconstruir o objeto a partir do banco
  public static doJSON(dados: DadosPedido): Pedido {
    const pedido = new Pedido(dados.nomeCliente, dados.itens);
    (pedido as any)._id = dados.id;
    (pedido as any)._status = dados.status;
    (pedido as any)._criadoEm = new Date(dados.criadoEm);
    return pedido;
  }
}