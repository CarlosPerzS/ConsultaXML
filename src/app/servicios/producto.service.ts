import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Producto } from '../modelos/producto';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  
  constructor(private http: HttpClient) {}

  async getProductos(): Promise<Producto[]> {
    const xmlText = await firstValueFrom(
      this.http.get('catalogo.xml', { responseType: 'text' })
    );
    
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlText, 'application/xml');
    const productos: Producto[] = [];
    const nodos = xmlDoc.getElementsByTagName('Producto');
    
    for(let i = 0; i < nodos.length; i++){
      const nodo = nodos[i];
      productos.push({
        id: Number(nodo.getElementsByTagName('id')[0].textContent),
        nombre: String(nodo.getElementsByTagName('nombre')[0].textContent),
        precio: Number(nodo.getElementsByTagName('precio')[0].textContent),
      });
    }
    
    return productos;
  }
}