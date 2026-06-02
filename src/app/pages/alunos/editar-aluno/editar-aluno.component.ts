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
import { AlunoService } from '../../../core/services/aluno.service';
import { Aluno } from '../../../models/aluno.model';

@Component({
  selector: 'app-editar-aluno',
  standalone: true,
  imports: [
    ReactiveFormsModule, FormsModule,
    MatFormFieldModule, MatInputModule, MatButtonModule,
    MatDatepickerModule, MatNativeDateModule,
    MatCardModule, MatProgressSpinnerModule, MatSnackBarModule,
  ],
  templateUrl: './editar-aluno.component.html',
  styleUrl: './editar-aluno.component.css'
})
export class EditarAlunoComponent implements OnInit {
  id: string | null = null;
  loading = false;
  carregando = false;
  idBusca = '';

  form = this.fb.group({
    nome: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    cpf: ['', [Validators.required, Validators.pattern(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/)]],
    dataNascimento: [null as Date | null, Validators.required]
  });

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private alunoService: AlunoService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id');
    if (!this.id) return;
    const state = history.state as { aluno?: Aluno };
    if (state?.aluno?.id === this.id) {
      this.preencherForm(state.aluno);
    } else {
      this.carregarAluno(this.id);
    }
  }

  private preencherForm(aluno: Aluno) {
    this.form.patchValue({
      nome: aluno.nome,
      email: aluno.email,
      cpf: aluno.cpf,
      dataNascimento: aluno.dataNascimento ? new Date(aluno.dataNascimento + 'T00:00:00') : null
    });
  }

  buscarPorId() {
    if (this.idBusca.trim()) this.router.navigate(['/alunos/editar', this.idBusca.trim()]);
  }

  carregarAluno(id: string) {
    this.carregando = true;
    this.alunoService.buscarPorId(id).subscribe({
      next: (aluno) => {
        this.preencherForm(aluno);
        this.carregando = false;
      },
      error: () => {
        this.snackBar.open('Aluno não encontrado.', 'Fechar', { duration: 3000 });
        this.carregando = false;
      }
    });
  }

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
    this.alunoService.alterar(this.id!, aluno as any).subscribe({
      next: () => {
        this.snackBar.open('Aluno alterado com sucesso!', 'Fechar', { duration: 3000 });
        this.router.navigate(['/alunos']);
      },
      error: () => {
        this.snackBar.open('Erro ao alterar aluno.', 'Fechar', { duration: 3000 });
        this.loading = false;
      }
    });
  }

  cancelar() { this.router.navigate(['/alunos']); }
}
