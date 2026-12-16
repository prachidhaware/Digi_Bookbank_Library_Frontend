
import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-librarian-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './librarian-dashboard.html',
  styleUrl: './librarian-dashboard.css'
})
export class LibrarianDashboardComponent {

  currentYear = new Date().getFullYear();

  librarianName = 'Librarian';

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

  popularBooks = [
    { name: 'Java Programming', issued: 45 },
    { name: 'Python Programming', issued: 38 },
    { name: 'Database Management', issued: 32 },
    { name: 'Operating System', issued: 27 }
  ];

  notification = signal('');

  showNotification(message: string): void {
    this.notification.set(message);
  }
}
