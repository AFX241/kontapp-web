type AgentStatus = { connected: false } | { connected: true; syncedAt: string };
export interface AgentClient {
  status(): Promise<AgentStatus>;
}
// Replace with a session-scoped server adapter when Agent is available.
export const agent: AgentClient = {
  async status() {
    return { connected: false };
  },
};
