import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'creditPipe'
})
export class CreditPipePipe implements PipeTransform {

  transform(value: string,limit:number=4): string {
    const result ="****-****-****-" +value.slice(-4);
    return result;

}
}