import { Component, OnInit } from '@angular/core';
import { Cliente } from '../data/cliente';
import Swal from 'sweetalert2';
import { ActivatedRoute, Router } from '@angular/router';
import { clienteService } from '../service/clienteService';

@Component({
  selector: 'app-cliente-form',
  imports: [],
  templateUrl: './cliente-form.html',
  styleUrl: './cliente-form.css',
})
export class ClienteForm implements OnInit {
  titulo: string = 'Cliente form';
  cliente: Cliente = new Cliente();

  constructor(
    private clienteService: clienteService,
    private router: Router,
    private activateRoute: ActivatedRoute
  ) {}

  ngOnInit() {
    //Al cargar la clase, puede hacer operaciones
    this.mostrarCliente();
  }

  mostrarCliente(): void {
    this.activateRoute.params.subscribe(
      (params) => {
        let id = params['id'];
        if(id) {
          this.clienteService.leerCliente(id).subscribe(
            (elCliente) => (this.cliente = elCliente)
          )
        }
      }
    )
    Swal.fire('Temporal', 'ESto se cargara de los datos del servicio', 'info');
  }

  create():void {
    this.clienteService.crearCliente(this.cliente).subscribe(
      (elCliente) => {
        this.router.navigate(['/clientes']);
        Swal.fire('Nuevo Cliente', `Cliente: ${this.cliente.nombre} se creó satisfactoriamente`, 'success');
      }
    )
  }
}
