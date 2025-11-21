import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrls: ['./header.scss']
})
export class HeaderComponent {
  title = 'VapeShop';
  subtitle = 'Tu tienda de confianza en cigarrillos electrónicos';
}