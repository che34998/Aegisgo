export interface SafetyReport {
  id: number;
  type: string;
  description: string;
  location_name?: string;
  latitude: number;
  longitude: number;
  risk_level: 'low' | 'medium' | 'high';
  timestamp: string;
  user_email?: string;
}

export interface Comment {
  id: number;
  report_id: number;
  content: string;
  timestamp: string;
  user_email?: string;
  likes: number;
}

export type ViewMode = 'map' | 'feed' | 'assistance';

export interface EmergencyContact {
  name: string;
  number: string;
  icon: string; // Lucide icon name
  color: string;
}

export interface EmergencyConfig {
  country: string;
  contacts: EmergencyContact[];
}

export interface TravelAlert {
  level: 'gray' | 'yellow' | 'orange' | 'red';
  title: string;
  description: string;
  sourceUrl: string;
  lastUpdated: string;
}
