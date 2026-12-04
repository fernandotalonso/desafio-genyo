import { Component, Input, inject } from "@angular/core";
import { NgbActiveModal } from "@ng-bootstrap/ng-bootstrap";
import type { NovoFuncionario } from "../../models/funcionario";
import { DataBrPipe } from "../../pipes/data-br";

@Component({
  imports: [DataBrPipe],
  selector: "app-confirmar-cadastro-modal",
  template: `
    <div class="modal-header">
      <h5 class="modal-title">
        {{ modoEdicao ? "Confirmar alterações" : "Confirmar cadastro" }}
      </h5>
      <button class="btn-close" (click)="activeModal.dismiss()" aria-label="Cancelar"></button>
    </div>
    <div class="modal-body">
      <p>Confirma o cadastro com os dados abaixo?</p>
      <dl class="row mb-0 small">
        <dt class="col-5">Nome</dt><dd class="col-7">{{ dados?.nome }}</dd>
        <dt class="col-5">Admissão</dt><dd class="col-7">{{ dados?.dataAdmissao  | dataBr}}</dd>
        <dt class="col-5">Demissão</dt><dd class="col-7">{{ dados?.dataDemissao | dataBr }}</dd>
        <dt class="col-5">Expediente</dt><dd class="col-7">{{ dados?.horaInicioExpediente }} – {{ dados?.horaFimExpediente }}</dd>
        <dt class="col-5">Periodicidade</dt><dd class="col-7">{{ dados?.periodicidade }}</dd>
      </dl>
    </div>
    <div class="modal-footer">
      <button class="btn btn-outline-secondary" (click)="activeModal.dismiss()">Cancelar</button>
      <button class="btn btn-primary" (click)="activeModal.close(dados)">Confirmar</button>
    </div>
  `,
})
export class ConfirmarCadastroModal {
  @Input() dados: NovoFuncionario | null = null;
  @Input() modoEdicao = false;

  protected readonly activeModal = inject(NgbActiveModal);
}
