
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { StudentUploadResponse } from '../models/student-upload.model';

@Injectable({
  providedIn: 'root'
})
export class StudentUploadService {

  private http = inject(HttpClient);

  // Proposed Spring Boot API endpoint
  private readonly uploadUrl =
    `${environment.apiUrl}/api/students/upload`;

  uploadStudentExcel(file: File): Observable<StudentUploadResponse> {

    const formData = new FormData();

    // Field name must match Spring Boot @RequestParam("file")
    formData.append('file', file);

    return this.http.post<StudentUploadResponse>(
      this.uploadUrl,
      formData
    );
  }
}
