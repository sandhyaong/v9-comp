import { Auditable } from '../common/Auditable';

export class SettingDto extends Auditable{
  incorporationYear: number = 1999;
  showPrices: boolean = false;
  applyMinPayment: boolean = false;
  minPaymentValue: number = 0;
  applyFees: boolean = false;
}