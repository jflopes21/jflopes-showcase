export type RoleId = 'intern' | 'junior' | 'fullstack';

export interface RoleView {
  id: RoleId;
  company: string;
  role: string;
  period: string;
  summary: string;
  points: string[];
}
