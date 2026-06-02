export interface Aluno {
  id?: string;
  nome: string;
  email: string;
  cpf: string;
  dataNascimento: string;
  status?: string;
}

export interface RespostaAcesso {
  acesso: boolean;
  motivo: string;
  aluno?: string;
  curso?: string;
  turma?: string;
}
