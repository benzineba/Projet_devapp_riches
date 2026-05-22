import { FilmsService } from './../../services/films.service';
import { Component } from '@angular/core';
import { Film } from '../../shared/models/film';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-lister-films',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lister-films.component.html',
  styleUrl: './lister-films.component.css',
})
export class ListerFilmsComponent {
  tabFilms: Film[] = [];

  constructor(private filmsService: FilmsService) {}

  ngOnInit(): void {
    this.tabFilms = this.filmsService.getFilms();
  }

  supprimer(id: string) {
    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: 'Ce film sera supprimé définitivement !',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler',
    }).then((result) => {
      if (result.isConfirmed) {

        this.filmsService.delete(id);

        this.tabFilms = this.filmsService.getFilms();

        Swal.fire({
          title: 'Supprimé !',
          text: 'Le film a été supprimé avec succès.',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false,
        });
      }
    });
  }
}
