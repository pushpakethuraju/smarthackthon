export type UserRole = 'admin' | 'rescuer' | 'observer';

export type RescuerStatus = 'active' | 'inactive' | 'emergency';

export type AlertType = 'no_movement' | 'low_battery' | 'health_anomaly' | 'sos' | 'signal_lost';

export type AlertSeverity = 'low' | 'medium' | 'high' | 'critical';

export type DroneStatus = 'active' | 'inactive' | 'charging';

export interface User {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  phone?: string;
  isActive: boolean;
  createdAt: Date;
}

export interface Rescuer {
  id: string;
  userId: string;
  deviceId: string;
  fullName: string;
  status: RescuerStatus;
  latitude: number;
  longitude: number;
  altitude?: number;
  batteryLevel: number;
  signalStrength: number;
  heartRate?: number;
  bodyTemperature?: number;
  lastMovement: Date;
  lastContact: Date;
}

export interface DroneRelay {
  id: string;
  droneId: string;
  name: string;
  status: DroneStatus;
  latitude: number;
  longitude: number;
  altitude: number;
  batteryLevel: number;
  coverageRadius: number;
  connectedRescuers: number;
}

export interface Alert {
  id: string;
  rescuerId: string;
  rescuerName: string;
  alertType: AlertType;
  severity: AlertSeverity;
  message: string;
  isResolved: boolean;
  resolvedBy?: string;
  resolvedAt?: Date;
  createdAt: Date;
}

export interface TrainingSession {
  id: string;
  rescuerId: string;
  rescuerName: string;
  scenarioType: string;
  difficulty: 'easy' | 'medium' | 'hard' | 'expert';
  score: number;
  duration: number;
  objectivesCompleted: number;
  objectivesTotal: number;
  responseTimeAvg: number;
  accuracy: number;
  pointsEarned: number;
  badgesEarned: string[];
  feedback: string;
  completedAt: Date;
}

export interface RescuerStats {
  rescuerId: string;
  rescuerName: string;
  totalPoints: number;
  totalSessions: number;
  avgScore: number;
  badges: string[];
  rank: number;
  missionsCompleted: number;
  totalDistance: number;
}

export interface LocationHistoryPoint {
  id: string;
  rescuerId: string;
  latitude: number;
  longitude: number;
  altitude?: number;
  speed?: number;
  heading?: number;
  accuracy?: number;
  recordedAt: Date;
}

export interface Report {
  id: string;
  generatedBy: string;
  reportType: 'location' | 'health' | 'training' | 'alerts' | 'comprehensive';
  startDate: Date;
  endDate: Date;
  fileFormat: 'pdf' | 'excel';
  fileUrl?: string;
  parameters?: Record<string, unknown>;
  createdAt: Date;
}

export interface DashboardStats {
  totalRescuers: number;
  activeRescuers: number;
  inactiveRescuers: number;
  emergencyRescuers: number;
  activeDrones: number;
  unresolvedAlerts: number;
  criticalAlerts: number;
}
