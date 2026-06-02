import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { DatePipe } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { AlunoService } from '../../../core/services/aluno.service';
import { Aluno } from '../../../models/aluno.model';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-listar-alunos',
  standalone: true,
  imports: [
    RouterModule, DatePipe,
    MatTableModule, MatButtonModule, MatIconModule, MatCardModule,
    MatProgressSpinnerModule, MatSnackBarModule, MatDialogModule,
  ],
  templateUrl: './listar-alunos.component.html',
  styleUrl: './listar-alunos.component.css'
})
export class ListarAlunosComponent implements OnInit {
  alunos: Aluno[] = [];
  loading = false;
  colunas = ['nome', 'email', 'cpf', 'dataNascimento', 'status', 'acoes'];

  constructor(
    private alunoService: AlunoService,
    private router: Router,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) {}

  ngOnInit() { this.carregar(); }

  carregar() {
    this.loading = true;
    this.alunoService.listar().subscribe({
      next: (dados) => { this.alunos = dados; this.loading = false; },
      error: () => {
        this.snackBar.open('Erro ao carregar alunos.', 'Fechar', { duration: 3000 });
        this.loading = false;
      }
    });
  }

  editar(aluno: Aluno) {
    this.router.navigate(['/alunos/editar', aluno.id], { state: { aluno } });
  }

  confirmarExclusao(aluno: Aluno) {
    this.dialog.open(ConfirmDialogComponent, {
      data: { mensagem: `Deseja excluir o aluno "${aluno.nome}"?` }
    }).afterClosed().subscribe(ok => { if (ok) this.excluir(aluno.id!); });
  }

  private excluir(id: string) {
    this.alunoService.excluir(id).subscribe({
      next: () => {
        this.snackBar.open('Aluno excluído com sucesso!', 'Fechar', { duration: 3000 });
        this.carregar();
      },
      error: () => this.snackBar.open('Erro ao excluir aluno.', 'Fechar', { duration: 3000 })
    });
  }
}
