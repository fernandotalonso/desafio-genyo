import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import {
  type AbstractControl,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import moment from "moment";
import { FuncionariosService } from "../../funcionarios.service";
import {
  type NovoFuncionario,
  PERIODICIDADES,
  type Periodicidade,
} from "../../models/funcionario";
import { ConfirmarCadastroModal } from "./confirmar-cadastro-modal";

function periodoValidator(group: AbstractControl) {
  const { dataAdmissao, dataDemissao } = group.getRawValue();
  if (
    dataAdmissao &&
    dataDemissao &&
    moment(dataDemissao).isBefore(dataAdmissao, "day")
  ) {
    return { periodoInvalido: true };
  }
  return null;
}

function expedienteValidator(group: AbstractControl) {
  const { horaInicioExpediente, horaFimExpediente } = group.getRawValue();
  if (
    horaInicioExpediente &&
    horaFimExpediente &&
    horaFimExpediente <= horaInicioExpediente
  ) {
    return { expedienteInvalido: true };
  }
  return null;
}
@Component({
  imports: [ReactiveFormsModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: "app-funcionario-form",
  styleUrl: "./funcionario-form.css",
  templateUrl: "./funcionario-form.html",
})
export class FuncionarioForm {
  private readonly route = inject(ActivatedRoute);
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly service = inject(FuncionariosService);
  private readonly modal = inject(NgbModal);
  private readonly router = inject(Router);

  protected readonly modoEdicao = computed(
    () => !!this.route.snapshot.paramMap.get("id"),
  );
  protected readonly titulo = computed(() =>
    this.modoEdicao() ? "Editar funcionário" : "Novo funcionário",
  );
  protected readonly erro = signal<string | null>(null);

  protected readonly periodicidades = PERIODICIDADES;
  protected readonly salvando = signal(false);

  protected readonly form = this.fb.group(
    {
      nome: ["", [Validators.required, Validators.pattern(/^[^\d]+$/)]], // sem números
      dataAdmissao: ["", Validators.required],
      dataDemissao: this.fb.control<string | null>(null),
      horaInicioExpediente: ["", Validators.required],
      horaFimExpediente: ["", Validators.required],
      periodicidade: this.fb.control<Periodicidade | null>(
        null,
        Validators.required,
      ),
    },
    { validators: [periodoValidator, expedienteValidator] },
  );

  private readonly valores = toSignal(this.form.valueChanges, {
    initialValue: this.form.getRawValue(),
  });

  protected readonly diasTrabalhados = computed(() => {
    const { dataAdmissao, dataDemissao } = this.valores();
    if (!dataAdmissao || !dataDemissao) return null; // sem demissão, sem cálculo
    return moment(dataDemissao).diff(moment(dataAdmissao), "days");
  });

  protected readonly horasPorDia = computed(() => {
    const { horaInicioExpediente, horaFimExpediente } = this.valores();
    if (!horaInicioExpediente || !horaFimExpediente) return null;
    const mins = moment(horaFimExpediente, "HH:mm").diff(
      moment(horaInicioExpediente, "HH:mm"),
      "minutes",
    );
    return `${Math.floor(mins / 60)}h ${mins % 60}min`;
  });

  protected salvar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const dados = this.form.getRawValue() as NovoFuncionario;
    const ref = this.modal.open(ConfirmarCadastroModal, { centered: true });
    ref.componentInstance.dados = dados;
    ref.componentInstance.modoEdicao = this.modoEdicao();
    ref.result.then(
      (confirmou: NovoFuncionario | undefined) => {
        if (!confirmou) return;
        this.salvando.set(true);
        const id = this.route.snapshot.paramMap.get("id");
        const operacao = id
          ? this.service.atualizar(id, confirmou)
          : this.service.criar(confirmou);
        operacao.subscribe({
          next: () => this.router.navigate(["/funcionarios"]),
          error: () => {
            this.salvando.set(false);
            this.erro.set(
              "Não foi possível salvar. Verifique a conexão com a API.",
            );
          },
        });
      },
      () => {},
    );
  }

  private carregar(id: string): void {
    this.service.obter(id).subscribe({
      next: (funcionario) => this.form.patchValue(funcionario),
      error: () =>
        this.erro.set("Funcionário não encontrado ou API indisponível."),
    });
  }

  constructor() {
    const id = this.route.snapshot.paramMap.get("id");
    if (id) this.carregar(id);
  }
}
