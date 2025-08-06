import { AuditsController } from '../../APIs/AuditsController';

export class Audits {
  objects: Audit[] = [

  ]; 


  getObjectByType(type: string): Audit  {
    let result: Audit = null;
    this.objects.forEach(r => {
      if(r.objectType.trim().toLowerCase() == type.trim().toLowerCase()) {
        result = r;
      }
    });
    return result;
  }

}

export class Audit {
  objectType: string = null;
  dataUrl: string = null;
  displayFields: string[] = [];
}