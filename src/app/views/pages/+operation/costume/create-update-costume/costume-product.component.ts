import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { CostumeProductDto } from '../../../../../models/costume/Costume';
import { takeUntil, map, tap } from 'rxjs/operators';
// APIs
import { ProductsController } from '../../../../../APIs/ProductsController';
import { ProductTypesController } from '../../../../../APIs/ProductTypesController';
import { Observable } from 'rxjs';

@Component({
  selector: 'kt-costume-product',
  templateUrl: './costume-product.component.html',
  styleUrls: ['./create-update-costume.component.scss']
})
export class CostumeProductComponent extends BaseService implements OnInit {

  productDtos: CostumeProductDto[] = [];
  // Types
  productTypes$: Observable<any[]>;
  selectedTypes: number[] = [];
  typeName: string = null;

  products$: Observable<any[]>;
  fromDb: any[];
  productName: string = null;

  constructor(public injector: Injector) {
    super(injector);
  }

  ngOnInit() {
    this.loadProducts();
    this.loadProductTypes();
  }

  loadProducts() {
    let url = ProductsController.GetAllProductsAsDrp;
    if(this.selectedTypes) {
      url = url + `?productTypeIds=` + this.selectedTypes.join(',');
    }
    if(this.productName) {
      url = url + `&&name=` + this.productName;
    }
    this.products$ = this.httpService.GET(url).pipe(takeUntil(this.ngUnsubscribe), map((res:any)=> res.data.list), tap((res:any) => {this.fromDb = res}));
  }

  loadProductTypes() {
    let url = ProductTypesController.GetAllProductTypesAsDrp;
    if(this.typeName) {
      url = url + `?name=` + this.typeName;
    }
    this.productTypes$ = this.httpService.GET(url).pipe(map((res:any)=> res.data));
  }


  selectionChange(opt: any) {
    let find = this.productDtos.find(x => x.productId == opt.value.id);
    if(find && !opt.selected) {
      this.productDtos.splice(this.productDtos.indexOf(find), 1)
    } else if(!find && opt.selected) {
      let product: CostumeProductDto = new CostumeProductDto();
      product.productId = opt.value.id;
      product.productName = opt.value.name;
      product.productPrice = opt.value.price;
      this.productDtos.push(product)
    }
  }

  checkIfSelected(id: number): boolean {
    let find = this.productDtos.find(x => x.productId == id);
    if(find) return true;
    return false;
  }

  
  selectAllProducts() {

    this.fromDb.forEach(r => {

      if(!this.productDtos.find(x => x.productId == r.id)) {
        let product: CostumeProductDto = new CostumeProductDto();
        product.productId = r.id;
        product.productName = r.name;
        product.productPrice = r.price;
        this.productDtos.push(product);
      }

    });

  }

  deselectAllProducts() {
    this.productDtos = [];
  }

}
