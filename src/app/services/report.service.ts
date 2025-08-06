import { Injectable } from '@angular/core';
import * as FileSaver from 'file-saver';


@Injectable()
export class ReportService {


  constructor() { }

  public DownloadFile(url: string): void {
    var name = url.substr(url.lastIndexOf('\\') + 1);
    FileSaver.saveAs(url, name);
  }


}