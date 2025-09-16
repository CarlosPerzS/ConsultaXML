import { Routes } from '@angular/router';
import { CatalogoComponent } from './catalogo/catalogo.component';

export const routes: Routes = [
  {path: 'catalogo',component:CatalogoComponent},
  {path: '', redirectTo:'/catalogo', pathMatch:'full'},
];
