import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AlunoService } from '../../../core/services/aluno.service';

@Component({
  selector: 'app-cadastrar-aluno',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule, MatInputModule, MatButtonModule,
    MatDatepickerModule, MatNativeDateModule,
    MatCardModule, MatProgressSpinnerModule, MatSnackBarModule,
  ],
  templateUrl: './cadastrar-aluno.component.html',
  styleUrl: './cadastrar-aluno.component.css'
})
export class CadastrarAlunoComponent {
  loading = false;

  form = this.fb.group({
    nome: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    cpf: ['', [Validators.required, Validators.pattern(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/)]],
    dataNascimento: [null as Date | null, Validators.required]
  });

  constructor(
    private fb: FormBuilder,
    private alunoService: AlunoService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  formatarCpf(event: Event) {
    const input = event.target as HTMLInputElement;
    let v = input.value.replace(/\D/g, '').slice(0, 11);
    v = v.replace(/(\d{3})(\d)/, '$1.$2')
         .replace(/(\d{3})(\d)/, '$1.$2')
         .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    this.form.get('cpf')?.setValue(v, { emitEvent: false });
  }

  salvar() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading = true;
    const { dataNascimento, ...resto } = this.form.value;
    const aluno = { ...resto, dataNascimento: (dataNascimento as Date).toISOString().split('T')[0] };
    this.alunoService.cadastrar(aluno as any).subscribe({
      next: () => {
        this.snackBar.open('Aluno cadastrado com sucesso!', 'Fechar', { duration: 3000 });
        this.router.navigate(['/alunos']);
      },
      error: () => {
        this.snackBar.open('Erro ao cadastrar aluno.', 'Fechar', { duration: 3000 });
        this.loading = false;
      }
    });
  }

  cancelar() { this.router.navigate(['/alunos']); }
}
