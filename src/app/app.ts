// app.ts
import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs/operators';
import { TitleCasePipe } from '@angular/common';

interface Pokemon {
  id: number;
  name: string;
  image: string;
  types: string[];
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TitleCasePipe],
  template: `
    <div class="container">
      <h1>Pokédex - 4 Pokémon</h1>

      @if (pokemons().length > 0) {
        <div class="pokemon-grid">
          @for (pokemon of pokemons(); track pokemon.id) {
            <div class="pokemon-card">
              <img
                [src]="pokemon.image"
                [alt]="pokemon.name"
                class="pokemon-image"
              />
              <div class="pokemon-info">
                <h3>#{{ pokemon.id }} {{ pokemon.name | titlecase }}</h3>
                <div class="types">
                  @for (type of pokemon.types; track type) {
                    <span [class]="'type-badge type-' + type">
                      {{ type }}
                    </span>
                  }
                </div>
              </div>
            </div>
          }
        </div>
      } @else {
        <div class="loading">Cargando Pokémon...</div>
      }
    </div>
  `,
  styles: `
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
      font-family: 'Arial', sans-serif;
    }

    h1 {
      text-align: center;
      color: #2c3e50;
      margin-bottom: 30px;
    }

    .pokemon-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
      justify-items: center;
    }

    .pokemon-card {
      background: white;
      border-radius: 12px;
      box-shadow: 0 4px 8px rgba(0,0,0,0.1);
      padding: 15px;
      text-align: center;
      transition: all 0.3s ease;
      border: 2px solid #e0e0e0;

      &:hover {
        transform: translateY(-5px);
        box-shadow: 0 8px 16px rgba(0,0,0,0.2);
        border-color: #ffcb05;
      }
    }

    .pokemon-image {
      width: 120px;
      height: 120px;
      object-fit: contain;
      background: #f8f8f8;
      border-radius: 50%;
      padding: 10px;
    }

    .pokemon-info h3 {
      color: #2c3e50;
      margin: 10px 0;
    }

    .types {
      display: flex;
      gap: 5px;
      justify-content: center;
      flex-wrap: wrap;
    }

    .type-badge {
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: bold;
      color: white;
      text-transform: uppercase;
    }

    .type-fire { background: #ee8130; }
    .type-water { background: #6390f0; }
    .type-grass { background: #7ac74c; }
    .type-electric { background: #f7d02c; color: #2c3e50; }
    .type-psychic { background: #f95587; }
    .type-ice { background: #96d9d6; color: #2c3e50; }
    .type-dragon { background: #6f35fc; }
    .type-dark { background: #705746; }
    .type-fairy { background: #d685ad; }
    .type-normal { background: #a8a77a; }
    .type-fighting { background: #c22e28; }
    .type-flying { background: #a98ff3; }
    .type-poison { background: #a33ea1; }
    .type-ground { background: #e2bf65; color: #2c3e50; }
    .type-rock { background: #b6a136; }
    .type-bug { background: #a6b91a; }
    .type-ghost { background: #735797; }
    .type-steel { background: #b7b7ce; color: #2c3e50; }

    .loading {
      text-align: center;
      font-size: 18px;
      color: #666;
      margin-top: 50px;
    }
  `
})
export class App {
  private http = inject(HttpClient);

  // Array de IDs de Pokémon específicos (puedes cambiarlos)
  private pokemonIds = [1, 4, 7, 25]; // Bulbasaur, Charmander, Squirtle, Pikachu

  pokemons = toSignal(
    this.http.get<any>(`https://pokeapi.co/api/v2/pokemon?limit=4`).pipe(
      map(response => response.results),
      map((pokemonList: any[]) =>
        pokemonList.map((pokemon, index) => ({
          id: index + 1,
          name: pokemon.name,
          image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${index + 1}.png`,
          types: ['grass', 'fire', 'water', 'electric'] // Placeholder - en una implementación real haríamos otra petición para obtener los tipos
        }))
      )
    ),
    { initialValue: [] }
  );
}
