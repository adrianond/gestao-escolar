import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { ListarAlunosComponent } from './pages/alunos/listar-alunos/listar-alunos.component';
import { CadastrarAlunoComponent } from './pages/alunos/cadastrar-aluno/cadastrar-aluno.component';
import { ConsultarAlunoComponent } from './pages/alunos/consultar-aluno/consultar-aluno.component';
import { EditarAlunoComponent } from './pages/alunos/editar-aluno/editar-aluno.component';
import { ExcluirAlunoComponent } from './pages/alunos/excluir-aluno/excluir-aluno.component';
import { VerificarAcessoComponent } from './pages/alunos/verificar-acesso/verificar-acesso.component';
import { CadastrarMatriculaComponent } from './pages/matriculas/cadastrar-matricula/cadastrar-matricula.component';
import { ConsultarMatriculaComponent } from './pages/matriculas/consultar-matricula/consultar-matricula.component';
import { EditarMatriculaComponent } from './pages/matriculas/editar-matricula/editar-matricula.component';
import { AlterarStatusComponent } from './pages/matriculas/alterar-status/alterar-status.component';

export const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'alunos', component: ListarAlunosComponent },
  { path: 'alunos/novo', component: CadastrarAlunoComponent },
  { path: 'alunos/consultar', component: ConsultarAlunoComponent },
  { path: 'alunos/editar', component: EditarAlunoComponent },
  { path: 'alunos/editar/:id', component: EditarAlunoComponent },
  { path: 'alunos/excluir', component: ExcluirAlunoComponent },
  { path: 'alunos/acesso', component: VerificarAcessoComponent },
  { path: 'matriculas/nova', component: CadastrarMatriculaComponent },
  { path: 'matriculas/consultar', component: ConsultarMatriculaComponent },
  { path: 'matriculas/editar', component: EditarMatriculaComponent },
  { path: 'matriculas/editar/:id', component: EditarMatriculaComponent },
  { path: 'matriculas/status', component: AlterarStatusComponent },
];
