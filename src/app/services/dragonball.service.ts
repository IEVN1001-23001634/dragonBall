import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Character, CharactersResponse } from '../models/character.model';

@Injectable({
  providedIn: 'root',
})
export class DragonballService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'https://dragonball-api.com/api/characters';

  
  getCharacters(page: number = 1, limit: number = 58): Observable<CharactersResponse> {
    return this.http.get<CharactersResponse>(`${this.apiUrl}?page=${page}&limit=${limit}`);
  }

  
  getCharacterById(id: number): Observable<Character> {
    return this.http.get<Character>(`${this.apiUrl}/${id}`);
  }
}