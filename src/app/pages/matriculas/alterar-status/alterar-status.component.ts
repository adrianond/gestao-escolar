import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatriculaService } from '../../../core/services/matricula.service';

@Component({
  selector: 'app-alterar-status',
  standalone: true,
  imports: [
    FormsModule,
    MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule,
    MatCardModule, MatProgressSpinnerModule, MatSnackBarModule,
  ],
  templateUrl: './alterar-status.component.html',
  styleUrl: './alterar-status.component.css'
})
export class AlterarStatusComponent implements OnInit {
  idMatricula = '';
  statusSelecionado = '';
  loading = false;
  sucesso = false;

  readonly opcoesStatus = ['ATIVA', 'CANCELADA', 'TRANCADA'];

  constructor(
    private matriculaService: MatriculaService,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.queryParamMap.get('id');
    if (id) this.idMatricula = id;
  }

  alterar() {
    if (!this.idMatricula.trim() || !this.statusSelecionado) return;
    this.loading = true;
    this.sucesso = false;
    this.matriculaService.alterarStatus(this.idMatricula.trim(), this.statusSelecionado).subscribe({
      next: () => {
        this.sucesso = true;
        this.loading = false;
        this.snackBar.open('Status alterado com sucesso!', 'Fechar', { duration: 3000 });
      },
      error: () => {
        this.snackBar.open('Erro ao alterar status.', 'Fechar', { duration: 3000 });
        this.loading = false;
      }
    });
  }
}
