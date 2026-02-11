import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SearchModalComponent } from './components/search-modal/search-modal.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SearchModalComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('buscadormodal');
  isModalOpen = signal(false);
  showEmbedded = signal(true);
  showPage = signal(true);

  openModal() {
    this.isModalOpen.set(true);
  }

  handleSearch(query: string) {
    console.log('Buscando:', query);
    // Aquí puedes conectar con tu API o lógica de búsqueda
  }
}
