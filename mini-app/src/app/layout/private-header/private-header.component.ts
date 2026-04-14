import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

// Importaciones de Angular Material
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { AuthService } from '../../services/auth';
import { PrivateMenuComponent } from '../private-menu/private-menu.component';

@Component({
  selector: 'app-private-header',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    PrivateMenuComponent
  ],
  templateUrl: './private-header.component.html',
  styleUrl: './private-header.component.scss'
})
export class PrivateHeaderComponent {
  public authService = inject(AuthService);
  private router = inject(Router);

  handleLogout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}