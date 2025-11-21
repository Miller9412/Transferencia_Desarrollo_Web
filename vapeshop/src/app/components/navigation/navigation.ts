import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navigation',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navigation.html',
  styleUrls: ['./navigation.scss']
})
export class NavigationComponent {
  menuItems = [
    { route: '/home', label: 'Inicio', fragment: '' },
    { route: '/home', label: 'Productos', fragment: 'productos' },
    { route: '/home', label: 'Información', fragment: 'info' },
    { route: '/contact', label: 'Contacto', fragment: '' }
  ];
}
