import { Routes } from '@angular/router';
import { Estructuras } from './estructuras/estructuras';
import { Calculadora } from './calculadora/calculadora';
import { Home } from './home/home';
import { ClienteForm } from './cliente-form/cliente-form';
import { Cliente } from './cliente/cliente';

export const routes: Routes = [
  {path: '', redirectTo: '/home', pathMatch: 'full'},
  {path: 'home', component:Home},
  {path: 'estructuras', component: Estructuras},
  {path: 'calculadora', component: Calculadora},
  {path: 'cliente', component: ClienteForm}, //Muestra el formulario (Crear)
  {path: 'cliente/:id', component: ClienteForm}, //Muestra el formulario (Actualizar)
  {path: 'clientes', component: Cliente}, //Muestra tabla de clientes
  {path: '**', redirectTo: '/home'}
];
