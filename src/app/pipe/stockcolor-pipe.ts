import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'stockcolor'
})
export class StockcolorPipe implements PipeTransform {

  transform(stock: number): string {
    if (stock >= 10) {
      return 'green';
    }
    if (stock >= 2) {
      return 'yellow';
    }
    return 'red';
  }

}
