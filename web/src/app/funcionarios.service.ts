import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import type { Observable } from "rxjs";
import { environment } from "../environments/environment";
import type { Funcionario, NovoFuncionario } from "./models/funcionario";

@Injectable({ providedIn: "root" })
export class FuncionariosService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;

  listar(): Observable<Funcionario[]> {
    return this.http.get<Funcionario[]>(`${this.apiUrl}/funcionarios`);
  }

  criar(dados: NovoFuncionario): Observable<Funcionario> {
    return this.http.post<Funcionario>(`${this.apiUrl}/funcionarios`, dados);
  }

  obter(id: string): Observable<Funcionario> {
    return this.http.get<Funcionario>(`${this.apiUrl}/funcionarios/${id}`);
  }

  atualizar(
    id: string,
    dados: Partial<NovoFuncionario>,
  ): Observable<Funcionario> {
    return this.http.put<Funcionario>(
      `${this.apiUrl}/funcionarios/${id}`,
      dados,
    );
  }

  excluir(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/funcionarios/${id}`);
  }
}
