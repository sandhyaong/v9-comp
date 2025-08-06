import { Component, OnInit, Injector, OnChanges, Input } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { OrderProductDto } from '../../../../../models/order/Order';
import { FeeDto } from '../../../../../models/lookup/Fee';
import { takeUntil } from 'rxjs/operators';
// APIs
import { RevellersController } from '../../../../../APIs/RevellersController';
import { SectionsController } from '../../../../../APIs/SectionsController';
import { CostumesController } from '../../../../../APIs/CostumesController';
import { FeesController } from '../../../../../APIs/FeesController';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { CostumeDto, CostumeProductDto } from '../../../../../models/costume/Costume';
import { SettingsController } from '../../../../../APIs/SettingsController';
import { SettingDto } from '../../../../../models/setting/Setting';

@Component({
  selector: 'kt-order-product',
  templateUrl: './order-product.component.html',
  styleUrls: ['./create-update-order.component.scss']
})
export class OrderProductComponent extends BaseService implements OnInit, OnChanges {

  @Input('revellerId') revellerId = null;

  objectForm: FormGroup;
  // Drp
  revellers: any[] = [];
  sections: any[] = [];
  costumes: any[] = [];
  fees: FeeDto[] = [];
  totalFixedFees: number = 0;
  settingDto: SettingDto = new SettingDto();

  costumeProducts: CostumeProductDto[] = [];
  selectedProductIds: number[] = [];
  disscount: number = 0;

  // List
  selectedCostumes: OrderProductDto[] = []; // will include costume with default products
  selectedAdditional: OrderProductDto[] = []; // will include additional products

  constructor(public injector: Injector, private formBuilder: FormBuilder) {
    super(injector);
  }

  ngOnChanges() {
    if(this.objectForm && this.objectForm.controls['revellerId']) {
      this.objectForm.controls['revellerId'].patchValue(this.revellerId);
    }
  }

  ngOnInit() {

    this.objectForm = this.formBuilder.group({
      revellerId: new FormControl(null, []),
      sectionId: new FormControl(null, []),
      costumeId: new FormControl(null, []),
    });


    this.objectForm.controls['revellerId'].valueChanges
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(revellerId => {
      this.objectForm.controls['sectionId'].patchValue(null);
      this.objectForm.controls['costumeId'].patchValue(null);
      if(revellerId && revellerId > 0) {
        let rev = this.revellers.find(x => x.id == revellerId);
        this.loadSections(rev.gender);
      } else {
        this.sections = [];
        this.costumes = [];
      }

    });

    this.objectForm.controls['sectionId'].valueChanges
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(sectionId => {
      this.objectForm.controls['costumeId'].patchValue(null);
      if(sectionId && sectionId > 0) {
        this.loadCostumes(sectionId);
      } else {
        this.costumes = [];
      }
    });

    this.objectForm.controls['costumeId'].valueChanges
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(costumeId => {
      this.costumeProducts = [];
      if(costumeId && costumeId > 0) {
        this.getProductsUnderCostume(costumeId);
      } else {
        this.costumeProducts = [];
      }
    });

    this.loadRevellers();
    this.loadSetting();
  }

  loadSetting() {
    const url = SettingsController.GetSettingDetails;
    this.httpService.GET(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
        if(res.isPassed) {
          this.settingDto = res.data;
          if(this.settingDto.applyFees) {
            this.loadFees();
          }
        } else {
          this.OnIsPassedFalse(res.message);
        }
      }, err => this.OnExceptionError());
  }
  loadRevellers() {
    const url = RevellersController.GetAllRevellersAsDrp;
    this.httpService.GET(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
        if(res.isPassed) {
          this.revellers = res.data;
        } else {
          this.OnIsPassedFalse(res.message);
        }
      }, err => this.OnExceptionError());
  }

  loadSections(gender: string = '') {
    const url = SectionsController.GetAllSections + `?gender=${gender}`;
    this.httpService.GET(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
        if(res.isPassed) {
          this.sections = res.data.list;
        } else {
          this.OnIsPassedFalse(res.message);
        }
      }, err => this.OnExceptionError());
  }

  loadCostumes(sectionId: number) {
    const url = CostumesController.GetAllCostumes + `?sectionIds=${sectionId}`;
    this.httpService.GET(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
        if(res.isPassed) {
          this.costumes = res.data.list;
        } else {
          this.OnIsPassedFalse(res.message);
        }
      }, err => this.OnExceptionError());
  }

  loadFees() {
    const url = FeesController.GetAllFees + `?isActive=true&applyTo=AdminPanel,Both`;
    this.httpService.GET(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
        if(res.isPassed) {
          this.fees = res.data.list;

          if(this.fees) {
            this.totalFixedFees = this.fees.filter(x => !x.isPercentage).reduce((acc, val) => acc += val.feeValue, 0);
            console.log('fixed fee', this.totalFixedFees)
          }

        } else {
          this.OnIsPassedFalse(res.message);
        }
      }, err => this.OnExceptionError());
  }


  // Costume
  addCostume() {

    if(!this.objectForm.getRawValue().revellerId) {
      this.toastrService.error('Choose reveller first');
      return;
    }
    if(!this.objectForm.getRawValue().sectionId) {
      this.toastrService.error('Choose section first');
      return;
    }
    if(!this.objectForm.getRawValue().costumeId) {
      this.toastrService.error('Choose costume first');
      return;
    }

    let found = this.selectedCostumes.filter(x => x.costumeId == this.objectForm.getRawValue().costumeId && x.revellerId == this.objectForm.value.revellerId)
    if(found && found.length > 0) {
      this.toastrService.error('Costume is already assigned to the selected reveller.');
      return;
    }

    // reveller
    let reveller = this.revellers.find(x => x.id == this.objectForm.value.revellerId);
    let revellerSizes = [reveller.braSizeName, reveller.hipSizeName, reveller.shirtSizeName, reveller.waistSizeName];

    let selectedCostume = this.getCostumeById(this.objectForm.value.costumeId);

    // Costume
    let orderCostume: OrderProductDto = new OrderProductDto();
    orderCostume.costumeId = this.objectForm.value.costumeId;
    orderCostume.productId = null;
    orderCostume.costumeName = selectedCostume.name;
    orderCostume.revellerId = this.objectForm.value.revellerId;
    orderCostume.revellerName = this.getRevellerName(this.objectForm.value.revellerId);
    orderCostume.quantity = 1;
    orderCostume.unitPrice = selectedCostume.price;
    orderCostume.amount = orderCostume.quantity * orderCostume.unitPrice;
    // default product under this costume
    let defaultProducts = this.costumeProducts.filter(x => x.type == 'Default');
    let orderDefaultProducts: OrderProductDto[] = defaultProducts.map(x => {
      let product: OrderProductDto = new OrderProductDto();
      product.productId = x.productId;
      product.productName = x.productName;
      product.costumeId = this.objectForm.value.costumeId;
      product.costumeName = selectedCostume.name;
      product.revellerId = this.objectForm.value.revellerId;
      product.quantity = 1;
      product.unitPrice = 0;
      product.amount = product.unitPrice * product.quantity;
      product.productType = x.type;
      product.sizes = x.productProductSizes;

      // set default size
      let found = product.sizes.find(x => revellerSizes.includes(x.sizeName))
      if(found) {
        product.size = found.sizeName;
      }

      return product;
    });
    orderCostume.defaultProducts = orderDefaultProducts;
    this.selectedCostumes.push(orderCostume);

    let addtionalProducts = this.costumeProducts.filter(x => this.selectedProductIds.includes(x.productId));
    let orderAddtionalProducts: OrderProductDto[] = addtionalProducts.map(x => {
      let product: OrderProductDto = new OrderProductDto();
      product.productId = x.productId;
      product.productName = x.productName;
      product.costumeId = this.objectForm.value.costumeId;
      product.costumeName = selectedCostume.name;
      product.revellerId = this.objectForm.value.revellerId;
      product.revellerName = this.getRevellerName(this.objectForm.value.revellerId);
      product.quantity = 1;
      product.unitPrice = x.productPrice;
      product.amount = product.unitPrice * product.quantity;
      product.productType = x.type;
      product.sizes = x.productProductSizes;

      // set default size
      let found = product.sizes.find(x => revellerSizes.includes(x.sizeName))
      if(found) {
        product.size = found.sizeName;
      }

      return product;
    });
    this.selectedAdditional = this.selectedAdditional.concat(orderAddtionalProducts);

    this.cancel();
  }

  removeCostume(i: number) {
    let costume = this.selectedCostumes[i];
    this.selectedAdditional = this.selectedAdditional.filter(x => x.costumeId != costume.costumeId);
    this.selectedCostumes.splice(i, 1);
  }

  cancel() {
    // this.objectForm.controls['revellerId'].patchValue(null);
    this.objectForm.controls['sectionId'].patchValue(null);
    this.objectForm.controls['costumeId'].patchValue(null);
    this.costumeProducts = [];
    this.selectedProductIds = [];
  }

  getRevellerName(id: number): string {
    let name: string = '';
    this.revellers.forEach(x => {
      if(x.id == id) {
        name = x.firstName +' '+ x.lastName;
      }
    });
    return name;
  }

  getCostumeById(id: number): CostumeDto {
    let result: CostumeDto = new CostumeDto();
    this.costumes.forEach(x => {
      if(x.id == id) {
        result = x;
      }
    });
    return result;
  }

  getProductsUnderCostume(costumeId: number) {
    const url = CostumesController.GetCostumeDetails + `?costumeId=${costumeId}`;
    this.httpService.GET(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => { 
        if(res.isPassed) {
          this.costumeProducts = res.data.costumeProductDtos as CostumeProductDto[];
        } else {
          this.OnIsPassedFalse(res.message);
        }
      }, err => this.OnExceptionError());
  }

  selectChanges(e) {
    let val = Number(e.target.value);
    if(this.selectedProductIds.includes(val)) {
      this.selectedProductIds.splice(val, 1);
    } else {
      this.selectedProductIds.push(val);
    }
  }

  calcSubTotal(): number {
    return this.selectedCostumes.reduce((acc, val) => acc += val.amount, 0) + this.selectedAdditional.reduce((acc, val) => acc += val.amount, 0);
  }

  calcTotal(): number {
    let sumBeforeFee = this.calcSubTotal() - this.disscount;
    let totalPercenrgaeFees = this.fees.filter(x => x.isPercentage)
                                        .map(x => (x.feeValue / 100) * sumBeforeFee)
                                        .reduce((acc, val) => acc += val, 0);

    return sumBeforeFee + this.totalFixedFees + totalPercenrgaeFees;
  }

  getPercentageValue(fee: FeeDto): number {
    let sumBeforeFee = this.calcSubTotal();
    return (fee.feeValue / 100) * sumBeforeFee;
  }

}
