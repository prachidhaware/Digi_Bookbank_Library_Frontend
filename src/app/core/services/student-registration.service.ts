
import { Injectable, inject } from '@angular/core';
import {
  HttpClient,
  HttpHeaders
} from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

export interface OtpResponse {
  message: string;
}

export interface OtpVerificationResponse {
  registrationToken: string;
}

export interface VerifiedStudent {
  studentName: string;
  mobileNumber: string;
  email: string;
  department: string;
  studentClass: string;
}

export interface RegistrationResponse {
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class StudentRegistrationService {

  private http = inject(HttpClient);

  private readonly baseUrl = `${environment.apiUrl}/students`;

  sendOtp(mobileNumber: string): Observable<OtpResponse> {
    return this.http.post<OtpResponse>(
      `${this.baseUrl}/send-otp`,
      { mobileNumber }
    );
  }

  verifyOtp(
    mobileNumber: string,
    otp: string
  ): Observable<OtpVerificationResponse> {

    return this.http.post<OtpVerificationResponse>(
      `${this.baseUrl}/verify-otp`,
      { mobileNumber, otp }
    );
  }

  getVerifiedStudent(
    registrationToken: string
  ): Observable<VerifiedStudent> {

    const headers = new HttpHeaders({
      Authorization: `Bearer ${registrationToken}`
    });

    return this.http.get<VerifiedStudent>(
      `${this.baseUrl}/verified-details`,
      { headers }
    );
  }

  registerStudent(
    registrationToken: string,
    photo: File
  ): Observable<RegistrationResponse> {

    const formData = new FormData();
    formData.append('photo', photo);

    const headers = new HttpHeaders({
      Authorization: `Bearer ${registrationToken}`
    });

    return this.http.post<RegistrationResponse>(
      `${this.baseUrl}/register`,
      formData,
      { headers }
    );
  }
}
