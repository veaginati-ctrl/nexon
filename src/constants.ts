import { Project, ProductionLine, QualityIssue, InventoryItem, Document } from './types';

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'PRJ-001',
    name: 'NextGen EV Module',
    customer: 'Tesla',
    health: 'Green',
    owner: 'Sarah Chen',
    site: 'Shanghai Giga',
    status: 'NPI Stage 3',
    milestones: [
      { id: 'M1', name: 'Design Freeze', date: '2025-12-15', status: 'Completed' },
      { id: 'M2', name: 'Prototype Build', date: '2026-01-20', status: 'Completed' },
      { id: 'M3', name: 'Validation Testing', date: '2026-03-10', status: 'In Progress' },
      { id: 'M4', name: 'Mass Production', date: '2026-06-01', status: 'Planned' },
    ]
  },
  {
    id: 'PRJ-002',
    name: 'Satellite Array B2',
    customer: 'SpaceX',
    health: 'Yellow',
    owner: 'Marcus Thorne',
    site: 'Austin Facility',
    status: 'Production',
    milestones: [
      { id: 'M1', name: 'Qualification', date: '2025-11-01', status: 'Completed' },
      { id: 'M2', name: 'First Batch', date: '2026-02-15', status: 'Delayed' },
    ]
  },
  {
    id: 'PRJ-003',
    name: 'Medical Imaging Core',
    customer: 'GE Health',
    health: 'Red',
    owner: 'Elena Rodriguez',
    site: 'Milwaukee Plant',
    status: 'R&D',
    milestones: [
      { id: 'M1', name: 'Concept Approval', date: '2026-01-05', status: 'Completed' },
      { id: 'M2', name: 'Feasibility Study', date: '2026-04-20', status: 'In Progress' },
    ]
  }
];

export const MOCK_PRODUCTION: ProductionLine[] = [
  { id: 'L1', name: 'SMT Line 04', facility: 'Shanghai', wip: 450, output: 1200, plan: 1300, yield: 98.5, status: 'Running' },
  { id: 'L2', name: 'Assembly Alpha', facility: 'Austin', wip: 120, output: 85, plan: 100, yield: 94.2, status: 'Running' },
  { id: 'L3', name: 'Testing Bay 2', facility: 'Shanghai', wip: 30, output: 210, plan: 250, yield: 99.1, status: 'Changeover' },
  { id: 'L4', name: 'Packaging B', facility: 'Berlin', wip: 85, output: 450, plan: 500, yield: 97.8, status: 'Running' },
  { id: 'L5', name: 'SMT Line 01', facility: 'Austin', wip: 0, output: 0, plan: 1200, yield: 0, status: 'Down' },
  { id: 'L6', name: 'Final Assembly', facility: 'Shanghai', wip: 200, output: 180, plan: 200, yield: 96.5, status: 'Running' },
];

export const MOCK_QUALITY: QualityIssue[] = [
  { id: 'NCR-882', type: 'NCR', title: 'Solder Voiding on CPU BGA', severity: 'Major', status: 'Open', date: '2026-02-25' },
  { id: 'CAPA-104', type: 'CAPA', title: 'Supplier Material Impurity', severity: 'Critical', status: 'In Review', date: '2026-02-10' },
];

export const MOCK_INVENTORY: InventoryItem[] = [
  { id: 'INV-001', partNumber: 'RES-10K-0402', description: 'Resistor 10K Ohm 1/16W', stock: 15000, minThreshold: 5000, location: 'Bin A-12' },
  { id: 'INV-002', partNumber: 'MCU-STM32-F4', description: 'STM32F4 Microcontroller', stock: 450, minThreshold: 1000, location: 'Bin C-04' },
];

export const MOCK_DOCUMENTS: Document[] = [
  { id: 'DOC-001', name: 'Quality_Manual_V4.pdf', category: 'Compliance', version: '4.2', date: '2025-11-12', size: '2.4 MB' },
  { id: 'DOC-002', name: 'EV_Module_Schematic.dwg', category: 'Engineering', version: '1.0', date: '2026-01-15', size: '15.8 MB' },
  { id: 'DOC-003', name: 'ISO_9001_Cert.pdf', category: 'Certification', version: '2024', date: '2024-05-20', size: '1.1 MB' },
];
