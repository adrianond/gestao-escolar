import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterModule, MatCardModule, MatIconModule, MatButtonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  cards = [
    {
      titulo: 'Listar Alunos',
      descricao: 'Visualize todos os alunos cadastrados',
      icone: 'group',
      rota: '/alunos'
    },
    {
      titulo: 'Cadastrar Aluno',
      descricao: 'Adicione um novo aluno ao sistema',
      icone: 'person_add',
      rota: '/alunos/novo'
    },
    {
      titulo: 'Verificar Acesso',
      descricao: 'Verifique se um aluno pode entrar na instituição',
      icone: 'verified_user',
      rota: '/alunos/acesso'
    },
    {
      titulo: 'Cadastrar Matrícula',
      descricao: 'Realize a matrícula de um aluno em um curso',
      icone: 'assignment',
      rota: '/matriculas/nova'
    }
  ];
}
