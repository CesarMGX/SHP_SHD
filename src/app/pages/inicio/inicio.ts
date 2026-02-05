import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import AOS from 'aos'; // * Animaciones

// Esto le dice a TypeScript: "Confía en mí, existe una variable llamada bootstrap"
declare var bootstrap: any;

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule], // Agregamos CommonModule para poder usar directivas como *ngFor
  templateUrl: './inicio.html',
  styleUrls: ['./inicio.css']
})
export class Inicio implements OnInit{

  // Variable para almacenar el juego
  juegoSeleccionado: any = null;

  juegos = [
    {
      titulo: 'Grand Theft Auto V',
      descripcion: 'Explora el mundo abierto de Los Santos en esta aventura criminal épica.',
      imagen: '/images/gta5.jpg' 
    },
    {
      titulo: 'Minecraft',
      descripcion: 'Construye, explora y sobrevive en un mundo generado procedimentalmente.',
      imagen: '/images/minecraft.jpg'
    },
    {
      titulo: 'Resident Evil 4',
      descripcion: 'Sobrevive al horror y rescata a la hija del presidente en una aldea maldita.',
      imagen: '/images/re4.jpg'
    },
    {
      titulo: 'Cyberpunk 2077',
      descripcion: 'Sumérgete en Night City, una megalópolis obsesionada con el poder y el glamour.',
      imagen: '/images/cyberpunk.jpeg'
    },
    {
      titulo: 'The Legend of Zelda',
      descripcion: 'Una aventura épica a través de los cielos y las tierras de Hyrule.',
      imagen: '/images/zelda.jpg'
    },
    {
      titulo: 'Elden Ring',
      descripcion: 'Un vasto mundo de fantasía oscura creado por Hidetaka Miyazaki y G.R.R. Martin.',
      imagen: '/images/ring.jpg'
    }
  ];

  ngOnInit() {
    AOS.init({
      duration: 1000, /* Duración de la animación en milisegundos */
      once: false,    /* se anima cada vez que subes y bajas */
      mirror: true    /* Esto ayuda a que se re-anime al hacer scroll hacia arriba */
    });
  }

  // Función que se llama al dar click en un juego
  abrirModal(juego: any) {
    // Primero guardamos el juego
    this.juegoSeleccionado = juego;

    // Buscamos el elemento de la ventana en el HTML por su ID
    const modalElement = document.getElementById('modalJuego');
    
    if (modalElement) {
      // Creamos la instancia de Bootstrap y la mostramos
      const modal = new bootstrap.Modal(modalElement);
      modal.show();
    }
  }

}