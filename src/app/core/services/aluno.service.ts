import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { Aluno, RespostaAcesso } from '../../models/aluno.model';

@Injectable({ providedIn: 'root' })
export class AlunoService {
  private readonly base = `${environment.apiUrl}/alunos`;

  constructor(private http: HttpClient) {}

  listar(): Observable<Aluno[]> {
    return this.http.get<Aluno[]>(this.base);
  }

  buscarPorId(id: string): Observable<Aluno> {
    return this.http.get<Aluno>(`${this.base}/${id}`);
  }

  cadastrar(aluno: Aluno): Observable<any> {
    return this.http.post(this.base, aluno);
  }

  alterar(id: string, aluno: Aluno): Observable<any> {
    return this.http.put(`${this.base}/${id}`, aluno);
  }

  excluir(id: string): Observable<any> {
    return this.http.delete(`${this.base}/${id}`);
  }

  verificarAcesso(cpf: string): Observable<RespostaAcesso> {
  return this.http.get<any>(`${environment.apiUrl}/acesso/${cpf}`).pipe(
    map(resp => typeof resp.body === 'string' ? JSON.parse(resp.body) : resp)
  );
}
}
