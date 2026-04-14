import { Component, inject } from '@angular/core'; // Añadimos 'inject'
import { RouterOutlet } from '@angular/router';
import { AuthService } from './services/auth'; // Ajusta la ruta a tu servicio
import { PublicHeaderComponent } from './layout/public-header/public-header.component'; // Importa tus headers
import { PrivateHeaderComponent } from './layout/private-header/private-header.component';
import { FooterComponent } from './layout/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet, 
    PublicHeaderComponent, 
    PrivateHeaderComponent,
    FooterComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  // Inyectamos el servicio para saber si el usuario está logueado
  public authService = inject(AuthService);
  
  protected readonly title = 'mini-app';
}