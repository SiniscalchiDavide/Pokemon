import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  TypeResponse,
  TypeDetails,
  PokemonDetails
} from '../models/pokemon-type.model';

@Injectable({
  providedIn: 'root'
})
export class PokemonService {
  private apiUrl = 'https://pokeapi.co/api/v2';

  constructor(private http: HttpClient) {}

  getPokemonTypes(): Observable<TypeResponse> {
    return this.http.get<TypeResponse>(`${this.apiUrl}/type?limit=20`);
  }

  getTypeDetails(typeName: string): Observable<TypeDetails> {
    return this.http.get<TypeDetails>(`${this.apiUrl}/type/${typeName}`);
  }

  getPokemonDetails(pokemonName: string): Observable<PokemonDetails> {
    return this.http.get<PokemonDetails>(`${this.apiUrl}/pokemon/${pokemonName}`);
  }
}
