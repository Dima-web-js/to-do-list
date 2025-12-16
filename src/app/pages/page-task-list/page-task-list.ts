import { Component, ChangeDetectionStrategy, signal, inject, viewChild, computed } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs/operators';
import { Table } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
import { CheckboxModule } from 'primeng/checkbox';
import { TooltipModule } from 'primeng/tooltip';
import { TaskService, Task } from '../../shared/services/task.service';
import { TaskFormData } from '../../shared/components/modal-add-task/modal-add-task';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { ThemeService } from '../../shared/services/theme.service';
import { ModalCard } from '../../shared/components/modal-card/modal-card';
import { ModalAddTask } from '../../shared/components/modal-add-task/modal-add-task';


@Component({
  selector: 'app-page-task-list',
  imports: [
    TableModule, 
    CommonModule, 
    InputTextModule, 
    TagModule,
    SelectModule, 
    ButtonModule, 
    IconFieldModule, 
    InputIconModule,
    FormsModule,
    CheckboxModule,
    TooltipModule,
    ModalAddTask,
    RouterLink,
    ToggleSwitchModule,
    ModalCard
    
  ],
  templateUrl: './page-task-list.html',
  styleUrl: './page-task-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PageTaskList {
  
  showAddModal = signal(false);
  showDetailsModal = signal(false);
  

  isDarkMode = computed(() => this.themeService.isDarkMode());

  private readonly themeService = inject(ThemeService);
  private taskService = inject(TaskService);
  private route = inject(ActivatedRoute);

  modal = viewChild<ModalAddTask>('addTaskModal');
  taskDetailModal = viewChild<ModalCard>('taskDetailModal');
  
  selectedTask = signal<Task | null>(null);

  // Читаем query параметр category из URL
  currentCategory = toSignal(
    this.route.queryParamMap.pipe(
      map(params => params.get('category') || null)
    ),
    { initialValue: null }
  );

  // Фильтрованные задачи на основе категории из URL
  tasks = computed(() => {
    const category = this.currentCategory();
    const allTasks = this.taskService.allTasks();
    
    if (!category) {
      return allTasks;
    }
    
    return allTasks.filter(task => task.category === category);
  });

  completedCount = this.taskService.completedCount;
  totalCount = this.taskService.totalCount;

  categories = [
    { label: 'Все', value: null },
    { label: 'Учёба', value: 'Учёба' },
    { label: 'Дом', value: 'Дом' },
    { label: 'Работа', value: 'Работа' }
  ];

  loading = signal(false);
  searchValue = signal<string>('');


  onToggleTheme(value: boolean): void {
    this.themeService.setDarkMode(value);
  }

  clear(table: Table) {
    table.clear();
    this.searchValue.set('');
  }

  onTaskCheckedChange(task: Task): void {
    this.taskService.toggleTaskComplete(task.id);
  }

  onTaskCheckedChangeById(taskId: number): void {
    this.taskService.toggleTaskComplete(taskId);
    // Обновляем selectedTask, чтобы отразить изменения в модалке
    const currentTask = this.selectedTask();
    if (currentTask && currentTask.id === taskId) {
      // Получаем актуальную задачу из сервиса после обновления
      const updatedTask = this.taskService.allTasks().find(t => t.id === taskId);
      if (updatedTask) {
        this.selectedTask.set({ ...updatedTask });
      }
    }
  }

  onDeleteTask(taskId: number): void {
    this.taskService.deleteTask(taskId);
    // Очищаем selectedTask после удаления
    if (this.selectedTask()?.id === taskId) {
      this.selectedTask.set(null);
    }
  }

  onAddTask(taskData: TaskFormData): void {
    this.taskService.addTask({
      name: taskData.name,
      category: taskData.category,
      priority: taskData.priority,
      checked: false
    });
  }

  // openAddTaskModal(): void {
  //   this.modal()?.showDialog();
  // }
  openAddTaskModal(): void {
    this.showAddModal.set(true);
    queueMicrotask(() => this.modal()?.showDialog());
  }


  getPriorityOfTask(priority: string): 'success' | 'warn' | 'danger' {
    switch (priority) {
      case 'Низкий':
        return 'success';
      case 'Средний':
        return 'warn';
      case 'Высокий':
        return 'danger';
      default:
        return 'success';
    }
  }

  getCategoryOfTask(category: string): 'info' | 'secondary' | 'contrast' {
    switch (category) {
      case 'Учёба':
        return 'info';
      case 'Дом':
        return 'secondary';
      case 'Работа':
        return 'contrast';
      default:
        return 'info';
    }
  }



  // передаю именно таск, потому что это чуть производительнее, чем искать задачу по id в массиве
  // task уже доступен в контексте шаблона — проще передать его напрямую (нужен он для работы PrimeNG,
  // где каждая строка таблицы принимает объект task).

  // onTaskRowClick(task: Task): void {
  //   this.selectedTask.set(task);
  //   this.taskDetailModal()?.showDialog();
  // }
  onTaskRowClick(task: Task): void {
    this.selectedTask.set(task);
    this.showDetailsModal.set(true);
    queueMicrotask(() => this.taskDetailModal()?.showDialog());
  }
}