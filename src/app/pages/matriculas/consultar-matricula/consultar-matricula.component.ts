import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatriculaService } from '../../../core/services/matricula.service';
import { Matricula } from '../../../models/matricula.model';

@Component({
  selector: 'app-consultar-matricula',
  standalone: true,
  imports: [
    FormsModule, DatePipe,
    MatFormFieldModule, MatInputModule, MatButtonModule,
    MatCardModule, MatIconModule, MatProgressSpinnerModule, MatSnackBarModule,
  ],
  templateUrl: './consultar-matricula.component.html',
  styleUrl: './consultar-matricula.component.css'
})
export class ConsultarMatriculaComponent {
  idBusca = '';
  matricula: Matricula | null = null;
  loading = false;

  constructor(
    private matriculaService: MatriculaService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  buscar() {
    if (!this.idBusca.trim()) return;
    this.loading = true;
    this.matricula = null;
    this.matriculaService.buscarPorId(this.idBusca.trim()).subscribe({
      next: (dados) => { this.matricula = dados; this.loading = false; },
      error: () => {
        this.snackBar.open('Matrícula não encontrada.', 'Fechar', { duration: 3000 });
        this.loading = false;
      }
    });
  }

  editar() { this.router.navigate(['/matriculas/editar', this.matricula!.id]); }

  alterarStatus() { this.router.navigate(['/matriculas/status'], { queryParams: { id: this.matricula!.id } }); }
}
