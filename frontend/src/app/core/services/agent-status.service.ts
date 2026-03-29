import { Injectable, signal } from '@angular/core';

export type AgentStatus = 'idle' | 'running' | 'complete' | 'error';

export interface AgentState {
  profiler: AgentStatus;
  editor: AgentStatus;
  thumbnails: AgentStatus;
  titles: AgentStatus;
  growth: AgentStatus;
  shorts: AgentStatus;
}

@Injectable({ providedIn: 'root' })
export class AgentStatusService {
  readonly state = signal<AgentState>({
    profiler: 'idle',
    editor: 'idle',
    thumbnails: 'idle',
    titles: 'idle',
    growth: 'idle',
    shorts: 'idle',
  });

  setStatus(agent: keyof AgentState, status: AgentStatus) {
    this.state.update(s => ({ ...s, [agent]: status }));
  }
}
