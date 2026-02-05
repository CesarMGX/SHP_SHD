import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import AOS from 'aos';

declare var bootstrap: any;

@Component({
  selector: 'app-menu',
  imports: [CommonModule, FormsModule],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu implements OnInit {

  // Controla qué pestaña está activa por defecto
  categoriaActual: string = 'armas';

  // Variables de compra
  itemSeleccionado: any = null;
  cantidadCompra: number = 1;
  estadoCompra: 'seleccion' | 'procesando' | 'exito' = 'seleccion';

  // Base de datos de items
  items = [
    {
      nombre: 'Rifle de Plasma',
      categoria: 'armas',
      precio: 4500,
      rareza: 'legendario',
      icono: 'bi-controller',
      descripcion: 'Dispara ráfagas de energía concentrada.'
    },
    {
      nombre: 'Katana Neón',
      categoria: 'armas',
      precio: 2500,
      rareza: 'epico',
      icono: 'bi-scissors',
      descripcion: 'Hoja de acero templado con filo láser.'
    },
    {
      nombre: 'Escudo Holo',
      categoria: 'armaduras',
      precio: 1500,
      rareza: 'raro',
      icono: 'bi-shield-shaded',
      descripcion: 'Genera una barrera temporal frente al usuario.'
    },
    {
      nombre: 'Casco Táctico',
      categoria: 'armaduras',
      precio: 800,
      rareza: 'comun',
      icono: 'bi-robot',
      descripcion: 'HUD integrado y visión nocturna básica.'
    },
    {
      nombre: 'Poción de Salud',
      categoria: 'consumibles',
      precio: 150,
      rareza: 'comun',
      icono: 'bi-heart-fill',
      descripcion: 'Restaura 50 HP al instante.'
    },
    {
      nombre: 'Batería de Maná',
      categoria: 'consumibles',
      precio: 300,
      rareza: 'raro',
      icono: 'bi-lightning-charge-fill',
      descripcion: 'Recarga tu energía para habilidades especiales.'
    },
    {
      nombre: 'Elixir de Furia',
      categoria: 'consumibles',
      precio: 1200,
      rareza: 'legendario',
      icono: 'bi-fire',
      descripcion: 'Duplica el daño infligido por 30 segundos.'
    }
  ];

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    AOS.init();
  }

  // Función para cambiar de pestaña
  seleccionarCategoria(categoria: string) {
    this.categoriaActual = categoria;
  }

  // Función para filtrar la lista en el HTML
  obtenerItemsFiltrados() {
    return this.items.filter(item => item.categoria === this.categoriaActual);
  }

  // --- Lógica de compra ---

  abrirModalCompra(item: any) {
    this.itemSeleccionado = item;
    this.cantidadCompra = 1; 
    this.estadoCompra = 'seleccion'; 

    const modalElement = document.getElementById('modalCompra');
    if (modalElement) {
      const modal = new bootstrap.Modal(modalElement);
      modal.show();
    }
  }

  // Sumar cantidad
  incrementar() {
    if (this.cantidadCompra < 99) this.cantidadCompra++;
  }

  // Restar cantidad
  decrementar() {
    if (this.cantidadCompra > 1) this.cantidadCompra--;
  }

  // Obtener total
  get totalPagar() {
    return this.itemSeleccionado ? this.itemSeleccionado.precio * this.cantidadCompra : 0;
  }

  // Confirmar compra
  confirmarCompra() {
    this.estadoCompra = 'procesando';
    
    // Esperamos 2 segundos
    setTimeout(() => {
      this.estadoCompra = 'exito';
      this.cdr.detectChanges(); 
    }, 2000);
  }

  cerrarModal() {
    const modalElement = document.getElementById('modalCompra');
    const modal = bootstrap.Modal.getInstance(modalElement);
    if (modal) modal.hide();
  }

}