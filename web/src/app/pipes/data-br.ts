import { Pipe, type PipeTransform } from "@angular/core";
import moment from "moment";

moment.locale("pt-br");

@Pipe({ name: "dataBr" })
export class DataBrPipe implements PipeTransform {
  transform(data?: string): string {
    return data ? moment(data).format("DD/MM/YYYY") : "-";
  }
}
