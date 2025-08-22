import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'truncate'
})
export class TruncatePipe implements PipeTransform {

  transform(name:string): string {
    if (name.length > 15) {
      return name.slice(0,15);
    }else{
      return name;
    }

  }

}
