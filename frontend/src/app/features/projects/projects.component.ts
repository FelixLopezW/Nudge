import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  standalone: true,
  template: `
    <div class="page">
      <div class="page-header">
        <h1>Projects</h1>
        <p>All your video projects.</p>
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
export class ProjectsComponent {}
