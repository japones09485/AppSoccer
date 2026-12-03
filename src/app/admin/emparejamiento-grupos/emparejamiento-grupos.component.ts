import { Component, OnInit, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-emparejamiento-grupos',
  imports: [CommonModule, FormsModule],
  templateUrl: './emparejamiento-grupos.component.html',
})
export class EmparejamientoGruposComponent implements OnInit {
  grupos: any[] = [];
  creando = false;
  nuevoNombre = '';
  nuevaFase: number = 1;
  isLoading = false;
  faseActiva: number = 1;

  private readonly destroyRef = inject(DestroyRef);
  constructor(private api: ApiService) {}

  ngOnInit(): void { this.cargar(); }

  get gruposPorFase(): { fase: number; items: any[] }[] {
    const map = new Map<number, any[]>();
    for (const g of this.grupos) {
      const fase = Number(g.fase);
      if (!map.has(fase)) map.set(fase, []);
      map.get(fase)!.push(g);
    }
    return Array.from(map.entries())
      .sort((a, b) => a[0] - b[0])
      .map(([fase, items]) => ({ fase, items }));
  }

  cargar() {
    this.api.getEmpGrupos()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({ next: (r: any) => this.grupos = r.grupos });
  }

  guardar() {
    if (!this.nuevoNombre.trim()) return;
    this.isLoading = true;
    const fd = new FormData();
    fd.append('nombre', this.nuevoNombre.trim().toUpperCase());
    fd.append('fase', String(this.nuevaFase));
    this.api.saveEmpGrupo(fd).subscribe({
      next: (r: any) => {
        this.isLoading = false;
        if (r.success) {
          this.grupos = r.grupos;
          this.nuevoNombre = '';
          this.creando = false;
        }
      },
      error: () => { this.isLoading = false; }
    });
  }

  eliminar(id: number) {
    Swal.fire({ title: '¿Eliminar grupo?', showDenyButton: true, confirmButtonText: 'Sí' })
      .then(r => {
        if (r.isConfirmed) {
          this.api.deleteEmpGrupo(id).subscribe({
            next: (res: any) => { if (res.success) this.grupos = res.grupos; }
          });
        }
      });
  }

  cancelar() { this.creando = false; this.nuevoNombre = ''; this.nuevaFase = 1; }
}
