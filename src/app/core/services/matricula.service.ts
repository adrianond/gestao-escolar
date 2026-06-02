import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Matricula } from '../../models/matricula.model';

@Injectable({ providedIn: 'root' })
export class MatriculaService {
  private readonly base = `${environment.apiUrl}/matriculas`;

  constructor(private http: HttpClient) {}

  buscarPorId(id: string): Observable<Matricula> {
    return this.http.get<Matricula>(`${this.base}/${id}`);
  }

  cadastrar(matricula: Matricula): Observable<any> {
    return this.http.post(this.base, matricula);
  }

  alterar(id: string, matricula: Matricula): Observable<any> {
    return this.http.put(`${this.base}/${id}`, matricula);
  }

  alterarStatus(id: string, status: string): Observable<any> {
    return this.http.put(`${this.base}/${id}/status`, { statusMatricula: status });
  }
}
