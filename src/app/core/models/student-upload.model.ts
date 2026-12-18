
export interface StudentUploadResponse {
  totalRecords: number;
  importedRecords: number;
  skippedRecords: number;
  errors: string[];
  message: string;
}
