import { Routes } from '@angular/router';
import { authGuard } from './core/auth/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/landing/landing.component').then(c => c.LandingComponent),
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login.component').then(c => c.LoginComponent),
  },
  {
    path: 'signup',
    loadComponent: () =>
      import('./features/auth/signup/signup.component').then(c => c.SignupComponent),
  },
  {
    // AppShellComponent is the persistent layout wrapper.
    // The sidebar and header live here and are NEVER destroyed on child navigation.
    path: 'app',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/shell/app-shell/app-shell.component').then(c => c.AppShellComponent),
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard.component').then(c => c.DashboardComponent),
      },
      {
        path: 'projects',
        loadComponent: () =>
          import('./features/projects/projects.component').then(c => c.ProjectsComponent),
      },
      {
        path: 'agents/profiler',
        loadComponent: () =>
          import('./features/agents/profiler/profiler.component').then(c => c.ProfilerComponent),
      },
      {
        path: 'agents/editor',
        loadComponent: () =>
          import('./features/agents/editor/editor.component').then(c => c.EditorComponent),
      },
      {
        path: 'agents/thumbnails',
        loadComponent: () =>
          import('./features/agents/thumbnails/thumbnails.component').then(c => c.ThumbnailsComponent),
      },
      {
        path: 'agents/titles',
        loadComponent: () =>
          import('./features/agents/titles/titles.component').then(c => c.TitlesComponent),
      },
      {
        path: 'agents/growth',
        loadComponent: () =>
          import('./features/agents/growth/growth.component').then(c => c.GrowthComponent),
      },
      {
        path: 'agents/shorts',
        loadComponent: () =>
          import('./features/agents/shorts/shorts.component').then(c => c.ShortsComponent),
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('./features/settings/settings.component').then(c => c.SettingsComponent),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
