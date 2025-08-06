import { Lookup } from '../common/Lookup';
import { BaseFilter } from '../common/BaseFilter';
import { ColorsController } from '../../APIs/ColorsController';
import { SponsorsController } from '../../APIs/SponsorsController';
import { ProductTypesController } from '../../APIs/ProductTypesController';
import { VendorSizesController } from '../../APIs/VendorSizesController';
import { EventCategoriesController } from '../../APIs/EventCategoriesController';
import { DeclineReasonsController } from '../../APIs/DeclineReasonsController';
import { SectionCategoriesController } from '../../APIs/SectionCategoriesController';

export class LookupDto extends Lookup{
  carnivalPeriodId?: number = 0;
  logoImage?: string = null;
  url?: string = null;
  hasCarnivalPeriod: boolean = false;
  sizeTypeId?: number = 0;
}


export class LookupFilterDto extends BaseFilter{
  name?: string = null;
  sizeTypeId?: number = null;
}



export class Lookups {
  LookupsArray: LookupObject[] = [
    {
      lookupName:'Color', 
      displayFields: ['name', 'description'],
      getAllUrl: ColorsController.GetAllColors,
      createUrl: ColorsController.CreateColor,
      updateUrl: ColorsController.UpdateColor,
      removeUrl: ColorsController.RemoveColor,
      removeRangeUrl: ColorsController.RemoveMultipleColors,
      hasImage: false,
      hasCarnivalPeriod: false,
      hasUrl: false,
    }, 
    {
      lookupName:'ProductType', 
      displayFields: ['name', 'description'],
      getAllUrl: ProductTypesController.GetAllProductTypes,
      createUrl: ProductTypesController.CreateProductType,
      updateUrl: ProductTypesController.UpdateProductType,
      removeUrl: ProductTypesController.RemoveProductType,
      removeRangeUrl: ProductTypesController.RemoveMultipleProductTypes,
      hasImage: false,
      hasCarnivalPeriod: false,
      hasUrl: false,
    },
    {
      lookupName:'Sponsor', 
      displayFields: ['name', 'description'],
      getAllUrl: SponsorsController.GetAllSponsors,
      createUrl: SponsorsController.CreateSponsor,
      updateUrl: SponsorsController.UpdateSponsor,
      removeUrl: SponsorsController.RemoveSponsor,
      removeRangeUrl: SponsorsController.RemoveMultipleSponsors,
      hasImage: true,
      hasCarnivalPeriod: false,
      hasUrl: true,
    },
    {
      lookupName:'VendorSize', 
      displayFields: ['name', 'description'],
      getAllUrl: VendorSizesController.GetAllVendorSizes,
      createUrl: VendorSizesController.CreateVendorSize,
      updateUrl: VendorSizesController.UpdateVendorSize,
      removeUrl: VendorSizesController.RemoveVendorSize,
      removeRangeUrl: VendorSizesController.RemoveMultipleVendorSizes,
      hasImage: false,
      hasCarnivalPeriod: false,
      hasUrl: false,
    },
    {
      lookupName:'EventCategory', 
      displayFields: ['name', 'description'],
      getAllUrl: EventCategoriesController.GetAllEventCategories,
      createUrl: EventCategoriesController.CreateEventCategory,
      updateUrl: EventCategoriesController.UpdateEventCategory,
      removeUrl: EventCategoriesController.RemoveEventCategory,
      removeRangeUrl: EventCategoriesController.RemoveMultipleEventCategories,
      hasImage: false,
      hasCarnivalPeriod: false,
      hasUrl: false,
    },
    {
      lookupName:'DeclineReason', 
      displayFields: ['name', 'description'],
      getAllUrl: DeclineReasonsController.GetAllDeclineReasons,
      createUrl: DeclineReasonsController.CreateDeclineReason,
      updateUrl: DeclineReasonsController.UpdateDeclineReason,
      removeUrl: DeclineReasonsController.RemoveDeclineReason,
      removeRangeUrl: DeclineReasonsController.RemoveMultipleDeclineReasons,
      hasImage: false,
      hasCarnivalPeriod: false,
      hasUrl: false,
    },
    {
      lookupName:'SectionCategory', 
      displayFields: ['name', 'description'],
      getAllUrl: SectionCategoriesController.GetAllSectionCategories,
      createUrl: SectionCategoriesController.CreateSectionCategory,
      updateUrl: SectionCategoriesController.UpdateSectionCategory,
      removeUrl: SectionCategoriesController.RemoveSectionCategory,
      removeRangeUrl: SectionCategoriesController.RemoveMultipleSectionCategories,
      hasImage: false,
      hasCarnivalPeriod: false,
      hasUrl: false,
    } 
  ]; 


  getLookupByName(lookupName: string): LookupObject  {
    let result: LookupObject = null;
    
    if(lookupName) {
      this.LookupsArray.forEach(r => {
        if(r.lookupName && r.lookupName.trim().toLowerCase() == lookupName.trim().toLowerCase()) {
          result = r;
        }
      });
    }

    return result;
  }

}

export class LookupObject {
  lookupName: string = null;
  displayFields: string[] = [];
  getAllUrl: string = null;
  createUrl: string = null;
  updateUrl: string = null;
  removeUrl: string = null;
  removeRangeUrl: string = null;
  hasImage: boolean = false;
  hasCarnivalPeriod: boolean = false;
  hasUrl: boolean = false;
}