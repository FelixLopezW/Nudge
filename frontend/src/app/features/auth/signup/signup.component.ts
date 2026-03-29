import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="auth-page">
      <div class="auth-card">
        <a class="logo" routerLink="/">formself</a>
        <h1>Create your account</h1>
        <p>Start automating your content today</p>
        <a routerLink="/app/dashboard" class="btn-primary">Get started →</a>
        <p class="auth-footer">Already have an account? <a routerLink="/login">Sign in</a></p>
      </div>
    </div>
  `,
  styles: [`
    .auth-page { min-height: 100vh; display: flex; align-items: center; justify-content: center; background: var(--bg-primary); }
    .auth-card { width: 360px; background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: var(--radius-lg); padding: 32px; display: flex; flex-direction: column; gap: 12px; }
    .logo { font-size: 16px; font-weight: 700; color: var(--text-primary); }
    h1 { font-size: 22px; font-weight: 600; }
    p { color: var(--text-secondary); font-size: 14px; }
    .btn-primary { background: var(--accent); color: #fff; border-radius: var(--radius-sm); padding: 10px 18px; font-size: 14px; font-weight: 500; text-align: center; }
    .auth-footer a { color: var(--accent); }
  `]
})
export class SignupComponent {}
