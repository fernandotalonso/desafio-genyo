import { Component, Input, inject } from "@angular/core";
import { NgbActiveModal } from "@ng-bootstrap/ng-bootstrap";
import type { Funcionario } from "../../models/funcionario";
import { DataBrPipe } from "../../pipes/data-br";

@Component({
  imports: [DataBrPipe],
  selector: "app-confirmar-exclusao-modal",
  template: `
    <div class="modal-header">
      <h5 class="modal-title">Excluir Funcionário</h5>
      <button class="btn-close" (click)="activeModal.dismiss()" arial-label="Cancelar"></button>
    </div>
    <div class="modal-body">
      <p>
        Tem certeza que deseja excluir
        <strong>{{ funcionario?.nome }}</strong> (admitido em
        {{ funcionario?.dataAdmissao | dataBr }})?
      </p>
      <p class="text-danger small mb-0">Esta ação não pode ser desfeita.</p>
    </div>
    <div class="modal-footer">
      <button class="btn btn-outline-secondary" (click)="activeModal.dismiss()">Cancelar</button>
      <button class="btn btn-danger" (click)="activeModal.close(true)">Excluir</button>
    </div>
  `,
})
export class ConfirmarExclusaoModal {
  @Input() funcionario: Funcionario | null = null;
  protected readonly activeModal = inject(NgbActiveModal);
}
