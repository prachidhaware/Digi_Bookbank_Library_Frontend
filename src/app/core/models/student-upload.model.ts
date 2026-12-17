
export interface StudentUploadResponse {
  success: boolean;
  message: string;
  totalRecords?: number;
  insertedRecords?: number;
  updatedRecords?: number;
  duplicateRecords?: number;
  failedRecords?: number;
}

export interface StudentUploadError {
  message?: string;
  error?: string;
}
