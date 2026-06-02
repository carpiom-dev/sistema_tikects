import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';

export interface ModuleData {
  id: string;
  name: string;
  description: string;
  active: boolean;
}

const MOCK_MODULES: ModuleData[] = [
  { id: '1', name: 'Gestión de Tickets', description: 'Módulo principal', active: true },
  { id: '2', name: 'Administración', description: 'Configuración del sistema', active: true },
  { id: '3', name: 'Reportes', description: 'Módulo de analíticas', active: false }
];

@Component({
  selector: 'app-modules',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule, MatIconModule, MatChipsModule, MatDialogModule],
  templateUrl: './modules.component.html',
  styleUrls: ['./modules.component.scss']
})
export class ModulesComponent {
  displayedColumns: string[] = ['id', 'name', 'description', 'active', 'actions'];
  dataSource = [...MOCK_MODULES];

  private dialog = inject(MatDialog);

  onCreate(): void {
    console.log('Crear nuevo módulo');
  }

  onEdit(moduleData: ModuleData): void {
    console.log('Editar módulo:', moduleData);
  }

  onDelete(moduleData: ModuleData): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '350px',
      data: { title: 'Eliminar Módulo', message: `¿Estás seguro de eliminar el módulo ${moduleData.name}?` }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        console.log('Módulo eliminado:', moduleData);
        this.dataSource = this.dataSource.filter(m => m.id !== moduleData.id);
      }
    });
  }
}
