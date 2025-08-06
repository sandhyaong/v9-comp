import { Pipe, PipeTransform } from '@angular/core';
import { format, ParsedNumber, parsePhoneNumber } from 'libphonenumber-js';

@Pipe({
  name: 'phone'
})
export class PhonePipe implements PipeTransform {
  transform(value: string, args?: string): any {
    if (!value) {
      return value;
    }
    var number = parsePhoneNumber('Phone: 1 ' + value, 'US');
    return number.formatNational();
  }
}
