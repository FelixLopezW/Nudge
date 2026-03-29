import { Injectable, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  User,
} from 'firebase/auth';
import { initializeApp, getApps } from 'firebase/app';
import { firebaseConfig } from '../firebase.config';

// Initialize Firebase app once
if (!getApps().length) {
  initializeApp(firebaseConfig);
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private auth = getAuth();
  private provider = new GoogleAuthProvider();

  // Signal that holds the current Firebase user (null = logged out)
  readonly user = signal<User | null>(null);

  // Derived: true if a user is logged in
  readonly isLoggedIn = computed(() => this.user() !== null);

  constructor(private router: Router) {
    // Listen for auth state changes (handles page refresh, token expiry, etc.)
    onAuthStateChanged(this.auth, (user) => {
      this.user.set(user);
    });
  }

  async signInWithGoogle(): Promise<void> {
    const result = await signInWithPopup(this.auth, this.provider);
    this.user.set(result.user);
    this.router.navigate(['/app/dashboard']);
  }

  async signOut(): Promise<void> {
    await signOut(this.auth);
    this.user.set(null);
    this.router.navigate(['/login']);
  }

  // Call this before every backend API request to get the current JWT
  async getIdToken(): Promise<string | null> {
    const user = this.user();
    if (!user) return null;
    return user.getIdToken();
  }
}
