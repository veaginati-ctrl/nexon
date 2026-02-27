export type HealthStatus = 'Green' | 'Yellow' | 'Red';

export interface Project {
  id: string;
  name: string;
  customer: string;
  health: HealthStatus;
  milestones: Milestone[];
  owner: string;
  site: string;
  status: string;
}

export interface Milestone {
  id: string;
  name: string;
  date: string;
  status: 'Completed' | 'In Progress' | 'Planned' | 'Delayed';
  dependencies?: string[];
}

export interface ProductionLine {
  id: string;
  name: string;
  facility: string;
  wip: number;
  output: number;
  plan: number;
  yield: number;
  status: 'Running' | 'Down' | 'Changeover';
}

export interface QualityIssue {
  id: string;
  type: 'NCR' | 'CAPA';
  title: string;
  severity: 'Critical' | 'Major' | 'Minor';
  status: 'Open' | 'Closed' | 'In Review';
  date: string;
}

export interface InventoryItem {
  id: string;
  partNumber: string;
  description: string;
  stock: number;
  minThreshold: number;
  location: string;
}

export interface Document {
  id: string;
  name: string;
  category: string;
  version: string;
  date: string;
  size: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'User' | 'Customer';
}

export interface Notification {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}
