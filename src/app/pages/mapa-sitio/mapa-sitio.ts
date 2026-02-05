import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import AOS from 'aos';

@Component({
  selector: 'app-mapa-sitio',
  imports: [CommonModule, RouterModule],
  templateUrl: './mapa-sitio.html',
  styleUrl: './mapa-sitio.css',
})
export class MapaSitio implements OnInit {

  // Nodo raíz
  rootNode = {
    titulo: 'NÚCLEO',
    ruta: '/',
    icono: 'bi-house-fill',
    desc: 'Acceso principal',
    esstado: 'active'
  };

  // Nodos Hijos (Ramas)
  nodos = [
    {
      titulo: 'ELEMENTOS',
      ruta: '/elementos',
      icono: 'bi-cpu-fill',
      desc: 'HUD del sistema',
      color: 'blue'
    },
    {
      titulo: 'MENÚ',
      ruta: '/menu',
      icono: 'bi-cart-fill',
      desc: 'Compras',
      color: 'purple'
    },
    {
      titulo: 'BREADCRUMBS',
      ruta: '/breadcrumbs',
      icono: 'bi-signpost-split-fill',
      desc: 'Nada por aquí',
      color: 'green'
    },
    {
      titulo: 'BUSCADOR',
      ruta: '/busqueda',
      icono: 'bi-search',
      desc: 'Búsqueda avanzada',
      color: 'orange'
    }
  ];

  // Inicializador de AOS
  ngOnInit() {
    AOS.init();
  }

}
