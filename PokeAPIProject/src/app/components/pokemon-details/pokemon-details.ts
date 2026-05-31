import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PokemonService } from '../../services/pokemon.service';
import { PokemonDetails } from '../../models/pokemon-type.model';

@Component({
  selector: 'app-pokemon-details',
  imports: [CommonModule, RouterModule],
  templateUrl: './pokemon-details.html',
  styleUrl: './pokemon-details.css',
})
export class PokemonDetailsComponent implements OnInit {
  pokemonName: string = '';
  pokemon: PokemonDetails | null = null;
  loading = true;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private pokemonService: PokemonService
    ,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    console.log('PokemonDetailsComponent ngOnInit');
    this.route.params.subscribe((params) => {
      this.pokemonName = params['pokemonName'];
      console.log('Param pokemonName=', this.pokemonName);
      this.loadPokemonDetails();
    });
  }

  loadPokemonDetails(): void {
    this.loading = true;
    this.error = null;
    
    this.pokemonService.getPokemonDetails(this.pokemonName).subscribe({
      next: (response: PokemonDetails) => {
        console.log('Pokemon details response for', this.pokemonName, response);
        this.pokemon = response;
        this.loading = false;
        this.cd.markForCheck();
      },
      error: (err) => {
        console.error('Errore nel caricamento dei dettagli:', err);
        this.error = `Errore nel caricamento dei dettagli del Pokémon ${this.pokemonName}`;
        this.loading = false;
        this.cd.markForCheck();
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/']);
  }
}
