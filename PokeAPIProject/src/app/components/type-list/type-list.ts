import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { PokemonService } from '../../services/pokemon.service';
import { PokemonType } from '../../models/pokemon-type.model';

@Component({
  selector: 'app-type-list',
  imports: [CommonModule, RouterModule],
  templateUrl: './type-list.html',
  styleUrl: './type-list.css',
  changeDetection: ChangeDetectionStrategy.Default
})
export class TypeList implements OnInit {
  types: PokemonType[] = [];
  loading = true;
  error: string | null = null;

  constructor(
    private pokemonService: PokemonService,
    private router: Router,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadTypes();
  }

  loadTypes(): void {
    this.pokemonService.getPokemonTypes().subscribe({
      next: (response) => {
        this.types = response.results;
        this.loading = false;
        this.cd.markForCheck();
      },
      error: (err) => {
        console.error('Errore nel caricamento dei tipi:', err);
        this.error = 'Errore nel caricamento dei tipi di Pokémon';
        this.loading = false;
        this.cd.markForCheck();
      }
    });
  }

  selectType(typeName: string): void {
    this.router.navigate(['/pokemon-list', typeName]);
  }
}
