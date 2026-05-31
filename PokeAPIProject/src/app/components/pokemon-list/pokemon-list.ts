import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PokemonService } from '../../services/pokemon.service';
import { TypeDetails, PokemonSummary } from '../../models/pokemon-type.model';

@Component({
  selector: 'app-pokemon-list',
  imports: [CommonModule, RouterModule],
  templateUrl: './pokemon-list.html',
  styleUrl: './pokemon-list.css',
  changeDetection: ChangeDetectionStrategy.Default
})
export class PokemonList implements OnInit {
  typeName: string = '';
  pokemonList: PokemonSummary[] = [];
  loading = true;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private pokemonService: PokemonService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.typeName = params['typeName'];
      this.loadPokemonByType();
    });
  }

  loadPokemonByType(): void {
    this.loading = true;
    this.error = null;
    
    this.pokemonService.getTypeDetails(this.typeName).subscribe({
      next: (response: TypeDetails) => {
        this.pokemonList = response.pokemon.map((item) => ({
          name: item.pokemon.name,
          url: item.pokemon.url
        }));
        this.loading = false;
        this.cd.markForCheck();
      },
      error: (err) => {
        console.error('Errore nel caricamento dei Pokémon:', err);
        this.error = `Errore nel caricamento dei Pokémon di tipo ${this.typeName}`;
        this.loading = false;
        this.cd.markForCheck();
      }
    });
  }

  selectPokemon(pokemonName: string): void {
    this.router.navigate(['/pokemon-details', pokemonName]);
  }

  goBack(): void {
    this.router.navigate(['/']);
  }
}
