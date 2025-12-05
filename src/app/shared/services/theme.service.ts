import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly storageKey = 'isDarkMode';
  readonly isDarkMode = signal<boolean>(false);

  constructor() {
    // Инициализация при старте приложения
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(this.storageKey);

      let initialDark = false;

      // По умолчанию светлая тема, тёмная только если явно сохранена
      if (saved === 'true') {
        initialDark = true;
      } else {
        // Если пользователь ещё не выбирал, используем светлую тему по умолчанию
        initialDark = false;
      }

      this.applyTheme(initialDark);
    }
  }

  toggleTheme(): void {
    this.applyTheme(!this.isDarkMode());
  }

  setDarkMode(value: boolean): void {
    this.applyTheme(value);
  }

  private applyTheme(value: boolean): void {
    this.isDarkMode.set(value);
    
    if (typeof document !== 'undefined') {
      const htmlElement = document.documentElement;

      if (value) {
        htmlElement.classList.add('app-dark');
      } else {
        htmlElement.classList.remove('app-dark');
      }
    }
    // проверяем, что window не undefined, ведь window только в браузере
    if (typeof window !== 'undefined') {
      localStorage.setItem(this.storageKey, value ? 'true' : 'false');
    }
  }
}
