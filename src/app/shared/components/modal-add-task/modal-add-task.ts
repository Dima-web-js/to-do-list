import { Component, ChangeDetectionStrategy, signal, output } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { Dialog } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { inject } from '@angular/core';

export interface TaskFormData {
  name: string;
  category: 'Учёба' | 'Дом' | 'Работа';
  priority: 'Низкий' | 'Средний' | 'Высокий';
}

@Component({
  selector: 'app-modal-add-task',
  imports: [Dialog, ButtonModule, InputTextModule, SelectModule, ReactiveFormsModule],
  templateUrl: './modal-add-task.html',
  styleUrl: './modal-add-task.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ModalAddTask {
  private fb = inject(FormBuilder);

  visible = signal(false);
  taskForm: FormGroup;

  taskAdded = output<TaskFormData>();

  categories = [
    { label: 'Учёба', value: 'Учёба' },
    { label: 'Дом', value: 'Дом' },
    { label: 'Работа', value: 'Работа' }
  ];

  priorities = [
    { label: 'Низкий', value: 'Низкий' },
    { label: 'Средний', value: 'Средний' },
    { label: 'Высокий', value: 'Высокий' }
  ];

  constructor() {
    this.taskForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      category: ['Работа', Validators.required],
      priority: ['Средний', Validators.required]
    });
  }

  showDialog() {
    this.visible.set(true);
  }

  hideDialog() {
    this.visible.set(false);
    this.resetForm();
  }


  onVisibleChange(visible: boolean): void {
    if (!visible) {
      // Сбрасываем форму при закрытии модального окна (любым способом)
      this.resetForm();
    }
  }

  private resetForm(): void {
    this.taskForm.reset({
      name: '',
      category: 'Работа',
      priority: 'Средний'
    });
    // Сбрасываем состояние touched/dirty для всех полей, чтобы убрать ошибки валидации
    this.taskForm.markAsUntouched();
    this.taskForm.markAsPristine();
  }

  onSubmit() {
    if (this.taskForm.valid) {
      this.taskAdded.emit(this.taskForm.value as TaskFormData);
      this.hideDialog();
    } else {
      // Помечаем все поля как touched, чтобы показать ошибки валидации
      this.taskForm.markAllAsTouched();
    }
  }
}
