import { Component , OnInit } from '@angular/core';
import {Producto} from '../modelos/producto';
import {ProductoService} from '../servicios/producto.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-catalogo',
  templateUrl: './catalogo.component.html',
  styleUrl: './catalogo.component.css',
  imports:[CommonModule]
})

export class CatalogoComponent implements OnInit{
    productos:Producto[]=[];
    constructor(private productoService:ProductoService){}
    async ngOnInit(){
      this.productos = await this.productoService.getProductos();
    }
}
