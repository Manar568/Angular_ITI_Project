import { Directive, ElementRef } from '@angular/core';

@Directive({
  selector: '[appAddBorderShadow]'
})


export class AddBorderShadow {

  constructor(private el:ElementRef) { 

// this.el.nativeElement.style.border='5px solid gray'
// this.el.nativeElement.style.boxShadow='2px solid gray'

 this.el.nativeElement.style.boxShadow = '.2 4px 15px rgba(62, 66, 63, 0.15)';
    this.el.nativeElement.style.border = '2px solid #484844';
        this.el.nativeElement.style.overflow = 'hidden';


  }

}
