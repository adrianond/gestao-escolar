import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { FormsModule } from '@angular/forms';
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
  selector: 'app-editar-matricula',
  standalone: true,
  imports: [
    ReactiveFormsModule, FormsModule,
    MatFormFieldModule, MatInputModule, MatButtonModule,
    MatDatepickerModule, MatNativeDateModule,
    MatCardModule, MatProgressSpinnerModule, MatSnackBarModule,
  ],
  templateUrl: './editar-matricula.component.html',
  styleUrl: './editar-matricula.component.css'
})
export class EditarMatriculaComponent implements OnInit {
  id: string | null = null;
  loading = false;
  carregando = false;
  idBusca = '';

  form = this.fb.group({
    alunoId: ['', Validators.required],
    curso: ['', Validators.required],
    turma: ['', Validators.required],
    dataMatricula: [null as Date | null, Validators.required],
    dataUltimoPagamento: [null as Date | null, Validators.required],
  });

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private matriculaService: MatriculaService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id');
    if (this.id) this.carregarMatricula(this.id);
  }

  buscarPorId() {
    if (this.idBusca.trim()) this.router.navigate(['/matriculas/editar', this.idBusca.trim()]);
  }

  carregarMatricula(id: string) {
    this.carregando = true;
    this.matriculaService.buscarPorId(id).subscribe({
      next: (m) => {
        this.form.patchValue({
          alunoId: m.alunoId,
          curso: m.curso,
          turma: m.turma,
          dataMatricula: m.dataMatricula ? new Date(m.dataMatricula + 'T00:00:00') : null,
          dataUltimoPagamento: m.dataUltimoPagamento ? new Date(m.dataUltimoPagamento + 'T00:00:00') : null,
        });
        this.carregando = false;
      },
      error: () => {
        this.snackBar.open('Matrícula não encontrada.', 'Fechar', { duration: 3000 });
        this.carregando = false;
      }
    });
  }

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
    this.matriculaService.alterar(this.id!, matricula as any).subscribe({
      next: () => {
        this.snackBar.open('Matrícula alterada com sucesso!', 'Fechar', { duration: 3000 });
        this.router.navigate(['/matriculas/consultar']);
      },
      error: () => {
        this.snackBar.open('Erro ao alterar matrícula.', 'Fechar', { duration: 3000 });
        this.loading = false;
      }
    });
  }

  cancelar() { this.router.navigate(['/matriculas/consultar']); }
}
