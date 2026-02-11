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
  mode = input<'modal' | 'embedded' | 'page'>('modal');

  onClose = output<void>();
  onSearch = output<string>();

  searchValue = '';
  selectedCategory = signal('todos');
  filtersExpanded = signal(false);

  categories = [
    { id: 'todos', icon: '<i class="material-icons">search</i>', label: 'Todos' },
    { id: 'web', icon: '<i class="material-icons">language</i>', label: 'Web' },
    { id: 'auditorias', icon: '<i class="material-icons filled">fact_check</i>', label: 'Auditorias' },
    { id: 'dictamenes', icon: '<i class="material-icons">gavel</i>', label: 'Dictamenes' },
    { id: 'contable', icon: '<i class="material-icons">account_balance</i>', label: 'Contable' },
    { id: 'crc_cra', icon: '<i class="material-icons filled">folder_special</i>', label: 'CRC / CRA' },
    { id: 'instructivos', icon: '<i class="material-icons">description</i>', label: 'Instructivos' },
    { id: 'cuentas', icon: '<i class="material-icons">receipt_long</i>', label: 'Cuentas' },
    { id: 'legislacion', icon: '<i class="material-icons">policy</i>', label: 'Legislacion' },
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
    if (this.mode() === 'modal') {
      this.searchValue = '';
      this.selectedCategory.set('todos');
      this.filtersExpanded.set(false);
      this.onClose.emit();
    }
  }

  handleOverlayClick() {
    if (this.mode() === 'modal') {
      this.close();
    }
  }
}
