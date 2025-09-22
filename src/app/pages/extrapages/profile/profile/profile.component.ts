import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TokenStorageService } from 'src/app/core/services/token-storage.service';

type Camara = { nombre: string; entrada: string; tipo: string; online: boolean };
type Actividad = { titulo: string; fecha: Date; detalle: string };
type Documento = { nombre: string; tipo: string; tamano: string; fecha: Date };

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
  standalone: false
})
export class ProfileComponent implements OnInit {

  /** Mostrar/ocultar el bloque de “resumen rápido” (las 4 tarjetas). */
  mostrarResumen = false;

  // ---- Datos del usuario (enfocado a monitoreo)
  userData: any = {
    nombre: '',
    rol: '',
    area: '',
    organizacion: '',
    sede: '',
    email: '',
    avatar: 'assets/images/users/avatar-1.jpg',
    fechaAlta: new Date(),
    ultimoAcceso: new Date(),
    activo: true,
    accesos: [] as string[],
    entradasAsignadas: [] as string[]
  };

  // ---- KPIs y colecciones
  kpis = { alertasHoy: 0 };

  preferencias = {
    notificaciones: true,
    email: true,
    push: false,
    severidadMin: 'Media',
    idioma: 'es',
    tz: 'America/Mexico_City'
  };

  camarasAsignadas: Camara[] = [];
  actividad: Actividad[] = [];
  documentos: Documento[] = [];

  constructor(
    private tokenStorage: TokenStorageService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Lee el usuario del TokenStorage y mapea a la ficha operativa
    const u: any = this.tokenStorage.getUser() || {};

    const nombre =
      `${u.first_name || u.name || ''} ${u.last_name || ''}`.trim() || 'Usuario';
    const sede =
      (u.city && u.country) ? `${u.city}, ${u.country}` : (u.city || 'Tonalá, Jalisco');

    this.userData = {
      nombre,
      rol: u.role || 'Operador/a de Monitoreo',
      area: u.area || 'Seguridad / Analítica',
      organizacion: u.org || 'CUT Tonalá',
      sede,
      email: u.email || '—',
      avatar: u.avatar || 'assets/images/users/avatar-1.jpg',
      fechaAlta: u.joining_date ? new Date(u.joining_date) : new Date(2024, 0, 24),
      ultimoAcceso: new Date(),
      activo: (u.active !== false),
      accesos: u.accesos || ['Dashboard', 'Alertas', 'Reportes', 'Administración'],
      entradasAsignadas: u.entradasAsignadas || ['Entrada 1', 'Entrada 2']
    };

    // KPIs mock (ajusta con backend cuando lo conectes)
    this.kpis = { alertasHoy: u.alertasHoy ?? 7 };

    // Preferencias (si vienen del token úsalo; si no, defaults)
    this.preferencias = {
      notificaciones: u.pref?.notificaciones ?? true,
      email: u.pref?.email ?? true,
      push: u.pref?.push ?? false,
      severidadMin: u.pref?.severidadMin ?? 'Media',
      idioma: u.pref?.idioma ?? 'es',
      tz: u.pref?.tz ?? 'America/Mexico_City'
    };

    // Cámaras, actividad y documentos (mock o desde token)
    this.camarasAsignadas = u.camarasAsignadas ?? [
      { nombre: 'CAM-E1-01', entrada: 'Entrada 1', tipo: 'IP', online: true },
      { nombre: 'CAM-E1-02', entrada: 'Entrada 1', tipo: 'IP', online: true },
      { nombre: 'CAM-E2-01', entrada: 'Entrada 2', tipo: 'IP', online: false }
    ];

    this.actividad = u.actividad ?? [
      { titulo: 'Inició sesión', fecha: new Date(), detalle: 'Sesión desde navegador Chrome' },
      { titulo: 'Descargó reporte diario', fecha: new Date(Date.now() - 3600_000), detalle: 'Formato PDF' },
      { titulo: 'Actualizó preferencias', fecha: new Date(Date.now() - 7200_000), detalle: 'Notificaciones push desactivadas' }
    ];

    this.documentos = u.documentos ?? [
      { nombre: 'Procedimiento de alertas.pdf', tipo: 'PDF', tamano: '820 KB', fecha: new Date(2025, 7, 12) },
      { nombre: 'Mapa cámaras.xlsx', tipo: 'Excel', tamano: '120 KB', fecha: new Date(2025, 7, 10) }
    ];
  }

  // ---- Acciones
  refrescarAsignaciones() {
    // TODO: llamar a backend / servicio para refrescar cámaras/entradas
    // this.camarasAsignadas = await servicio.getCamaras(userId)
    console.log('Refrescar asignaciones');
  }

  guardarPreferencias() {
    // TODO: persistir en backend; por ahora, guardamos en localStorage como demo
    localStorage.setItem('perfil_preferencias', JSON.stringify(this.preferencias));
    console.log('Preferencias guardadas', this.preferencias);
  }

  cerrarSesion() {
    this.tokenStorage.signOut?.(); // si tu servicio expone signOut
    this.router.navigate(['/auth/login']);
  }
}
