import { Directive, ElementRef, HostListener, Input, OnInit, Renderer2, inject } from '@angular/core';

@Directive({
  selector: 'img[rotate]', // Se activa en imágenes con el atributo 'rotate'
  standalone: true
})
export class RotateDirective implements OnInit {
  private el = inject(ElementRef);
  private renderer = inject(Renderer2);

  @Input('rotate') initialRotation: string | number = 0;
  @Input() step: string | number = 10;

  private currentRotation: number = 0;

  ngOnInit(): void {
    // Convertimos a número por si acaso
    this.currentRotation = Number(this.initialRotation) || 0;
    this.actualizarImagen();
  }

  @HostListener('click', ['$event'])
  onClick(event: MouseEvent): void {
    const salto = Number(this.step) || 10;
    
    // Si Shift está pulsado, resta; si no, suma
    if (event.shiftKey) {
      this.currentRotation -= salto;
    } else {
      this.currentRotation += salto;
    }
    
    this.actualizarImagen();
  }

  private actualizarImagen(): void {
    this.renderer.setStyle(this.el.nativeElement, 'transform', `rotate(${this.currentRotation}deg)`);
    this.renderer.setStyle(this.el.nativeElement, 'transition', 'transform 0.3s ease');
  }
}