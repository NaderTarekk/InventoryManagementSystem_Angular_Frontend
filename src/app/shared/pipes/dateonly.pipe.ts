import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'dateOnly',
  standalone: false
})
export class DateonlyPipe implements PipeTransform {

  transform(value: string | Date): string {
    if (!value) return '';
    const date = new Date(value);
    return date.toISOString().split('T')[0]; // ✅ YYYY-MM-DD فقط
  }
}
