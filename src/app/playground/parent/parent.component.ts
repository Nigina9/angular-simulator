import { Component, effect, inject, signal, computed } from '@angular/core';
import { ChildComponent } from '../child/child.component';
import { LocalStorageService } from '../../core/services/local-storage.service';

@Component({
  selector: 'app-parent',
  imports: [ChildComponent],
  templateUrl: './parent.component.html',
  styleUrl: './parent.component.scss',
})
export class ParentComponent {

  localStorage = inject(LocalStorageService);

  user = {
    name: 'Alex',
    age: 20
  }

  changeUserName(): void {
    this.user = {
      ...this.user,
      name: 'Eugene'
    }
  }

  users = signal<string[]>([]);
  isEmpty = computed(() => this.users().length === 0);


}
