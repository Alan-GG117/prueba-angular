import { Component } from '@angular/core';
import { Cliente } from '../data/cliente';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-estructuras',
  imports: [],
  templateUrl: './estructuras.html',
  styleUrl: './estructuras.css',
})
export class Estructuras {
  titulo: string = 'Estructuras y Clientes';
  cliente: Cliente = new Cliente();
  //listaClientes: Cliente[] = [];
  listaClientes: Cliente[] = [
    {
      idCliente: 1,
      nombre: 'Alan',
      paterno: 'Gonzalez',
      materno: 'Gonzalez',
      email: 'alanino05@hotmail.com',
    },
    {
      idCliente: 2,
      nombre: 'Mauricio',
      paterno: 'Santiago',
      materno: 'De Luis',
      email: 'mau1234@gmail.com',
    },
    {
      idCliente: 3,
      nombre: 'Astrid',
      paterno: 'Mejia',
      materno: 'Mendoza',
      email: 'astridola@yahoo.com',
    },
  ];

  delete(cliente: Cliente): void {
    Swal.fire({
      title: 'Estas seguro?',
      text: "No se puede revertir el cambio!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Siiii, que se largue!',
    }).then((result) => {
      if (result.isConfirmed) {
        //Aqui va la lógica de eliminación :))
        //Acento invertido alt+96
        Swal.fire({
          title: 'Borrado!',
          text: `El registro ${cliente.idCliente} se elimino satisfactoriamente`,
          icon: 'success',
        });
      }
    });
  }
}
