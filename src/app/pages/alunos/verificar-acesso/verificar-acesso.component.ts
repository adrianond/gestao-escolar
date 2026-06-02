import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AlunoService } from '../../../core/services/aluno.service';
import { RespostaAcesso } from '../../../models/aluno.model';

@Component({
  selector: 'app-verificar-acesso',
  standalone: true,
  imports: [
    FormsModule,
    MatFormFieldModule, MatInputModule, MatButtonModule,
    MatCardModule, MatIconModule, MatProgressSpinnerModule, MatSnackBarModule,
  ],
  templateUrl: './verificar-acesso.component.html',
  styleUrl: './verificar-acesso.component.css'
})
export class VerificarAcessoComponent {
  cpf = '';
  loading = false;
  resultado: RespostaAcesso | null = null;

  constructor(
    private alunoService: AlunoService,
    private snackBar: MatSnackBar
  ) {}

  formatarCpf(event: Event) {
    const input = event.target as HTMLInputElement;
    let v = input.value.replace(/\D/g, '').slice(0, 11);
    v = v.replace(/(\d{3})(\d)/, '$1.$2')
         .replace(/(\d{3})(\d)/, '$1.$2')
         .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    this.cpf = v;
  }

  verificar() {
    if (!this.cpf.trim()) return;
    this.loading = true;
    this.resultado = null;
    const cpfLimpo = this.cpf.replace(/\D/g, '');
    this.alunoService.verificarAcesso(cpfLimpo).subscribe({
      next: (resp) => { this.resultado = resp; this.loading = false; },
      error: (err) => {
        const motivo = err?.error?.motivo ?? 'Erro ao verificar acesso.';
        this.snackBar.open(motivo, 'Fechar', { duration: 3000 });
        this.loading = false;
      }
    });
  }
}
