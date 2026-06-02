export interface Matricula {
  id?: string;
  alunoId: string;
  curso: string;
  turma: string;
  dataMatricula: string;
  statusMatricula?: string;
  dataUltimoPagamento: string;
}
