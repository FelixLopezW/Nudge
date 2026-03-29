import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  private auth = inject(AuthService);
  loading = signal(false);
  error = signal<string | null>(null);

  async signInWithGoogle() {
    this.loading.set(true);
    this.error.set(null);
    try {
      await this.auth.signInWithGoogle();
    } catch {
      this.error.set('Sign-in failed. Please try again.');
      this.loading.set(false);
    }
  }
}
