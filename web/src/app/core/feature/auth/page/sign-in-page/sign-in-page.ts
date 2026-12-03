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
  LOGIN_PASSWORD_MAX_LENGTH,
} from '../../data/constant/auth-validation.constant';

@Component({
  selector: 'app-sign-in-page',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    Alert,
    Button,
    FormField,
  ],
  templateUrl: './sign-in-page.html',
  styleUrl: './sign-in-page.scss',
})
export class SignInPage {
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
        Validators.maxLength(LOGIN_PASSWORD_MAX_LENGTH),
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
      'Les champs sont valides. Aucune connexion au serveur n’a encore été effectuée.',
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

    if (control.hasError('maxlength')) {
      return 'Ce mot de passe est trop long.';
    }

    return null;
  }

  private focusFirstInvalidField(): void {
    const fieldId = this.form.controls.email.invalid
      ? 'login-email'
      : 'login-password';

    this.host.nativeElement
      .querySelector<HTMLInputElement>('#' + fieldId)
      ?.focus();
  }
}