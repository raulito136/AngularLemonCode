import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { AuthService } from '../../services/auth';


@Component({
  selector: 'app-home',
  imports: [  
    CommonModule,
    MatCardModule,
    MatDividerModule,],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  public title: string = 'Pagina Home';
    public authService = inject(AuthService);

}

