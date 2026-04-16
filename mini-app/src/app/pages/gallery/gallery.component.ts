import { Component,ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { RotateDirective } from '../../rotate';

@Component({
  selector: 'app-gallery',
  imports: [
    CommonModule,
    MatCardModule,
    MatDividerModule,
    RotateDirective
  ],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss',
})
export class GalleryComponent {
  private cdr = inject(ChangeDetectorRef);
  fotos=[
    {id:1, src:"fotos/1.png", title:"Foto 1"},
    {id:2, src:"fotos/2.png", title:"Foto 2"},
    {id:3, src:"fotos/3.png", title:"Foto 3"},
    {id:4, src:"fotos/4.png", title:"Foto 4"},
    {id:5, src:"fotos/5.png", title:"Foto 5"},
    {id:6, src:"fotos/6.png", title:"Foto 6"},
    {id:7, src:"fotos/7.png", title:"Foto 7"},
    {id:8, src:"fotos/8.png", title:"Foto 8"}
  ]

  indiceActual: number = 0;
  ancho:number = 500;
  reproductor: any = null;
  inicioPagina: number = 0;

  seleccionar(indice: number) {
    this.indiceActual = indice;
  }

  siguiente() {
    if(this.indiceActual < this.fotos.length - 1) {
      this.indiceActual++;
    }
  }

  anterior() {
    if(this.indiceActual > 0) {
      this.indiceActual--;
    }
  }

  cambiarTamano(valor: number) {
    this.ancho += valor;
  }

  play(){
    if(this.reproductor) {
      return;
    }
    this.reproductor=setInterval(() => {
      this.indiceActual=(this.indiceActual+1)%this.fotos.length;
      this.cdr.detectChanges();
    }, 2000);
  }

  stop(){
  clearInterval(this.reproductor);
  this.reproductor=null;
  }

  siguienteLista(){
    if(this.inicioPagina +3 < this.fotos.length) {
      this.inicioPagina+=3;
    }
  }

  anteriorLista(){
    if(this.inicioPagina > 0) {
      this.inicioPagina-=3;
    }
  }

}
