import { EmergencyConfig } from '../types';

export const EMERGENCY_DATA: Record<string, EmergencyConfig> = {
  'TW': {
    country: 'Taiwan',
    contacts: [
      { name: 'Police (警察)', number: '110', icon: 'Shield', color: 'bg-blue-500' },
      { name: 'Ambulance (救護車)', number: '119', icon: 'Heart', color: 'bg-red-500' },
      { name: 'Emergency (緊急專線)', number: '112', icon: 'Phone', color: 'bg-slate-700' },
    ]
  },
  'US': {
    country: 'United States',
    contacts: [
      { name: 'Emergency (911)', number: '911', icon: 'Shield', color: 'bg-red-600' },
      { name: 'Non-Emergency', number: '311', icon: 'Info', color: 'bg-blue-500' },
      { name: 'Poison Control', number: '1-800-222-1222', icon: 'AlertTriangle', color: 'bg-amber-600' },
    ]
  },
  'JP': {
    country: 'Japan',
    contacts: [
      { name: 'Police (警察)', number: '110', icon: 'Shield', color: 'bg-blue-500' },
      { name: 'Ambulance (救急車)', number: '119', icon: 'Heart', color: 'bg-red-500' },
      { name: 'Coast Guard (海上保安庁)', number: '118', icon: 'Navigation', color: 'bg-slate-700' },
    ]
  },
  'GB': {
    country: 'United Kingdom',
    contacts: [
      { name: 'Emergency (999)', number: '999', icon: 'Shield', color: 'bg-red-600' },
      { name: 'Non-Emergency', number: '101', icon: 'Info', color: 'bg-blue-500' },
      { name: 'Medical Help', number: '111', icon: 'Heart', color: 'bg-emerald-600' },
    ]
  },
  'DEFAULT': {
    country: 'International',
    contacts: [
      { name: 'Emergency', number: '112', icon: 'Shield', color: 'bg-red-600' },
      { name: 'Police', number: '110', icon: 'Shield', color: 'bg-blue-500' },
      { name: 'Ambulance', number: '119', icon: 'Heart', color: 'bg-red-500' },
    ]
  }
};
