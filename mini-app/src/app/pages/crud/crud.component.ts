import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { AuthService } from '../../services/auth';


@Component({
  selector: 'app-crud',
  imports: [
      CommonModule,
    MatCardModule,
    MatDividerModule
  ],
  templateUrl: './crud.component.html',
  styleUrl: './crud.component.scss',
})
export class CrudComponent {
  public title: string = 'Pagina Crud';
    public authService = inject(AuthService);
}
