import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  private products: Product[] = [
    {
      id: 1,
      nombre: 'Vape Pod Starter',
      descripcion: 'Ideal para principiantes. Compacto y fácil de usar con batería de larga duración.',
      precio: 120000,
      imagen: 'https://okvape.co.uk/wp-content/uploads/2021/05/OK-Pod-Starter-Kit-2.jpg'
    },
    {
      id: 2,
      nombre: 'Mod Box Pro',
      descripcion: 'Para usuarios avanzados. Control de temperatura y potencia variable.',
      precio: 320000,
      imagen: 'https://www.vapevo.com/cdn/shop/files/lost-vape-box-mod-thelema-solo-100w-black-carbon-fiber.jpg?v=1736276664&width=800'
    },
    {
      id: 3,
      nombre: 'Vape Pen Classic',
      descripcion: 'Diseño elegante y discreto. Perfecto para llevar a todas partes.',
      precio: 160000,
      imagen: 'https://cdn.vapeo24.com/25b27c2e-f1c3-45f1-ed4a-0d2696b80100/md'
    },
    {
      id: 4,
      nombre: 'E-Liquid Premium',
      descripcion: 'Variedad de sabores. Disponible en diferentes concentraciones de nicotina.',
      precio: 52000,
      imagen: 'https://m.media-amazon.com/images/I/81o0nv1qK1L.jpg'
    },
    {
      id: 5,
      nombre: 'Kit Completo Deluxe',
      descripcion: 'Todo lo que necesitas para empezar. Incluye dispositivo, líquidos y accesorios.',
      precio: 400000,
      imagen: 'https://vapeuk.co.uk/media/wysiwyg/6--geekvape-aegis-legend-5-vape-kit_1.jpg'
    },
    {
      id: 6,
      nombre: 'Accesorios Variados',
      descripcion: 'Resistencias, baterías, cargadores y más para tu dispositivo.',
      precio: 40000,
      imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGOcW5m9p1AE0u_A-i30KxrdyTL9BbtlCfnA&s'
    }
  ];

  constructor() { }

  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }
}
