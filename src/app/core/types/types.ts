export interface Curso {
  id?: number;
  titulo: string;
  instrutor: string;
  preco: number;
  duracao_horas: number;
  categoria: string;
  descricao_curta: string;
  avaliacao_media: number;
  total_alunos: number;
}


export interface Cliente {
  id?: number;
  nome: string;
  email: string;
  senha?: string; 
  ativo: boolean;
  criado_em: string;
}
