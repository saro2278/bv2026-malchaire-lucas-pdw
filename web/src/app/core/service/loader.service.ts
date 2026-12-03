import { computed, Injectable, signal } from '@angular/core';
import { LoaderStatus } from '../data/enum/loader-status.enum';

@Injectable({
  providedIn: 'root',
})
export class LoaderService {
  private readonly statusState = signal(LoaderStatus.Idle);

  readonly status = this.statusState.asReadonly();

  readonly isLoading = computed(() => {
    const status = this.statusState();

    return status !== LoaderStatus.Idle &&
      status !== LoaderStatus.Ready;
  });

  readonly message = computed(() => {
    switch (this.statusState()) {
      case LoaderStatus.Initializing:
        return 'Initialisation de l’application…';

      case LoaderStatus.CheckingSession:
        return 'Vérification de votre session…';

      case LoaderStatus.PreparingWorkspace:
        return 'Préparation de votre espace…';

      default:
        return '';
    }
  });

  start(status: LoaderStatus = LoaderStatus.Initializing): void {
    this.statusState.set(status);
  }

  setStatus(status: LoaderStatus): void {
    this.statusState.set(status);
  }

  stop(): void {
    this.statusState.set(LoaderStatus.Ready);
  }
}