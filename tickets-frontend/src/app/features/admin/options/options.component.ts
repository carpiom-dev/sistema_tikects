import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';

export interface OptionData {
  id: string;
  moduleId: string;
  name: string;
  path: string;
}

const MOCK_OPTIONS: OptionData[] = [
  { id: '1', moduleId: '1', name: 'Lista de Tickets', path: '/tickets' },
  { id: '2', moduleId: '2', name: 'Perfiles', path: '/admin/profiles' },
  { id: '3', moduleId: '2', name: 'Módulos', path: '/admin/modules' }
];

@Component({
  selector: 'app-options',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule, MatIconModule, MatDialogModule],
  templateUrl: './options.component.html',
  styleUrls: ['./options.component.scss']
})
export class OptionsComponent {
  displayedColumns: string[] = ['id', 'moduleId', 'name', 'path', 'actions'];
  dataSource = [...MOCK_OPTIONS];

  private dialog = inject(MatDialog);

  onCreate(): void {
    console.log('Crear nueva opción');
  }

  onEdit(option: OptionData): void {
    console.log('Editar opción:', option);
  }

  onDelete(option: OptionData): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '350px',
      data: { title: 'Eliminar Opción', message: `¿Estás seguro de eliminar la opción ${option.name}?` }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        console.log('Opción eliminada:', option);
        this.dataSource = this.dataSource.filter(o => o.id !== option.id);
      }
    });
  }
}
