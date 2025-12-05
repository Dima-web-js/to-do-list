import { Component, ChangeDetectionStrategy, signal, input, output } from '@angular/core';
import { Dialog } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { Task } from '../../services/task.service';

@Component({
  selector: 'app-modal-card',
  imports: [Dialog, ButtonModule],
  templateUrl: './modal-card.html',
  styleUrl: './modal-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'ngSkipHydration': 'true'
  }
})
export class ModalCard {
  header = input<string>('Информация о задаче');
  task = input<Task | null>(null);

  taskDeleted = output<number>();
  taskStatusChanged = output<number>();

  visible = signal(false);

  showDialog() {
    this.visible.set(true);
  }

  hideDialog() {
    this.visible.set(false);
  }

  onVisibleChange(visible: boolean): void {
    if (!visible) {
      this.hideDialog();
    }
  }

  onDelete(): void {
    const task = this.task();
    if (task) {
      this.taskDeleted.emit(task.id);
      this.hideDialog();
    }
  }

  onChangeStatus(): void {
    const task = this.task();
    if (task) {
      this.taskStatusChanged.emit(task.id);
    }
  }
}
