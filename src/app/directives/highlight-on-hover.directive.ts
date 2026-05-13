import { Directive, HostBinding, HostListener, input } from '@angular/core';

@Directive({
  selector: '[appHighlightOnHover]',
})
export class HighlightOnHoverDirective {
  highlightColor = input('#fff4cf');

  @HostBinding('style.backgroundColor') backgroundColor = '';
  @HostBinding('style.transform') transform = '';

  @HostListener('mouseenter') onMouseEnter(): void {
    this.backgroundColor = this.highlightColor();
    this.transform = 'translateY(-3px)';
  }

  @HostListener('mouseleave') onMouseLeave(): void {
    this.backgroundColor = '';
    this.transform = '';
  }
}
