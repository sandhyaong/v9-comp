import { NgModule } from '@angular/core';
// app
import { FormsModule as NgFormsModule, ReactiveFormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { CommonModule  } from '@angular/common';
// Material Design
import { MatExpansionModule } from '@angular/material/expansion';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDatepickerModule } from '@angular/material/datepicker';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import { NgxMaterialTimepickerModule } from 'ngx-material-timepicker';
// directives
import { LoadingSpinnerComponent } from '../directives/loading-spinner/loading-spinner.component';
import { LoadingDataComponent } from '../directives/loading-data/loading-data.component';
import { ConfirmDeleteComponent } from '../directives/confirm-delete/confirm-delete.component';
import { ReadMoreComponent } from '../directives/read-more/read-more.component';
import { AttachmentComponent } from './pages/+support/attachment/attachment.component';
import { UserComponent } from '../directives/user/user.component';
import { AuditsListComponent } from '../directives/audit/audits-list/audits-list.component';
import { AuditDetailsComponent } from '../directives/audit/audit-details/audit-details.component';
import { LookupModalComponent } from './pages/+lookups/lookup/lookup-modal.component';
import { SizeModalComponent } from './pages/+lookups/size/size.component-modal';
import { CitesModalComponent } from './pages/+lookups/cites/cites.component-modal';
import { ImportComponent } from '../directives/import/import.component';
// Pipes
import { EnumOptionListPipe } from '../pipes/enumOptionListPipe';
import { PhonePipe } from '../pipes/PhonePipe';
import { HumanizePipe } from '../pipes/humanizePipe';
// Permission
import { NgxPermissionsModule } from 'ngx-permissions';
// lib
import { NgxPaginationModule } from 'ngx-pagination';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgbDropdownModule, NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap';
import { NgSelectModule } from '@ng-select/ng-select';
import { RichTextEditorAllModule } from '@syncfusion/ej2-angular-richtexteditor';
import { ToastrModule } from 'ngx-toastr';
import { AvatarModule } from 'ngx-avatar';
import { PerfectScrollbarModule } from 'ngx-perfect-scrollbar';
import { TranslateModule } from '@ngx-translate/core';
import { HttpClientModule } from '@angular/common/http';


@NgModule({
  imports: [
    // app
    ReactiveFormsModule,
    NgFormsModule,
    CommonModule,
    HttpClientModule,

    // Material Design
    MatExpansionModule,
    MatTooltipModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatInputModule,

    // Permission
		NgxPermissionsModule.forChild(),
    NgxPermissionsModule,

    // lib
    TranslateModule,
    NgxPaginationModule,
    NgbModule,
    NgbDropdownModule,
    NgSelectModule,
    RichTextEditorAllModule,
    ToastrModule.forRoot({
      timeOut: 5000,
      positionClass: 'toast-top-right',
      preventDuplicates: false
    }),
    AvatarModule,
    PerfectScrollbarModule,
    // NgxMaterialTimepickerModule,
  ],
  declarations: [

    // directives
    LoadingSpinnerComponent,
    LoadingDataComponent,
    ConfirmDeleteComponent,
    ReadMoreComponent,
    AttachmentComponent,
    UserComponent,
    AuditsListComponent,
    AuditDetailsComponent,
    LookupModalComponent,
    SizeModalComponent,
    CitesModalComponent,
    ImportComponent,

    // pipes
    EnumOptionListPipe,
    PhonePipe,
    HumanizePipe

  ],
  exports: [
    // app
    ReactiveFormsModule,
    NgFormsModule,
    CommonModule,

    // pipes
    EnumOptionListPipe,
    PhonePipe,
    HumanizePipe,

    // Permission
    NgxPermissionsModule,

    // Material Design
    MatExpansionModule,
    MatTooltipModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatInputModule,
    
    // lib
    TranslateModule,
    NgxPaginationModule,
    NgbModule,
    NgbDropdownModule,
    NgSelectModule,
    RichTextEditorAllModule,
    ToastrModule,
    AvatarModule,
    PerfectScrollbarModule,
    NgxMaterialTimepickerModule,

    // directives
    LoadingSpinnerComponent,
    LoadingDataComponent,
    ConfirmDeleteComponent,
    ReadMoreComponent,
    AttachmentComponent,
    UserComponent,
    AuditsListComponent,
    AuditDetailsComponent,
    LookupModalComponent,
    SizeModalComponent,
    CitesModalComponent,
    ImportComponent
  ],
  providers: [DatePipe]
})

export class SharedModule { }