
import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-librarian-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './librarian-dashboard.html',
  styleUrl: './librarian-dashboard.css'
})
export class LibrarianDashboardComponent {

  private router = inject(Router);

  currentYear = new Date().getFullYear();

  librarianName = 'Librarian';

  // Navigate to Kiosk Management
  openKioskManagement(): void {
    this.router.navigate(['/librarian-kiosk']);
  }

  // Dashboard Statistics
  stats = [
    {
      title: 'Total Books',
      value: 1250,
      icon: '📚',
      color: 'purple',
      change: 'Available in library'
    },
    {
      title: 'Registered Students',
      value: 485,
      icon: '👨‍🎓',
      color: 'blue',
      change: 'Active members'
    },
    {
      title: 'Books Issued',
      value: 186,
      icon: '📖',
      color: 'green',
      change: 'Currently borrowed'
    },
    {
      title: 'Overdue Books',
      value: 12,
      icon: '⏰',
      color: 'red',
      change: 'Need attention'
    }
  ];

  // Recent Activities
  recentActivities = [
    {
      student: 'Rahul Patil',
      book: 'Java Programming',
      action: 'Issued',
      date: '16 Dec 2026',
      status: 'Issued'
    },
    {
      student: 'Priya Sharma',
      book: 'Database Management',
      action: 'Returned',
      date: '16 Dec 2026',
      status: 'Returned'
    },
    {
      student: 'Amit Deshmukh',
      book: 'Operating System',
      action: 'Issued',
      date: '15 Dec 2026',
      status: 'Issued'
    },
    {
      student: 'Sneha Kulkarni',
      book: 'Python Programming',
      action: 'Returned',
      date: '15 Dec 2026',
      status: 'Returned'
    }
  ];

  // Books Due Soon
  dueBooks = [
    {
      student: 'Akash More',
      book: 'Software Engineering',
      dueDate: '17 Dec 2026',
      daysLeft: '1 day left'
    },
    {
      student: 'Neha Jadhav',
      book: 'Computer Networks',
      dueDate: '18 Dec 2026',
      daysLeft: '2 days left'
    },
    {
      student: 'Rohit Kale',
      book: 'Artificial Intelligence',
      dueDate: '19 Dec 2026',
      daysLeft: '3 days left'
    }
  ];

  // Popular Books
  popularBooks = [
    { name: 'Java Programming', issued: 45 },
    { name: 'Python Programming', issued: 38 },
    { name: 'Database Management', issued: 32 },
    { name: 'Operating System', issued: 27 }
  ];

  // Notification
  notification = signal('');

  // Excel Upload States
  selectedFile = signal<File | null>(null);
  fileError = signal('');
  uploadSuccess = signal('');

  // Select Excel File
  onFileSelected(event: Event): void {

    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    this.fileError.set('');
    this.uploadSuccess.set('');
    this.selectedFile.set(null);

    if (!file) {
      return;
    }

    // Allowed File Extensions
    const allowedExtensions = ['xlsx', 'xls', 'csv'];

    const extension = file.name
      .split('.')
      .pop()
      ?.toLowerCase();

    if (!extension || !allowedExtensions.includes(extension)) {

      this.fileError.set(
        'Invalid file format. Please select .xlsx, .xls or .csv file.'
      );

      input.value = '';
      return;
    }

    // Maximum File Size: 10 MB
    if (file.size > 10 * 1024 * 1024) {

      this.fileError.set(
        'File size must not exceed 10 MB.'
      );

      input.value = '';
      return;
    }

    this.selectedFile.set(file);
  }

  // Upload Student Excel Sheet
  uploadStudentList(): void {

    const file = this.selectedFile();

    if (!file) {
      this.fileError.set('Please select a file first.');
      return;
    }

    this.uploadSuccess.set(
      `${file.name} selected successfully. Backend integration is pending.`
    );

    this.selectedFile.set(null);

    const input = document.getElementById(
      'studentExcel'
    ) as HTMLInputElement | null;

    if (input) {
      input.value = '';
    }
  }

  // Remove Selected File
  removeSelectedFile(): void {

    this.selectedFile.set(null);
    this.fileError.set('');
    this.uploadSuccess.set('');

    const input = document.getElementById(
      'studentExcel'
    ) as HTMLInputElement | null;

    if (input) {
      input.value = '';
    }
  }

  // Dashboard Notifications
  showNotification(message: string): void {
    this.notification.set(message);
  }

}
