import { Component, OnInit, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-emparejamientos',
  imports: [CommonModule, FormsModule],
  templateUrl: './emparejamientos.component.html',
})
export class EmparejamientosComponent implements OnInit {
  emparejamientos: any[] = [];
  catalogoGrupos: any[] = [];
  isLoading = false;

  mdCreando = false;
  nuevaFase: number = 1;
  nuevoTipo: string = 'grupo';
  nuevoGrupo: string = '';
  nuevaPosicion: number = 1;

  // tabs
  faseActiva: number = 1;

  private readonly destroyRef = inject(DestroyRef);
  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.cargar();
    this.api.getEmpGrupos().pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({ next: (r: any) => this.catalogoGrupos = r.grupos || [] });
  }

  get fases(): number[] {
    const set = new Set(this.emparejamientos.map((e: any) => Number(e.fase)));
    return Array.from(set).sort((a, b) => a - b);
  }

  get porFaseActiva(): any[] {
    return this.emparejamientos.filter((e: any) => Number(e.fase) === this.faseActiva);
  }

  get gruposActivos(): any[] {
    return this.porFaseActiva.filter((e: any) => e.tipo === 'grupo');
  }

  get reclasActivos(): any[] {
    return this.porFaseActiva.filter((e: any) => e.tipo === 'reclasificacion');
  }

  get gruposActivosPares(): any[][] {
    const map = new Map<string, any[]>();
    for (const e of this.gruposActivos) {
      if (!map.has(e.grupo)) map.set(e.grupo, []);
      map.get(e.grupo)!.push(e);
    }
    return Array.from(map.values());
  }

  get gruposDeFase(): any[] {
    return this.catalogoGrupos.filter((g: any) => Number(g.fase) === Number(this.nuevaFase));
  }

  abrirModal() { this.mdCreando = true; this.nuevoGrupo = ''; this.nuevaPosicion = 1; this.nuevoTipo = 'grupo'; }

  cargar() {
    this.api.getEmparejamientos().pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({ next: (r: any) => this.emparejamientos = r.emparejamientos || [] });
  }

  guardar() {
    if (!this.nuevaFase || !this.nuevoTipo || !this.nuevaPosicion) return;
    if (this.nuevoTipo === 'grupo' && !this.nuevoGrupo) return;
    this.isLoading = true;
    const fd = new FormData();
    fd.append('fase', String(this.nuevaFase));
    fd.append('tipo', this.nuevoTipo);
    fd.append('grupo', this.nuevoTipo === 'grupo' ? this.nuevoGrupo : '');
    fd.append('posicion', String(this.nuevaPosicion));
    this.api.saveEmparejamiento(fd).subscribe({
      next: (r: any) => {
        this.isLoading = false;
        if (r.success) {
          this.emparejamientos = r.emparejamientos;
          this.faseActiva = this.nuevaFase;
          this.nuevoGrupo = '';
          this.nuevaPosicion = 1;
          this.mdCreando = false;
        }
      },
      error: () => { this.isLoading = false; }
    });
  }

  eliminar(id: number) {
    Swal.fire({ title: '¿Eliminar emparejamiento?', showDenyButton: true, confirmButtonText: 'Sí' })
      .then(r => {
        if (r.isConfirmed) {
          this.api.deleteEmparejamiento(id).subscribe({
            next: (res: any) => { if (res.success) this.emparejamientos = res.emparejamientos; }
          });
        }
      });
  }

  cancelar() { this.mdCreando = false; this.nuevoGrupo = ''; this.nuevaPosicion = 1; this.nuevoTipo = 'grupo'; }

  generar() {
    Swal.fire({
      title: '¿Completar emparejamientos?',
      text: 'Se agregarán los slots faltantes sin borrar los que ya existen.',
      icon: 'warning',
      showDenyButton: true,
      confirmButtonText: 'Sí, generar',
      denyButtonText: 'Cancelar'
    }).then(r => {
      if (r.isConfirmed) {
        this.isLoading = true;
        this.api.generateEmparejamientos().subscribe({
          next: (res: any) => {
            this.isLoading = false;
            if (res.success) {
              this.emparejamientos = res.emparejamientos;
              this.faseActiva = this.fases[0] || 1;
              const msg = res.total > 0 ? `Se agregaron ${res.total} slots faltantes.` : 'Todo ya estaba completo.';
              Swal.fire('Listo', msg, 'success');
            }
          },
          error: () => { this.isLoading = false; }
        });
      }
    });
  }

  countFase(fase: number): number {
    return this.emparejamientos.filter((e: any) => Number(e.fase) === fase).length;
  }
}
