import { Component, ChangeDetectionStrategy, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-modal',
  imports: [CommonModule, FormsModule],
  templateUrl: './search-modal.component.html',
  styleUrl: './search-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchModalComponent {
  placeholder = input('Buscador CGR');
  isOpen = input(false);

  onClose = output<void>();
  onSearch = output<string>();

  searchValue = '';
  selectedCategory = signal('todos');
  filtersExpanded = signal(false);

  categories = [
    { id: 'todos', icon: '<span class="material-symbols-outlined">search</span>', label: 'Todos' },
    { id: 'web', icon: '🌐', label: 'Web' },
    { id: 'auditorias', icon: '📋', label: 'Auditorias' },
    { id: 'dictamenes', icon: '✏️', label: 'Dictamenes' },
    { id: 'contable', icon: '🏛️', label: 'Contable' },
    { id: 'crc_cra', icon: '📁', label: 'CRC / CRA' },
    { id: 'instructivos', icon: '📄', label: 'Instructivos' },
    { id: 'cuentas', icon: '🧾', label: 'Cuentas' },
    { id: 'legislacion', icon: '⚖️', label: 'Legislacion' },
  ];

  selectCategory(id: string) {
    this.selectedCategory.set(id);
  }

  toggleFilters() {
    this.filtersExpanded.update((val) => !val);
  }

  search() {
    if (!this.searchValue.trim()) return;
    this.onSearch.emit(this.searchValue);
  }

  close() {
    this.searchValue = '';
    this.selectedCategory.set('todos');
    this.filtersExpanded.set(false);
    this.onClose.emit();
  }

  handleOverlayClick() {
    this.close();
  }
}
