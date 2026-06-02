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
import { MatriculaService } from '../../../core/services/matricula.service';

@Component({
  selector: 'app-cadastrar-matricula',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule, MatInputModule, MatButtonModule,
    MatDatepickerModule, MatNativeDateModule,
    MatCardModule, MatProgressSpinnerModule, MatSnackBarModule,
  ],
  templateUrl: './cadastrar-matricula.component.html',
  styleUrl: './cadastrar-matricula.component.css'
})
export class CadastrarMatriculaComponent {
  loading = false;

  form = this.fb.group({
    alunoId: ['', Validators.required],
    curso: ['', Validators.required],
    turma: ['', Validators.required],
    dataMatricula: [null as Date | null, Validators.required],
    dataUltimoPagamento: [null as Date | null, Validators.required],
  });

  constructor(
    private fb: FormBuilder,
    private matriculaService: MatriculaService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  private toISO(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  salvar() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading = true;
    const { dataMatricula, dataUltimoPagamento, ...resto } = this.form.value;
    const matricula = {
      ...resto,
      dataMatricula: this.toISO(dataMatricula as Date),
      dataUltimoPagamento: this.toISO(dataUltimoPagamento as Date),
    };
    this.matriculaService.cadastrar(matricula as any).subscribe({
      next: () => {
        this.snackBar.open('Matrícula cadastrada com sucesso!', 'Fechar', { duration: 3000 });
        this.router.navigate(['/matriculas/consultar']);
      },
      error: () => {
        this.snackBar.open('Erro ao cadastrar matrícula.', 'Fechar', { duration: 3000 });
        this.loading = false;
      }
    });
  }

  cancelar() { this.router.navigate(['/matriculas/consultar']); }
}
