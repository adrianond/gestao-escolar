# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm start          # Dev server at localhost:4200
npm run build      # Production build → dist/gestao-escolar/
npm run watch      # Build in watch mode
npm test           # Unit tests via Karma + Chrome
```

To run a single test file, pass the `--include` flag:
```bash
npx ng test --include='src/app/app.component.spec.ts'
```

## Architecture

**GestaoEscolar** is an Angular 17 school management SPA (standalone components, no NgModules) that consumes a serverless AWS API Gateway. It manages students (`alunos`) and enrollments (`matrículas`).

### Bootstrap flow

`main.ts` → `bootstrapApplication(AppComponent, appConfig)` → `app.config.ts` (provides `provideRouter`, `provideAnimationsAsync`, `provideHttpClient`) → `app.routes.ts` → `AppComponent` (sticky navbar + `<router-outlet>`).

### Feature structure

```
src/app/
├── core/services/          # AlunoService, MatriculaService — all HTTP calls
├── models/                 # aluno.model.ts, matricula.model.ts (interfaces only)
├── pages/
│   ├── dashboard/          # Home screen with shortcut cards
│   ├── alunos/             # listar, cadastrar, consultar, editar, excluir, verificar-acesso
│   └── matriculas/         # cadastrar, consultar, editar, alterar-status
└── shared/components/
    ├── navbar/             # Sticky purple toolbar with Material dropdowns
    └── confirm-dialog/     # Reusable MatDialog for delete confirmations
```

### API & environment

Base URL lives in `src/environments/environment.ts` (`apiUrl`). Services import it directly — never hard-code URLs in components. Both `environment.ts` and `environment.prod.ts` currently point to the same AWS API Gateway endpoint.

The `bodyParserInterceptor` (`src/app/core/interceptors/body-parser.interceptor.ts`) transparently unwraps responses where AWS API Gateway double-encodes the body as a JSON string inside `{ body: "..." }`. All HTTP calls go through this — you don't need to handle it in services or components.

The access-check endpoint is at a different path than the CRUD routes: `GET /acesso/{cpf}` (not `/alunos/{id}`). It is handled by `AlunoService.verificarAcesso()` which strips CPF formatting before the call.

### Key conventions

- **Standalone components only** — never use `NgModule` declarations.
- **Angular Material 17** is the UI library. The `deeppurple-amber` prebuilt theme is loaded in `angular.json`; primary color is overridden to `#820AD1` (Nubank purple) via CSS custom properties in `styles.css`.
- **Reactive Forms** for all create/edit forms (`FormBuilder` + `Validators`). Template-driven (`FormsModule`) only for simple search fields.
- **CPF mask** is applied inline with an `(input)` event handler (`formatarCpf`) — no external library.
- **Dates**: datepicker stores `Date` objects; convert to `YYYY-MM-DD` via `.toISOString().split('T')[0]` before sending to the API. Parse API strings back with `new Date(str + 'T00:00:00')` to avoid timezone shifts.
- **Loading pattern**: each component owns a `loading: boolean` flag; templates show `<mat-spinner>` for data-fetch screens and disable/relabel the submit button for form screens.
- **Delete confirmation**: open `ConfirmDialogComponent` via `MatDialog.open()` — no need to add it to the parent component's `imports` array.
- **Strict TypeScript** — `strict: true`; Angular strict template checks are on.
- **Edit navigation via router state**: edit pages receive pre-populated data through `router.navigate(['/path', id], { state: { entity } })` and read it from `history.state` in `ngOnInit`. Do not re-fetch from the API when state is already present.
- **Routing — path params vs query params**: aluno edit uses a path param (`/alunos/editar/:id`); `alterar-status` uses a query param (`/matriculas/status?id=X`). Match the existing convention per domain when adding similar routes.
- **`statusMatricula` valid values**: `'ATIVA'`, `'CANCELADA'`, `'TRANCADA'` — these are the only accepted values by the API and are the options rendered in `AlterarStatusComponent`.
- **`MatriculaService` has no `listar()`** — enrollments are looked up only by ID. There is no list-all endpoint for matriculas.

### Where to add things

| What | Where |
|------|-------|
| New HTTP method | `src/app/core/services/` |
| New model interface | `src/app/models/` |
| New page | `src/app/pages/<domain>/<page>/` + route in `app.routes.ts` |
| Reusable UI component | `src/app/shared/components/` |
| Global styles / color tokens | `src/styles.css` |
| Environment config | `src/environments/` |
