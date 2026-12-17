
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-student-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
templateUrl: './student-register.html',
styleUrl: './student-register.css'

})
export class StudentRegisterComponent {

  private fb = inject(FormBuilder);
  private http = inject(HttpClient);

  selectedPhoto: File | null = null;
  photoPreview: string | null = null;

  loading = false;
  successMessage = '';
  errorMessage = '';

  registrationForm = this.fb.group({
    studentName: ['', [
      Validators.required,
      Validators.minLength(3),
      Validators.maxLength(100)
    ]],

    mobileNumber: ['', [
      Validators.required,
      Validators.pattern(/^[6-9]\d{9}$/)
    ]],

    email: ['', [
      Validators.required,
      Validators.email
    ]],

    department: ['', Validators.required],

    studentClass: ['', Validators.required]
  });

  get f() {
    return this.registrationForm.controls;
  }

  onPhotoSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    this.errorMessage = '';

    if (!file) {
      return;
    }

    if (!file.type.startsWith('image/')) {
      this.errorMessage = 'Please select a valid image file.';
      input.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      this.errorMessage = 'Photo size must be less than 5 MB.';
      input.value = '';
      return;
    }

    this.selectedPhoto = file;

    if (this.photoPreview) {
      URL.revokeObjectURL(this.photoPreview);
    }

    this.photoPreview = URL.createObjectURL(file);
  }

  removePhoto(): void {
    if (this.photoPreview) {
      URL.revokeObjectURL(this.photoPreview);
    }

    this.selectedPhoto = null;
    this.photoPreview = null;
  }

  onSubmit(): void {
    this.successMessage = '';
    this.errorMessage = '';

    if (this.registrationForm.invalid) {
      this.registrationForm.markAllAsTouched();
      this.errorMessage = 'Please fill all required fields correctly.';
      return;
    }

    if (!this.selectedPhoto) {
      this.errorMessage = 'Please upload the student photo.';
      return;
    }

    const formData = new FormData();

    formData.append(
      'studentName',
      this.f.studentName.value ?? ''
    );

    formData.append(
      'mobileNumber',
      this.f.mobileNumber.value ?? ''
    );

    formData.append(
      'email',
      this.f.email.value ?? ''
    );

    formData.append(
      'department',
      this.f.department.value ?? ''
    );

    formData.append(
      'studentClass',
      this.f.studentClass.value ?? ''
    );

    formData.append('photo', this.selectedPhoto);

    this.loading = true;

    // Proposed backend endpoint.
    this.http.post(
      '/api/librarian/students/register',
      formData
    ).subscribe({
      next: () => {
        this.loading = false;
        this.successMessage = 'Student details saved successfully!';
        this.registrationForm.reset();
        this.removePhoto();
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage =
          error.error?.message ||
          'Unable to save student details. Please try again.';
      }
    });
  }

  resetForm(): void {
    this.registrationForm.reset();
    this.removePhoto();
    this.successMessage = '';
    this.errorMessage = '';
  }

  ngOnDestroy(): void {
    if (this.photoPreview) {
      URL.revokeObjectURL(this.photoPreview);
    }
  }
}

