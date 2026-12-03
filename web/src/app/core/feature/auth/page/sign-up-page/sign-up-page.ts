import { Component, ElementRef, inject, signal } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';

import { Alert } from '../../../../component/alert/alert';
import { Button } from '../../../../component/button/button';
import { FormField } from '../../../../component/form-field/form-field';
import {
  AUTH_EMAIL_MAX_LENGTH,
  REGISTER_PASSWORD_MIN_LENGTH,
  REGISTER_PASSWORD_MAX_LENGTH,
} from '../../data/constant/auth-validation.constant';

@Component({
  selector: 'app-sign-up-page',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    Alert,
    Button,
    FormField,
  ],
  templateUrl: './sign-up-page.html',
  styleUrl: './sign-up-page.scss',
})
export class SignUpPage {
  private readonly formBuilder = inject(FormBuilder);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly loading = signal(false);
  protected readonly formMessage = signal<string | null>(null);

  protected readonly form = this.formBuilder.nonNullable.group({
    email: [
      '',
      [
        Validators.required,
        Validators.email,
        Validators.maxLength(AUTH_EMAIL_MAX_LENGTH),
      ],
    ],
    password: [
      '',
      [
        Validators.required,
        Validators.minLength(REGISTER_PASSWORD_MIN_LENGTH),
        Validators.maxLength(REGISTER_PASSWORD_MAX_LENGTH),
      ],
    ],
  });

  submit(): void {
    if (this.loading()) {
      return;
    }

    this.formMessage.set(null);
    this.form.markAllAsTouched();

    if (this.form.invalid) {
      this.focusFirstInvalidField();
      return;
    }

    this.formMessage.set(
      'Les champs sont valides. Aucun compte n’a encore été créé sur le serveur.',
    );
  }

  emailError(): string | null {
    const control = this.form.controls.email;

    if (!control.touched) {
      return null;
    }

    if (control.hasError('required')) {
      return 'L’adresse e-mail est requise.';
    }

    if (control.hasError('email')) {
      return 'Saisissez une adresse e-mail valide.';
    }

    if (control.hasError('maxlength')) {
      return 'Cette adresse e-mail est trop longue.';
    }

    return null;
  }

  passwordError(): string | null {
    const control = this.form.controls.password;

    if (!control.touched) {
      return null;
    }

    if (control.hasError('required')) {
      return 'Le mot de passe est requis.';
    }

    if (control.hasError('minlength')) {
      return 'Utilisez au moins 15 caractères.';
    }

    if (control.hasError('maxlength')) {
      return 'Utilisez au maximum 128 caractères.';
    }

    return null;
  }

  private focusFirstInvalidField(): void {
    const fieldId = this.form.controls.email.invalid
      ? 'register-email'
      : 'register-password';

    this.host.nativeElement
      .querySelector<HTMLInputElement>('#' + fieldId)
      ?.focus();
  }
}