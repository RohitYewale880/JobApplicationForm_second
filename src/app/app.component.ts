import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'JobApplicationForm_second';
  @ViewChild('jonapplicationform') jonapplicationform! : NgForm
  submited : boolean = false

  obj = {
    htmlval : false,
    jsval : false,
    cssval : false,
    angularval:false
  }

  get checkdata() : boolean{
    return Object.values(this.obj).some(ele => ele)
  }

  onSubmit(){
    this.submited = true
    if(this.jonapplicationform.invalid){
      this.jonapplicationform.control.markAllAsTouched()
    }else{
      let getconfirm= confirm(`The form is valid now save the data...`)
      if(getconfirm){
        this.jonapplicationform.reset()
        alert('Form Submitted Successfully');
      }
    }
  }
}
