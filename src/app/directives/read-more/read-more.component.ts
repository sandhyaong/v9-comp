import { Component, Input, ElementRef, AfterViewInit, ChangeDetectorRef } from '@angular/core';

@Component({
    selector: 'read-more',
    template: `
        <div class="kt-widget19__text" [innerHTML]="text" [class.collapsed]="isCollapsed" [style.height]="isCollapsed ? maxHeight+'px' : 'auto'">
        </div>
            <div class="kt-widget19__action" *ngIf="isCollapsable" (click)="isCollapsed =! isCollapsed">
                <a href="javascript:;" class="btn btn-sm btn-label-brand btn-bold">Read {{isCollapsed? 'more':'less'}}</a>
            </div>
    `,
    styles: [`
        div.collapsed {
            overflow: hidden;
        }
    `]
})
export class ReadMoreComponent implements AfterViewInit {

    //the text that need to be put in the container
    @Input() text: string;

    //maximum height of the container
    @Input() maxHeight: number = 100;

    //set these to false to get the height of the expended container 
    public isCollapsed: boolean = false;
    public isCollapsable: boolean = false;

    constructor(private elementRef: ElementRef, private _ref: ChangeDetectorRef) {
    }

    ngAfterViewInit() {
        let currentHeight = this.elementRef.nativeElement.getElementsByTagName('div')[0].offsetHeight;
       //collapsable only if the contents make container exceed the max height
        if (currentHeight > this.maxHeight) {
            this.isCollapsed = true;
            this.isCollapsable = true;
            this._ref.detectChanges();
        }
    }
}