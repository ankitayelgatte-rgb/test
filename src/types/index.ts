// ─── User & Auth Types ─────────────────────────────────────────────────────

export type UserRole =
  | 'admin'
  | 'lead_advisor'
  | 'team_advisor'
  | 'seller'
  | 'buyer';

export interface User {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  firmName?: string;
  avatarUrl?: string;
  disclaimerConfirmed: boolean;
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterPayload {
  fullName: string;
  email: string;
  password: string;
  firmName?: string;
  role: UserRole;
}

// ─── Project / Deal Types ──────────────────────────────────────────────────

export type LegalForm =
  | 'GmbH'
  | 'AG'
  | 'KG'
  | 'GmbH & Co. KG'
  | 'OHG'
  | 'SE'
  | 'GbR'
  | 'Other';

export type DealStructure = 'share_deal' | 'asset_deal';

export type WorkstreamStatus = 'not_started' | 'in_progress' | 'review' | 'completed';

export type ProjectStatus = 'active' | 'on_hold' | 'completed' | 'archived';

export interface Workstream {
  id: 'legal' | 'tax' | 'finance';
  label: string;
  status: WorkstreamStatus;
  progress: number;
  agentStatus: 'idle' | 'running' | 'completed' | 'error';
}

export interface Project {
  id: string;
  companyName: string;
  legalForm: LegalForm;
  registeredOffice: string;
  industry: string;
  industrySubcategory: string;
  employeeCount: number;
  revenueSize: string;
  dealStructure: DealStructure;
  status: ProjectStatus;
  riskScore: number; // 0-100
  workstreams: Workstream[];
  teamMembers: TeamMember[];
  logoUrl?: string;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
}

export interface TeamMember {
  id: string;
  userId: string;
  fullName: string;
  role: UserRole;
  workstreams: string[];
  avatarUrl?: string;
}

// ─── Document Types ────────────────────────────────────────────────────────

export type DocumentStatus =
  | 'requested'
  | 'uploaded'
  | 'under_review'
  | 'reviewed'
  | 'approved';

export type DocumentWorkstream = 'legal' | 'tax' | 'finance' | 'general';

export interface Document {
  id: string;
  name: string;
  type: string;
  size: number;
  workstream: DocumentWorkstream;
  status: DocumentStatus;
  uploadedBy: string;
  uploadedAt: string;
  version: number;
  ocrProcessed: boolean;
  tags: string[];
}

// ─── Request List Types ────────────────────────────────────────────────────

export type RequestStatus = 'open' | 'partial' | 'query' | 'completed';
export type RequestPriority = 'high' | 'medium' | 'low';

export interface RequestItem {
  id: string;
  number: number;
  workstream: 'legal' | 'tax' | 'finance';
  auditField: string;
  question: string;
  answer?: string;
  providedDocumentId?: string;
  status: RequestStatus;
  priority: RequestPriority;
  aiGenerated: boolean;
  approvedBy?: string;
  approvedAt?: string;
  createdAt: string;
}

// ─── AI Agent Types ────────────────────────────────────────────────────────

export type AgentName = 'orchestrator' | 'planning' | 'legal' | 'tax' | 'finance';
export type AgentStatus = 'idle' | 'running' | 'completed' | 'error';

export interface Agent {
  name: AgentName;
  label: string;
  status: AgentStatus;
  lastActivity?: string;
  currentTask?: string;
}

// ─── HITL Types ────────────────────────────────────────────────────────────

export type HITLDecision = 'approved' | 'rejected' | 'modified';

export interface HITLItem {
  id: string;
  type: 'query' | 'request_list_item' | 'report_section' | 'variance_query';
  content: string;
  source: string;
  confidence: number; // 0-100
  timestamp: string;
  decision?: HITLDecision;
  modifiedContent?: string;
  decidedBy?: string;
  decidedAt?: string;
}

// ─── Financial Types ───────────────────────────────────────────────────────

export interface FinancialPeriod {
  period: string; // e.g., "2023-Q1", "2023-01"
  revenue: number;
  costs: number;
  ebitda: number;
  ebitdaMargin: number;
}

export interface VarianceItem {
  lineItem: string;
  currentPeriod: number;
  priorPeriod: number;
  variance: number;
  variancePct: number;
  isSignificant: boolean;
  aiQuery?: string;
}

// ─── Report Types ──────────────────────────────────────────────────────────

export type ReportType = 'detailed' | 'executive_summary' | 'consolidated';

export interface ReportFinding {
  id: string;
  workstream: 'legal' | 'tax' | 'finance';
  title: string;
  description: string;
  riskLevel: 'high' | 'medium' | 'low';
  recommendations: string[];
  sourceDocumentId?: string;
  confidence: number;
  timestamp: string;
}

// ─── KPI Dashboard Types ───────────────────────────────────────────────────

export interface KPIData {
  activeProjects: number;
  totalDocuments: number;
  pendingApprovals: number;
  avgRiskScore: number;
  completedWorkstreams: number;
  openRequests: number;
}
