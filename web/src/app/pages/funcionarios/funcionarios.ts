import { Component, inject, signal } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { RouterLink } from "@angular/router";
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { BehaviorSubject, catchError, finalize, of, switchMap } from "rxjs";
import { FuncionariosService } from "../../funcionarios.service";
import type { Funcionario } from "../../models/funcionario";
import { DataBrPipe } from "../../pipes/data-br";
import { ConfirmarExclusaoModal } from "./confirmar-exclusao-modal";

@Component({
  imports: [RouterLink, DataBrPipe],
  selector: "app-funcionarios",
  styleUrl: "./funcionarios.css",
  templateUrl: "./funcionarios.html",
})
export class Funcionarios {
  private readonly funcionariosService = inject(FuncionariosService);
  private readonly modal = inject(NgbModal);

  private readonly recarregar = new BehaviorSubject<void>(undefined);

  protected readonly title = signal("Funcionários");
  protected readonly carregando = signal(true);
  protected readonly erro = signal<string | null>(null);
  protected readonly excluindo = signal<string | null>(null); // id em processo de exclusão

  // protected readonly funcionarios = toSignal(
  //   this.funcionariosService.listar(),
  //   { initialValue: [] as Funcionario[] },
  // );
  //
  protected readonly funcionarios = toSignal(
    this.recarregar.pipe(
      switchMap(() =>
        this.funcionariosService.listar().pipe(
          catchError(() => {
            this.erro.set(
              "Não foi possível carregar os funcionários. Verifique se a API está rodando.",
            );
            return of([] as Funcionario[]);
          }),
          finalize(() => this.carregando.set(false)),
        ),
      ),
    ),
    { initialValue: [] as Funcionario[] },
  );

  protected confirmarExclusao(funcionario: Funcionario): void {
    const ref = this.modal.open(ConfirmarExclusaoModal, { centered: true });
    ref.componentInstance.funcionario = funcionario;
    ref.result.then(
      (confirmou) => {
        if (!confirmou) return; // modal dispensado → nada acontece
        this.excluindo.set(funcionario.id);
        this.funcionariosService.excluir(funcionario.id).subscribe({
          next: () => {
            this.excluindo.set(null);
            this.recarregar.next(); // ✅ listagem atualizada (PDF 3.4)
          },
          error: () => {
            this.excluindo.set(null);
            this.erro.set("Não foi possível excluir o funcionário.");
          },
        });
      },
      () => {},
    );
  }

  constructor() {
    // toSignal não dá acesso a erro — assinar separado para capturar falhas:
    this.funcionariosService.listar().subscribe({
      error: (e) => {
        this.carregando.set(false);
        this.erro.set(
          "Não foi possível carregar os funcionários. Verifique se a API está rodando.",
        );
        console.error(e);
      },
      complete: () => this.carregando.set(false),
    });
  }
}
