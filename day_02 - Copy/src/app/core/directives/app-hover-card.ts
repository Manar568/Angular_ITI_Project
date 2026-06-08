import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appAppHoverCard]'
})
export class AppHoverCard {
  
  @Input() hoverScale:string='1.05';
  @Input() hoverShadow:string='0 8px 24px rgba(25, 4, 4, 0.5)';

  constructor(private el:ElementRef) {}

@HostListener('mouseenter') onMouseEnter(){
 this.el.nativeElement.style.transform = `scale(${this.hoverScale})`;
  this.el.nativeElement.style.boxShadow = this.hoverShadow;
}

@HostListener('mouseleave') onMouseLeave(){
  this.el.nativeElement.style.transform='scale(1)';
  this.el.nativeElement.style.boxShadow='none';

}


   

}
