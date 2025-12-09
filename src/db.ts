import { JSONFilePreset } from 'lowdb/node';
import { DadosPedido } from './models/Order.js';
import path from 'path';
import os from 'os';

// Definição do Esquema do Banco de Dados
export interface EsquemaBanco {
  pedidos: DadosPedido[];
}

const dadosIniciais: EsquemaBanco = { pedidos: [] };

// Lógica para definir o caminho do arquivo
// Se estiver na Vercel (Ambiente Serverless), usamos /tmp (único lugar com permissão de escrita)
// Se estiver local, usa o diretório atual
const isVercel = process.env.VERCEL === '1';
const dbPath = isVercel 
  ? path.join('/tmp', 'database.json') 
  : 'database.json';

// Inicialização do LowDB
export const db = await JSONFilePreset<EsquemaBanco>(dbPath, dadosIniciais);