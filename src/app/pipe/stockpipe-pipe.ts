import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'stockpipe'
})
export class StockpipePipe implements PipeTransform {
  transform(stock: number): string {
    if (stock >= 10) {
      return 'En stock';
    }
    if (stock >= 2) {
      return 'Bientot en rupture';
    }
    return 'Rupture de stock';
  }
}


