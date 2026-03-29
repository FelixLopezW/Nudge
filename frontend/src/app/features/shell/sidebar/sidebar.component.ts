import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NgTemplateOutlet } from '@angular/common';
import { AgentStatusService, AgentStatus } from '../../../core/services/agent-status.service';

interface NavItem {
  label: string;
  route: string;
  icon: string;
  agentKey?: string;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, NgTemplateOutlet],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  private agentStatus = inject(AgentStatusService);

  collapsed = signal(false);

  workspace: NavItem[] = [
    { label: 'Dashboard', route: '/app/dashboard', icon: 'dashboard' },
    { label: 'Projects',  route: '/app/projects',  icon: 'projects' },
  ];

  agents: NavItem[] = [
    { label: 'Personality Profiler', route: '/app/agents/profiler',   icon: 'profiler',   agentKey: 'profiler' },
    { label: 'Edit Intelligence',    route: '/app/agents/editor',     icon: 'editor',     agentKey: 'editor' },
    { label: 'Thumbnail Agent',      route: '/app/agents/thumbnails', icon: 'thumbnails', agentKey: 'thumbnails' },
    { label: 'Title & SEO',          route: '/app/agents/titles',     icon: 'titles',     agentKey: 'titles' },
    { label: 'Channel Growth',       route: '/app/agents/growth',     icon: 'growth',     agentKey: 'growth' },
    { label: 'Shorts & Clips',       route: '/app/agents/shorts',     icon: 'shorts',     agentKey: 'shorts' },
  ];

  account: NavItem[] = [
    { label: 'Settings', route: '/app/settings', icon: 'settings' },
  ];

  getAgentStatus(key: string | undefined): AgentStatus {
    if (!key) return 'idle';
    const state = this.agentStatus.state();
    return state[key as keyof typeof state];
  }

  toggleCollapse() {
    this.collapsed.update(v => !v);
  }
}
