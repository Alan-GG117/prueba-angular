import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-calculadora',
  imports: [FormsModule],
  templateUrl: './calculadora.html',
  styleUrl: './calculadora.css',
})
export class Calculadora {
  titulo: string='Calculadora simple';
  num1: number=5;
  num2: number=2;
  res: number=0;

  sumar() {
    this.res = this.num1 + this.num2;
    console.log(this.res);
  }

  multiplicar() {
    this.res = this.num1 * this.num2;
    console.log(this.res);
  }

  restar() {
    this.res = this.num1 - this.num2;
    console.log(this.res);
  }

  dividir() {
    this.res = this.num1 / this.num2;
    console.log(this.res);
  }
}
