import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'prepTime',
})
export class PrepTimePipe implements PipeTransform {
  transform(minutes: number): string {
    if (minutes < 60) {
      return `${minutes} мин`;
    }

    const hours = Math.floor(minutes / 60);
    const restMinutes = minutes % 60;

    return restMinutes > 0 ? `${hours} ч ${restMinutes} мин` : `${hours} ч`;
  }
}
