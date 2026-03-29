import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  template: `
    <div class="page">
      <div class="page-header">
        <h1>Dashboard</h1>
        <p>Welcome back. Here's what's happening with your channels.</p>
      </div>
    </div>
  `,
  styles: [`
    .page { padding: 32px; }
    .page-header { margin-bottom: 32px; }
    h1 { font-size: 24px; font-weight: 600; margin-bottom: 6px; }
    p { color: var(--text-secondary); font-size: 14px; }
  `]
})
export class DashboardComponent {}
