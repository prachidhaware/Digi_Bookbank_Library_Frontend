
import { Component, inject, signal } from '@angular/core';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { Router } from '@angular/router';
import { finalize } from 'rxjs';

import { AuthService } from '../../../core/services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {

  // Services
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  // Current Year
  currentYear = new Date().getFullYear();

  // UI States
  loading = signal(false);
  errorMsg = signal('');
  hidePassword = signal(true);

  // Login Form
  form = this.fb.nonNullable.group({

    email: ['', [
      Validators.required,
      Validators.email
    ]],

    password: ['', [
      Validators.required,
      Validators.minLength(6)
    ]]

  });

  // Form Controls
  get email() {
    return this.form.controls.email;
  }

  get password() {
    return this.form.controls.password;
  }

  // Toggle Password Visibility
  togglePassword(): void {
    this.hidePassword.update(value => !value);
  }

  // Login Submit
  onSubmit(): void {

    // Validate Form
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    // Start Loading
    this.loading.set(true);
    this.errorMsg.set('');

    // Call Login API
    this.auth.login(this.form.getRawValue())
      .pipe(
        finalize(() => this.loading.set(false))
      )
      .subscribe({

        // Successful Login
        next: () => {

          // Redirect to Librarian Dashboard
          this.router.navigate(['/librarian-dashboard']);

        },

        // Login Error
        error: (err) => {

          if (err.status === 401 || err.status === 403) {

            this.errorMsg.set(
              'Invalid email or password. Please try again.'
            );

          } else {

            this.errorMsg.set(
              'Unable to connect to server. Please try again later.'
            );

          }

        }

      });

  }

}
