import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { Character } from '../../models/character.model';
import { DragonballService } from '../../services/dragonball.service';

@Component({
  selector: 'app-character-catalog',
  imports: [],
  templateUrl: './character-catalog.html',
  styleUrl: './character-catalog.css',
})
export class CharacterCatalog implements OnInit {
  private readonly dragonballService = inject(DragonballService);

  // Estados reactivos (Signals)
  readonly characters = signal<Character[]>([]);
  readonly loading = signal<boolean>(true);
  readonly errorMessage = signal<string>('');
  readonly searchTerm = signal<string>('');
  readonly selectedRace = signal<string>('Todas');
  readonly showImages = signal<boolean>(true);
  readonly currentPage = signal<number>(1);
  readonly selectedCharacter = signal<Character | null>(null);

  readonly pageSize = 12;

  // Lista única de razas obtenida automáticamente de la API
  readonly races = computed(() => {
    const uniqueRaces = new Set(
      this.characters()
        .map((c) => c.race)
        .filter((race) => Boolean(race && race.trim()))
    );
    return ['Todas', ...Array.from(uniqueRaces).sort()];
  });

  // Personajes filtrados por nombre y raza
  readonly filteredCharacters = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const race = this.selectedRace();

    return this.characters().filter((char) => {
      const matchesName =
        !term ||
        char.name.toLowerCase().includes(term) ||
        char.affiliation.toLowerCase().includes(term);
      const matchesRace = race === 'Todas' || char.race === race;
      return matchesName && matchesRace;
    });
  });

  // Total de páginas según los resultados filtrados
  readonly totalPages = computed(() => {
    const total = Math.ceil(this.filteredCharacters().length / this.pageSize);
    return total > 0 ? total : 1;
  });

  // Subconjunto de personajes visibles en la página actual
  readonly paginatedCharacters = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize;
    return this.filteredCharacters().slice(start, start + this.pageSize);
  });

  ngOnInit(): void {
    this.loadCharacters();
  }

  loadCharacters(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.dragonballService.getCharacters(1, 58).subscribe({
      next: (response) => {
        this.characters.set(response.items);
        this.loading.set(false);
      },
      error: () => {
        this.errorMessage.set(
          'No se pudo cargar la información de la API de Dragon Ball. Verifica tu conexión e inténtalo de nuevo.'
        );
        this.loading.set(false);
      },
    });
  }

  onSearchChange(value: string): void {
    this.searchTerm.set(value);
    this.currentPage.set(1);
  }

  onRaceChange(value: string): void {
    this.selectedRace.set(value);
    this.currentPage.set(1);
  }

  toggleImages(): void {
    this.showImages.update((visible) => !visible);
  }

  clearFilters(): void {
    this.searchTerm.set('');
    this.selectedRace.set('Todas');
    this.currentPage.set(1);
  }

  previousPage(): void {
    if (this.currentPage() > 1) {
      this.currentPage.update((page) => page - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  nextPage(): void {
    if (this.currentPage() < this.totalPages()) {
      this.currentPage.update((page) => page + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  openDetail(character: Character): void {
    this.selectedCharacter.set(character);
  }

  closeDetail(): void {
    this.selectedCharacter.set(null);
  }
}