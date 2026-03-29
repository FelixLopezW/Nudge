import { Component } from '@angular/core';

@Component({
  selector: 'app-growth',
  standalone: true,
  template: `
    <div class="page">
      <div class="page-header">
        <p class="label">Agent</p>
        <h1>Channel Growth Agent</h1>
        <p>Analyze past performance and surface insights that drive watch time.</p>
      </div>
    </div>
  `,
  styles: [`
    .page { padding: 32px; }
    .page-header { margin-bottom: 32px; }
    .label { font-size: 11px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; color: var(--accent); margin-bottom: 6px; }
    h1 { font-size: 24px; font-weight: 600; margin-bottom: 6px; }
    p { color: var(--text-secondary); font-size: 14px; }
  `]
})
export class GrowthComponent {}
