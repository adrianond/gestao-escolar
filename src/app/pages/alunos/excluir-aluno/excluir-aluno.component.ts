import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { AlunoService } from '../../../core/services/aluno.service';
import { Aluno } from '../../../models/aluno.model';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-excluir-aluno',
  standalone: true,
  imports: [
    FormsModule, DatePipe,
    MatFormFieldModule, MatInputModule, MatButtonModule,
    MatCardModule, MatIconModule, MatProgressSpinnerModule,
    MatSnackBarModule, MatDialogModule,
  ],
  templateUrl: './excluir-aluno.component.html',
  styleUrl: './excluir-aluno.component.css'
})
export class ExcluirAlunoComponent {
  idBusca = '';
  aluno: Aluno | null = null;
  loading = false;
  excluindo = false;

  constructor(
    private alunoService: AlunoService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) {}

  buscar() {
    if (!this.idBusca.trim()) return;
    this.loading = true;
    this.aluno = null;
    this.alunoService.buscarPorId(this.idBusca.trim()).subscribe({
      next: (dados) => { this.aluno = dados; this.loading = false; },
      error: () => {
        this.snackBar.open('Aluno não encontrado.', 'Fechar', { duration: 3000 });
        this.loading = false;
      }
    });
  }

  confirmarExclusao() {
    this.dialog.open(ConfirmDialogComponent, {
      data: { mensagem: `Deseja excluir permanentemente o aluno "${this.aluno!.nome}"?` }
    }).afterClosed().subscribe(ok => { if (ok) this.excluir(); });
  }

  private excluir() {
    this.excluindo = true;
    this.alunoService.excluir(this.aluno!.id!).subscribe({
      next: () => {
        this.snackBar.open('Aluno excluído com sucesso!', 'Fechar', { duration: 3000 });
        this.aluno = null;
        this.idBusca = '';
        this.excluindo = false;
      },
      error: () => {
        this.snackBar.open('Erro ao excluir aluno.', 'Fechar', { duration: 3000 });
        this.excluindo = false;
      }
    });
  }
}
