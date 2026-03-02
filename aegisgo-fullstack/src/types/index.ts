export interface SafetyReport {
  id: number;
  type: string;
  description: string;
  latitude: number;
  longitude: number;
  risk_level: 'low' | 'medium' | 'high';
  location_name?: string;
  created_at: string;
}

export type ViewMode = 'map' | 'reports' | 'contact';
