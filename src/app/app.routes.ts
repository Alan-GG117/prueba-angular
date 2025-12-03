import { Routes } from '@angular/router';
import { Estructuras } from './estructuras/estructuras';
import { Calculadora } from './calculadora/calculadora';
import { Home } from './home/home';

export const routes: Routes = [
  {path: '', redirectTo: '/home', pathMatch: 'full'},
  {path: 'home', component:Home},
  {path: 'estructuras', component: Estructuras},
  {path: 'calculadora', component: Calculadora}
];
