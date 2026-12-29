export type DifficultyTier = "easy" | "medium" | "hard" | "expert";

export type PlayMode = "in_person" | "online";

export type EvidenceMode = "shared" | "asymmetric";

export type ChallengeModifier = "time_attack" | "no_hint";

export type EvidenceCategory =
  | "incident"
  | "interview"
  | "document"
  | "map_logs"
  | "diary"
  | "schedule"
  | "forensic";

export interface AttributionDisclaimer {
  originalTitle: string;
  copyrightHolder: string;
  websiteUrl: string;
  websiteLabel: string;
  messageId: string;
}

export interface DetectiveRole {
  id: string;
  name: string;
  shortTitle: string;
  description: string;
  accentColor: string;
}

export interface Suspect {
  id: string;
  name: string;
  role: string;
  initials: string;
  avatarColor: string;
  avatarUrl?: string;
  shortBio: string;
}

export interface InterviewLine {
  id: string;
  speaker: string;
  text: string;
  isKeyClue?: boolean;
}

export interface AccessLogRow {
  entranceTime: string;
  room: string;
  name: string;
  exitTime: string;
}

export interface ScheduleRow {
  date: string;
  time: string;
  scene: string;
  castCrew: string;
  location: string;
  cancelled?: boolean;
}

export interface MapRoomInfo {
  id: string;
  name: string;
  statusNote?: string;
  isCrimeScene?: boolean;
  isSealed?: boolean;
  connectedDoors: {
    to: string;
    type: "green" | "red";
    note?: string;
  }[];
}

export interface WhatsAppMessage {
  id: string;
  sender: string;
  text: string;
  time: string;
  isMine?: boolean;
}

export interface SocialPostEvidence {
  platform: "instagram" | "threads" | "tiktok";
  handle: string;
  displayName: string;
  time: string;
  location?: string;
  caption: string;
  visualNote?: string;
  likes?: string;
}

export interface VoiceNoteEvidence {
  fileName: string;
  durationLabel: string;
  senderLabel: string;
  time: string;
  audioUrl?: string;
  transcript: string;
}

export interface PhysicalReceiptEvidence {
  merchantName: string;
  receiptType: string;
  dateTime: string;
  stampText?: string;
  items: { label: string; value: string }[];
  footerNote?: string;
}

export interface HandwrittenDocEvidence {
  paperTitle: string;
  dateLabel: string;
  forensicTag?: string;
  lines: string[];
  signature?: string;
  tornEdge?: boolean;
}

export interface EvidenceItem {
  id: string;
  phase: number;
  title: string;
  subtitle: string;
  category: EvidenceCategory;
  /** Used in Asymmetric Mode to distribute evidence among detective roles */
  roleId: string;
  /** Optional Polaroid evidence photo (/images/... or /api/assets/<DRIVE_FILE_ID>) */
  imageUrl?: string;
  imageCaption?: string;
  metadata?: { label: string; value: string }[];
  paragraphs?: string[];
  interview?: InterviewLine[];
  whatsappChat?: {
    chatTitle: string;
    subtitle?: string;
    messages: WhatsAppMessage[];
  };
  socialPost?: SocialPostEvidence;
  voiceNote?: VoiceNoteEvidence;
  physicalReceipt?: PhysicalReceiptEvidence;
  handwrittenDoc?: HandwrittenDocEvidence;
  accessLogs?: AccessLogRow[];
  mapRooms?: MapRoomInfo[];
  cipherNote?: {
    date: string;
    salutation: string;
    lines: string[];
    signature: string;
    encodedTokens: { code: string; hintLabel: string }[];
  };
  schedule?: ScheduleRow[];
}

export interface HintItem {
  level: 1 | 2 | 3;
  title: string;
  text: string;
}

export interface ReasonOption {
  id: string;
  label: string;
  detail: string;
}

export interface Objective {
  id: string;
  phase: number;
  title: string;
  question: string;
  instruction: string;
  type: "multi_suspect" | "killer_and_reasons";
  /** For multi_suspect: exact suspect IDs required */
  correctSuspectIds?: string[];
  /** For killer_and_reasons: killer suspect ID + valid reason IDs (player must pick requiredReasonCount valid ones) */
  correctKillerId?: string;
  reasonOptions?: ReasonOption[];
  validReasonIds?: string[];
  requiredReasonCount?: number;
  hints: HintItem[];
  successHeadline: string;
  successMessage: string;
}

export interface CaseDebrief {
  killerName: string;
  summary: string;
  timeline: { time: string; event: string }[];
  keyDeductions: { title: string; explanation: string }[];
}

export interface CasePack {
  id: string;
  slug: string;
  title: string;
  originalTitle: string;
  tagline: string;
  genre: "Murder Mystery" | "Cyber Forensics" | "Heist Puzzle" | "Cold Case";
  difficulty: DifficultyTier;
  difficultyLabel: string;
  estimatedMinutes: number;
  minPlayers: number;
  maxPlayers: number;
  requiresLogin: boolean;
  available: boolean;
  comingSoonNote?: string;
  coverGradient: string;
  coverImage?: string;
  attribution?: AttributionDisclaimer;
  briefing: {
    caseNumber: string;
    headline: string;
    intro: string;
    victimName: string;
    victimInfo: string;
    location: string;
    timeOfIncident: string;
  };
  roles: DetectiveRole[];
  suspects: Suspect[];
  evidence: EvidenceItem[];
  objectives: Objective[];
  debrief: CaseDebrief;
}

export interface Player {
  id: string;
  name: string;
  isHost: boolean;
  roleId: string;
  disclaimerAccepted: boolean;
  joinedAt: number;
}

export interface ObjectiveVote {
  playerId: string;
  playerName: string;
  suspectIds: string[];
  reasonIds: string[];
  updatedAt: number;
}

export interface PinnedClue {
  id: string;
  evidenceId: string;
  evidenceTitle: string;
  excerpt: string;
  pinnedBy: string;
  createdAt: number;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  createdAt: number;
  isSystem?: boolean;
}

export interface RoomState {
  code: string;
  caseId: string;
  hostId: string;
  hostUserId: string | null;
  playMode: PlayMode;
  evidenceMode: EvidenceMode;
  modifiers: ChallengeModifier[];
  timeLimitSeconds: number | null;
  status: "lobby" | "disclaimer" | "playing" | "paused" | "cancelled" | "solved";
  players: Player[];
  currentPhase: number;
  solvedObjectiveIds: string[];
  votes: Record<string, ObjectiveVote>;
  pinnedClues: PinnedClue[];
  sharedNotes: string;
  chatMessages: ChatMessage[];
  revealedHints: Record<string, number>;
  wrongAttempts: number;
  lastFeedback: {
    type: "error" | "success" | "info";
    message: string;
    timestamp: number;
  } | null;
  createdAt: number;
  startedAt: number | null;
  pausedAt: number | null;
  totalPausedMs: number;
  finishedAt: number | null;
  updatedAt: number;
}
