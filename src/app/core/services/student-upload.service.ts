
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

  // Backend: /api/librarian/students/import
  // environment.apiUrl should already end with /api
  private readonly uploadUrl =
    `${environment.apiUrl}/librarian/students/import`;

  uploadStudentExcel(file: File): Observable<StudentUploadResponse> {

    const formData = new FormData();

    // Must match @RequestParam("file") in StudentController
    formData.append('file', file);

    // Do not manually set Content-Type.
    // Browser automatically sets multipart/form-data boundary.
    return this.http.post<StudentUploadResponse>(
      this.uploadUrl,
      formData
    );
  }
}
