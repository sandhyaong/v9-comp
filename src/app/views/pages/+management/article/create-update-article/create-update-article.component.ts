import { Component, OnInit, Injector } from '@angular/core';
import { BaseService } from '../../../../../services/base.service';
import { ArticleDto } from '../../../../../models/setting/Article';
import { FormGroup, FormBuilder, FormControl, Validators, AbstractControl } from '@angular/forms';
import { takeUntil, map } from 'rxjs/operators';
// APIs
import { ArticlesController } from '../../../../../APIs/ArticlesController';
import { RichTextEditor, NodeSelection } from '@syncfusion/ej2-angular-richtexteditor';


@Component({
  selector: 'kt-create-update-article',
  templateUrl: './create-update-article.component.html',
  styleUrls: ['./create-update-article.component.scss']
})
export class CreateUpdateArticleComponent extends BaseService implements OnInit {

  public path: Object = {
    saveUrl: 'http://localhost:50010/api/Articles/Save',
    removeUrl: 'https://aspnetmvc.syncfusion.com/services/api/uploadbox/Remove',
    path: 'http://localhost:50010/Articles/'
  };
  public tools: object = {
    items: [
      'Bold', 'Italic', 'Underline', 'StrikeThrough', '|',
      'FontName', 'FontSize', 'FontColor', 'BackgroundColor', '|',
      'LowerCase', 'UpperCase', '|', 'Undo', 'Redo', '|',
      'Formats', 'Alignments', '|', 'OrderedList', 'UnorderedList', '|',
      'Indent', 'Outdent', '|', 'CreateLink', 'Image', 'CreateTable',
      '|', 'ClearFormat', 'Print', 'SourceCode', '|', 'FullScreen']
  };

  isUpdate: boolean = false;
  articleId: number;
  loadingArticle: boolean = false;
  articleDto: ArticleDto = new ArticleDto();
  objectForm: FormGroup;
  imageToUpload: File;

  constructor(public injector: Injector, private formBuilder: FormBuilder) {
    super(injector);

    if (this.router.url.includes('update')) {
      this.isUpdate = true;
      this.activatedRoute.paramMap.subscribe(params => {
        this.articleId = Number(params.get('articleId'));
        this.loadDataById(this.articleId);
      });
    }
    else if (this.router.url.includes('create')) {
      this.subheaderService.setSubheaderVars({
        addBtnUrl: null,
        addBtnPermission: [],
        title: 'New Article',
        objectDetails: null
      });
    }

  }

  ngOnInit() {

    this.objectForm = this.formBuilder.group({
      title: new FormControl(null, [Validators.required, Validators.maxLength(100)]),
      isActive: new FormControl(true, [Validators.required]),
    });

  }

  loadDataById(id: number) {
    this.loadingArticle = true;
    const url = ArticlesController.GetArticleDetails + `?articleId=${id}`;
    this.httpService.GET(url)
    .pipe(takeUntil(this.ngUnsubscribe))
    .subscribe(res => {
        if(res.isPassed) {
          
          this.articleDto = res.data;
          this.loadingArticle = false;
          this.setFormValue();

          this.subheaderService.setSubheaderVars({
            addBtnUrl: null,
            addBtnPermission: [],
            title: 'Edit Article',
            objectDetails: {name: `${this.articleDto.title}`, logoPath: null}
          });

        } else {
          this.OnIsPassedFalse(res.message);
        }
      }, err => this.OnExceptionError());

  }

  setFormValue() {
    this.objectForm.controls["title"].patchValue(this.articleDto.title);
    this.objectForm.controls["isActive"].patchValue(this.articleDto.isActive);
    this._ref.detectChanges();
  }

  isControlHasError(controlName: string, validationType: string): boolean {

    const control = this.objectForm.controls[controlName];
      
      if (!control) {
        return false;
      }

      const result = control.hasError(validationType) && (control.dirty || control.touched);
      // const result = control.hasError(validationType) && (this.loginForm.dirty || this.loginForm.touched);
      return result;
  }


  previewImage(e, imageTag) {

    // Check if the image greater than 800K (800000 in bytes)
    if(e.target.files[0].size >= 800000) {
      const msg = this.translate.instant('VALIDATION.MEDIA_SIZE');
     this.toastrService.error(msg);
    } else {

      this.imageToUpload = e.target.files[0];
          
      var reader = new FileReader();
      reader.onloadend = () => {
        imageTag.src = reader.result;
      }
  
      reader.readAsDataURL(this.imageToUpload);
    }

  }

  submitForm() {

    if(!this.articleDto.message) {
      this.toastrService.error('Message is required');
      return;
    }

		const controls = this.objectForm.controls;
		/** check form */
		if (this.objectForm.invalid) {
			Object.keys(controls).forEach(controlName =>
				controls[controlName].markAsTouched()
			);
			return;
    }
    

    this.loading = true;

    this.articleDto.title    = this.objectForm.value.title;
    this.articleDto.isActive  = this.objectForm.value.isActive;

    let formData:FormData = new FormData();
    if (this.imageToUpload) {
      formData.append('file_upload', this.imageToUpload, this.imageToUpload.name);
    }
    formData.append('articleDto', JSON.stringify(this.articleDto));

    if(this.isUpdate) {

      this.httpService.PUT(ArticlesController.UpdateArticle, formData, true)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        
        if(res.isPassed) {
          this.router.navigate(['/management/articles']);
        } else {
          this.OnIsPassedFalse(res.message);
        }

      }, err => this.OnExceptionError());

    } else {

      this.articleDto.id = 0;

      this.httpService.POST(ArticlesController.CreateArticle, formData, true)
      .pipe(takeUntil(this.ngUnsubscribe))
      .subscribe(res => {
        
        if(res.isPassed) {
          this.router.navigate(['/management/articles']);
        } else {
          this.OnIsPassedFalse(res.message);
        }

      }, err => this.OnExceptionError());

    }

  }

  validator(control: string): boolean {
    const form_field = this.objectForm.get(control);
    if (!form_field.validator) {
      return false;
    }

    const validator = form_field.validator({} as AbstractControl);
    if (validator && validator.required) {
      return true;
    }
    return false;
  }
  

  public onToolbarClick(e, rte: RichTextEditor) { 
    if(rte.imageModule.dialogObj) { 
        let selection: NodeSelection = new NodeSelection(); 
        let range = selection.getRange(rte.contentModule.getDocument()); 
        let save: NodeSelection = selection.save(range, rte.contentModule.getDocument()); 
        let selectParent: Node[] = selection.getParentNodeCollection(range); 
        rte.imageModule.uploadObj.success = function(e: any){ 
        var url = rte.insertImageSettings.path + e.e.currentTarget.statusText; 
          var altText = e.e.currentTarget.statusText; 
          (rte.imageModule as any).uploadUrl  = { url: url, selection: save, altText: altText, selectParent: selectParent}; 
        } 
    } 
  } 

}
