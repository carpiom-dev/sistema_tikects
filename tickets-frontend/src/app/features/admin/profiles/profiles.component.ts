import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';

export interface ProfileData {
  id: string;
  name: string;
  description: string;
}

const MOCK_PROFILES: ProfileData[] = [
  { id: '1', name: 'ADMIN', description: 'Administrador del sistema' },
  { id: '2', name: 'SOPORTE', description: 'Personal de soporte técnico' },
  { id: '3', name: 'CLIENTE', description: 'Usuario final' }
];

@Component({
  selector: 'app-profiles',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule, MatIconModule, MatDialogModule],
  templateUrl: './profiles.component.html',
  styleUrls: ['./profiles.component.scss']
})
export class ProfilesComponent {
  displayedColumns: string[] = ['id', 'name', 'description', 'actions'];
  dataSource = [...MOCK_PROFILES];

  private dialog = inject(MatDialog);

  onCreate(): void {
    console.log('Crear nuevo perfil');
  }

  onEdit(profile: ProfileData): void {
    console.log('Editar perfil:', profile);
  }

  onDelete(profile: ProfileData): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '350px',
      data: { title: 'Eliminar Perfil', message: `¿Estás seguro de eliminar el perfil ${profile.name}?` }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        console.log('Perfil eliminado:', profile);
        this.dataSource = this.dataSource.filter(p => p.id !== profile.id);
      }
    });
  }
}
