import { Directive, ElementRef, HostListener, Input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[disable]',
})
export class Disable {
  constructor(private ele:ElementRef, private render2:Renderer2) { // dependency injection searcg for ElementRef and Renderer2 and injects it in the constructor
    render2.setStyle(ele.nativeElement, 'backgroundColor', this.defaultColor); // good method
    // ele.nativeElement.style.backgroundColor = 'yellow'; // bad method
  }

  @Input('defaultColor') defaultColor: string = 'blue';
  @Input('disabledColor') disabledColor: string = 'gray';

  @HostListener('click') 
  click() {
    this.render2.setStyle(this.ele.nativeElement, 'backgroundColor', this.disabledColor);
    this.render2.setStyle(this.ele.nativeElement, 'cursor', 'not-allowed');
    this.render2.setProperty(this.ele.nativeElement, 'innerText', 'processing...');
    this.render2.setAttribute(this.ele.nativeElement, 'disabled', 'true');
  
    setTimeout(() => {
      this.render2.setStyle(this.ele.nativeElement, 'backgroundColor', this.defaultColor);
      this.render2.setStyle(this.ele.nativeElement, 'cursor', 'pointer');
      this.render2.setProperty(this.ele.nativeElement, 'innerText', 'Enroll');
      this.render2.removeAttribute(this.ele.nativeElement, 'disabled');
    }, 3000);
  }

  
}
