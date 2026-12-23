import {
  Wallet,
  AlertTriangle,
  FileWarning,
  ShieldAlert,
  Home,
  HelpCircle } from
'lucide-react';

export const categories = [
{
  id: 'wage-theft',
  nameKey: 'wageTheft',
  icon: Wallet,
  color: '#E8A317', // Marigold
  bgClass: 'bg-marigold',
  routedEntity: 'Ministry of Labour'
},
{
  id: 'unsafe-work',
  nameKey: 'unsafeWork',
  icon: AlertTriangle,
  color: '#A8201A', // Crimson
  bgClass: 'bg-crimson',
  routedEntity: 'NGO'
},
{
  id: 'document-seizure',
  nameKey: 'documentSeizure',
  icon: FileWarning,
  color: '#6B3FA0', // Purple
  bgClass: 'bg-purple',
  routedEntity: 'Embassy'
},
{
  id: 'harassment',
  nameKey: 'harassment',
  icon: ShieldAlert,
  color: '#1A6B5C', // Teal
  bgClass: 'bg-teal',
  routedEntity: 'NGO'
},
{
  id: 'housing-issues',
  nameKey: 'housingIssues',
  icon: Home,
  color: '#D4762C', // Warm Orange
  bgClass: 'bg-warmOrange',
  routedEntity: 'NGO'
},
{
  id: 'other',
  nameKey: 'other',
  icon: HelpCircle,
  color: '#4A7C59', // Sage
  bgClass: 'bg-sage',
  routedEntity: 'NGO'
}];