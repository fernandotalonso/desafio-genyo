import type { Routes } from "@angular/router";

export const routes: Routes = [
  {
    path: "funcionarios",
    loadComponent: () =>
      import("./pages/funcionarios/funcionarios").then((m) => m.Funcionarios),
  },
  {
    path: "funcionarios/novo",
    loadComponent: () =>
      import("./pages/funcionario-form/funcionario-form").then(
        (m) => m.FuncionarioForm,
      ),
  },
  {
    path: "funcionarios/editar/:id",
    loadComponent: () =>
      import("./pages/funcionario-form/funcionario-form").then(
        (m) => m.FuncionarioForm,
      ),
  },
  { path: "", redirectTo: "funcionarios", pathMatch: "full" },
];
