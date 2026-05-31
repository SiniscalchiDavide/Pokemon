import { Routes } from '@angular/router';
import { TypeList } from './components/type-list/type-list';
import { PokemonList } from './components/pokemon-list/pokemon-list';
import { PokemonDetailsComponent } from './components/pokemon-details/pokemon-details';

export const routes: Routes = [
  { path: '', component: TypeList },
  { path: 'pokemon-list/:typeName', component: PokemonList },
  { path: 'pokemon-details/:pokemonName', component: PokemonDetailsComponent },
  { path: '**', redirectTo: '' }
];
