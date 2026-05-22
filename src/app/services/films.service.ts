import { Injectable } from '@angular/core';
import { Film } from '../shared/models/film';
import { FILMS } from '../shared/des-films';

@Injectable({
  providedIn: 'root',
})
export class FilmsService {
  films: Film[] = FILMS;
  constructor() {}
  getFilms(): Film[] {
    return this.films;
  }
  delete(id: string) {
    this.films = this.films.filter((film) => film.id !== id);
  }
  ajouterFilm(nom: string, desc: string) {
    let id: string;

    if (this.films.length == 0) {
      id = '1';
    } else {
      id = (
        Number(this.getFilms()[this.getFilms().length - 1].id) + 1
      ).toString();
    }

    let f = new Film();
    f.id = id;
    f.description = desc;
    f.nom = nom;

    this.films.push(f);
  }
}
