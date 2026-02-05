import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import AOS from 'aos';

declare var bootstrap: any; // Utilizar boostrap

@Component({
  selector: 'app-elementos-sitio',
  imports: [CommonModule],
  templateUrl: './elementos-sitio.html',
  styleUrl: './elementos-sitio.css',
})
export class ElementosSitio implements OnInit {

  hpValue = 75;
  manaValue = 40;
  xpValue = 90;
  tiempoRestante: number = 10;
  timer: any = null;        // Almacena el temporizador
  juegoTerminado: boolean = false; // Nos dice si ya perdió

  // Datos sobre las misiones
  misiones = [
    {
      titulo: 'Misión Principal: El Código Perdido',
      descripcion: 'Debes encontrar el error de sintaxis en el componente principal antes de que el servidor colapse.',
      recompensa: '1000 XP',
      estado: 'En curso'
    },
    {
      titulo: 'Misión Secundaria: Estilos Neon',
      descripcion: 'Aplica clases CSS personalizadas para que brille.',
      recompensa: 'Un abrazo xd',
      estado: 'Completada'
    },
    {
      titulo: 'Evento: Ataque de Hackers',
      descripcion: 'Únete a tu equipo para defender la base de datos contra los hackers.',
      recompensa: 'Una laptop gamer',
      estado: 'Pendiente'
    }];

    constructor(private cdr: ChangeDetectorRef) {} // Necesario para actualizar la vista desde el temporizador

    // Utilizando AOS
    ngOnInit() {
    AOS.init({
      duration: 800, // Un poco más rápido que en el inicio para que se sienta ágil
      once: false,   // Se anima cada vez que bajas o subes
      mirror: true
    });
  }

    // Función para simular/recibir daño
recibirDano() {
    if (this.hpValue > 5) {
      this.hpValue -= 10;
    }
    // Si la vida es crítica Y no hemos perdido aún
    if (this.hpValue <= 5 && !this.juegoTerminado) {
      this.mostrarAlertaCritica();
    }
  }

  curar() {
    if (this.hpValue < 100 && !this.juegoTerminado) {
      this.hpValue += 10;
    }
  }

  // * Lógica del juego

  mostrarAlertaCritica() {
    // Preparamos el escenario
    this.tiempoRestante = 10;
    this.juegoTerminado = false;

    // Abrimos la modal
    const modalElement = document.getElementById('modalPeligro');
    if (modalElement) {
      const modal = new bootstrap.Modal(modalElement);
      modal.show();
    }

    // Iniciamos la cuenta regresiva
    this.iniciarConteo();
  }

  iniciarConteo() {
    // Limpiamos cualquier reloj anterior por seguridad
    this.detenerReloj();

    this.timer = setInterval(() => {
      this.tiempoRestante--; // Restamos 1 segundo
      this.cdr.detectChanges();

      if (this.tiempoRestante <= 0) {
        this.gameOver(); // Si llega a 0,se termina el juego
      }
    }, 1000); // Se ejecuta cada segundo
  }

  gameOver() {
    this.detenerReloj();
    this.juegoTerminado = true;
    this.hpValue = 0; // muerto
    this.cdr.detectChanges(); // Forzamos actualización final
  }

  curarDeEmergencia() {
    this.detenerReloj(); // Si lo logra, se detiene el reloj
    this.hpValue = 55;   // Recuperamos vida
    this.cerrarModal();
  }

  reiniciarJuego() {
    this.detenerReloj();
    this.hpValue = 100;       // Vida llena
    this.juegoTerminado = false; // Reseteamos estado
    this.cerrarModal();
  }

  // Funciones auxiliares
  detenerReloj() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  cerrarModal() {
    const modalElement = document.getElementById('modalPeligro');
    const modal = bootstrap.Modal.getInstance(modalElement);
    if (modal) modal.hide();
  }

}
