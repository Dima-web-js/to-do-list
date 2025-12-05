import { Injectable, signal, computed } from '@angular/core';

export interface Task {
  id: number;
  name: string;
  category: 'Учёба' | 'Дом' | 'Работа';
  priority: 'Низкий' | 'Средний' | 'Высокий';
  checked: boolean;
  createdAt: Date;
}

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private tasks = signal<Task[]>([
    { 
      id: 1, 
      name: 'Подготовить презентацию', 
      category: 'Работа', 
      priority: 'Высокий',
      checked: false,
      createdAt: new Date('2024-12-01')
    },
    { 
      id: 2, 
      name: 'Сделать домашнее задание по математике', 
      category: 'Учёба', 
      priority: 'Средний',
      checked: false,
      createdAt: new Date('2024-12-02')
    },
    { 
      id: 3, 
      name: 'Купить продукты', 
      category: 'Дом', 
      priority: 'Средний',
      checked: true,
      createdAt: new Date('2024-12-01')
    },
    { 
      id: 4, 
      name: 'Прочитать главу из учебника', 
      category: 'Учёба', 
      priority: 'Низкий',
      checked: false,
      createdAt: new Date('2024-12-03')
    },
    { 
      id: 5, 
      name: 'Созвониться с клиентом', 
      category: 'Работа', 
      priority: 'Высокий',
      checked: false,
      createdAt: new Date('2024-12-04')
    },
    { 
      id: 6, 
      name: 'Убрать в квартире', 
      category: 'Дом', 
      priority: 'Низкий',
      checked: true,
      createdAt: new Date('2024-12-02')
    },
    { 
      id: 7, 
      name: 'Написать отчет', 
      category: 'Работа', 
      priority: 'Высокий',
      checked: false,
      createdAt: new Date('2024-12-03')
    },
    { 
      id: 8, 
      name: 'Подготовиться к экзамену', 
      category: 'Учёба', 
      priority: 'Высокий',
      checked: false,
      createdAt: new Date('2024-12-04')
    },
    { 
      id: 9, 
      name: 'Оплатить коммунальные услуги', 
      category: 'Дом', 
      priority: 'Средний',
      checked: false,
      createdAt: new Date('2024-12-01')
    },
    { 
      id: 10, 
      name: 'Посетить вебинар', 
      category: 'Учёба', 
      priority: 'Средний',
      checked: false,
      createdAt: new Date('2024-12-03')
    },
    { 
      id: 11, 
      name: 'Проверить почту', 
      category: 'Работа', 
      priority: 'Низкий',
      checked: true,
      createdAt: new Date('2024-12-02')
    },
    { 
      id: 12, 
      name: 'Починить кран', 
      category: 'Дом', 
      priority: 'Высокий',
      checked: false,
      createdAt: new Date('2024-12-04')
    }
  ]);

  // Публичный readonly сигнал для чтения задач
  readonly allTasks = this.tasks.asReadonly();

  // Computed для подсчета выполненных задач
  readonly completedCount = computed(() => 
    this.tasks().filter(task => task.checked).length
  );

  // Computed для подсчета всех задач
  readonly totalCount = computed(() => 
    this.tasks().length
  );

  addTask(task: Omit<Task, 'id' | 'createdAt'>): void {
    // Создаём новую полную задачу на основе переданных данных
    const newTask: Task = {
      ...task, // копируем все поля, которые передал пользователь
  
      // Генерируем новый ID:
      // 1) Берём список текущих id
      // 2) Находим максимальный id
      // 3) Если задач нет — используем 0
      // 4) Новый id = max + 1
      id: Math.max(...this.tasks().map(t => t.id), 0) + 1,
  
      // Устанавливаем дату создания задачи
      createdAt: new Date()
    };
  
    // Обновляем состояние:
    // добавляем новую задачу в конец массива, сохраняя иммутабельность
    this.tasks.update(tasks => [...tasks, newTask]);
  }
  

  deleteTask(id: number): void {
    this.tasks.update(tasks => 
      // Фильтруем массив, оставив только те задачи, у которых id не равен id удаляемой задачи
      tasks.filter(task => task.id !== id)
    );
  }

  toggleTaskComplete(id: number): void {

    this.tasks.update(tasks =>
      // Преобразуем массив, заменяя задачу с нужным id на новую задачу 
      // с противоположным значением checked
      tasks.map(task => 
        // Если id задачи совпадает с id изменяемой задачи, то возвращаем новую задачу 
        // с противоположным значением checked
        // Иначе возвращаем исходную задачу
        task.id === id ? { ...task, checked: !task.checked } : task
      )
    );
  }

  getTasksByCategory(category: string | null): Task[] {
    if (!category) {
      return this.tasks();
    }
    // Фильтруем массив, оставив только те задачи, у которых category совпадает с category из параметра
    return this.tasks().filter(task => task.category === category);
  }
}

