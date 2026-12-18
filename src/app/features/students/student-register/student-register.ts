
import { Component, inject, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import {
  StudentRegistrationService,
  VerifiedStudent
} from '../../../core/services/student-registration.service';

type RegistrationStep = 'mobile' | 'otp' | 'details' | 'success';

@Component({
  selector: 'app-student-register',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './student-register.html',
  styleUrl: './student-register.css'
})
export class StudentRegisterComponent implements OnDestroy {

  private fb = inject(FormBuilder);

  private registrationService =
    inject(StudentRegistrationService);

  currentStep: RegistrationStep = 'mobile';

  loading = false;

  errorMessage = '';
  successMessage = '';

  mobileNumber = '';

  registrationToken: string | null = null;

  student: VerifiedStudent | null = null;

  selectedPhoto: File | null = null;
  photoPreview: string | null = null;

  // Mobile number form
  mobileForm = this.fb.group({
    mobileNumber: [
      '',
      [
        Validators.required,
        Validators.pattern(/^[6-9]\d{9}$/)
      ]
    ]
  });

  // OTP form
  otpForm = this.fb.group({
    otp: [
      '',
      [
        Validators.required,
        Validators.pattern(/^\d{6}$/)
      ]
    ]
  });

  get mobileControl() {
    return this.mobileForm.controls.mobileNumber;
  }

  get otpControl() {
    return this.otpForm.controls.otp;
  }

  // STEP 1: Send OTP
  sendOtp(): void {

    this.errorMessage = '';
    this.successMessage = '';

    if (this.mobileForm.invalid) {
      this.mobileForm.markAllAsTouched();

      this.errorMessage =
        'Please enter a valid 10-digit mobile number.';

      return;
    }

    const mobile =
      this.mobileControl.value?.trim() ?? '';

    this.loading = true;

    this.registrationService.sendOtp(mobile).subscribe({

      next: (response) => {

        this.loading = false;

        this.mobileNumber = mobile;

        this.currentStep = 'otp';

        this.successMessage =
          response.message || 'OTP sent successfully.';
      },

      error: (error) => {

        this.loading = false;

        this.errorMessage = error.status === 404
          ? 'Your details are not available. Please visit the librarian.'
          : error.error?.message ||
            'Unable to send OTP. Please try again later.';
      }

    });
  }

  // STEP 2: Verify OTP
  verifyOtp(): void {

    this.errorMessage = '';
    this.successMessage = '';

    if (this.otpForm.invalid) {
      this.otpForm.markAllAsTouched();

      this.errorMessage =
        'Please enter a valid 6-digit OTP.';

      return;
    }

    const otp = this.otpControl.value ?? '';

    this.loading = true;

    this.registrationService.verifyOtp(
      this.mobileNumber,
      otp
    ).subscribe({

      next: (response) => {

        this.registrationToken =
          response.registrationToken;

        if (!this.registrationToken) {

          this.loading = false;

          this.errorMessage =
            'OTP verification did not return a registration token.';

          return;
        }

        this.loadVerifiedStudent();
      },

      error: (error) => {

        this.loading = false;

        this.errorMessage =
          error.error?.message ||
          'Invalid or expired OTP. Please try again.';
      }

    });
  }

  // STEP 3: Fetch verified student details
  private loadVerifiedStudent(): void {

    if (!this.registrationToken) {
      this.loading = false;
      return;
    }

    this.registrationService.getVerifiedStudent(
      this.registrationToken
    ).subscribe({

      next: (student) => {

        this.loading = false;

        this.student = student;

        this.currentStep = 'details';

        this.successMessage =
          'Mobile number verified successfully.';
      },

      error: (error) => {

        this.loading = false;

        this.registrationToken = null;

        this.errorMessage =
          error.error?.message ||
          'Unable to fetch student details. Please verify again.';

        this.currentStep = 'mobile';
      }

    });
  }

  // Resend OTP
  resendOtp(): void {

    this.errorMessage = '';
    this.successMessage = '';

    this.otpForm.reset();

    this.currentStep = 'mobile';

    this.mobileForm.patchValue({
      mobileNumber: this.mobileNumber
    });

    this.sendOtp();
  }

  // Change mobile number
  changeMobileNumber(): void {

    this.registrationToken = null;

    this.student = null;

    this.otpForm.reset();

    this.currentStep = 'mobile';

    this.errorMessage = '';
    this.successMessage = '';
  }

  // STEP 4: Select student photo
  onPhotoSelected(event: Event): void {

    const input =
      event.target as HTMLInputElement;

    const file = input.files?.[0];

    this.errorMessage = '';

    if (!file) {
      return;
    }

    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'image/webp'
    ];

    if (!allowedTypes.includes(file.type)) {

      this.errorMessage =
        'Please select a JPG, PNG or WEBP image.';

      input.value = '';

      return;
    }

    if (file.size > 5 * 1024 * 1024) {

      this.errorMessage =
        'Photo size must not exceed 5 MB.';

      input.value = '';

      return;
    }

    this.removePhoto();

    this.selectedPhoto = file;

    this.photoPreview =
      URL.createObjectURL(file);
  }

  // Remove selected photo
  removePhoto(): void {

    if (this.photoPreview) {
      URL.revokeObjectURL(this.photoPreview);
    }

    this.selectedPhoto = null;

    this.photoPreview = null;
  }

  // STEP 5: Complete registration
  submitRegistration(): void {

    this.errorMessage = '';
    this.successMessage = '';

    if (!this.registrationToken || !this.student) {

      this.errorMessage =
        'Please complete mobile verification first.';

      return;
    }

    if (!this.selectedPhoto) {

      this.errorMessage =
        'Please upload your student photo.';

      return;
    }

    this.loading = true;

    this.registrationService.registerStudent(
      this.registrationToken,
      this.selectedPhoto
    ).subscribe({

      next: (response) => {

        this.loading = false;

        this.successMessage =
          response.message ||
          'Registration completed successfully!';

        this.currentStep = 'success';

        this.registrationToken = null;

        this.student = null;

        this.removePhoto();
      },

      error: (error) => {

        this.loading = false;

        this.errorMessage =
          error.error?.message ||
          'Registration failed. Please try again.';
      }

    });
  }

  // Cleanup
  ngOnDestroy(): void {

    this.removePhoto();

    this.registrationToken = null;
  }

}
