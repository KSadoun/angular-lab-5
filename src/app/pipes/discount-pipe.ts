import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'discount',
})
export class DiscountPipe implements PipeTransform {
  transform(value: number, ...args: number[]): string {
    let discount = 0.01*(args[0]);
    if (!discount) discount = 0.1;
    return (value - (value * discount)).toFixed(2);
  }
}
