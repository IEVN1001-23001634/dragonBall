import { Component } from '@angular/core';
import { CharacterCatalog } from './components/character-catalog/character-catalog';

@Component({
  selector: 'app-root',
  imports: [CharacterCatalog],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
