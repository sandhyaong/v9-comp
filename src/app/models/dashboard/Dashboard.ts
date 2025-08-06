export class TrendingCostumeDto {
  id: number = 0;
  name: string = null;
  gender: string = null;
  price: number = 0;
  count: number = 0;

  costumeAttachmentDtos: string[] = [];
}


export class SectionStatDto {
  id: number = 0;
  name: string = null;
  gender: string = null;
  numberOfCostumes: number = 0;
  ordersPaidInFull: number = 0;
  ordersPartiallyPaid: number = 0;
  sectionAttachmentDtos: string[] = [];
}