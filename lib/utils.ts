import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { IncidentStatus } from './data'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function statusBadgeClass(status: IncidentStatus) {
  return {
    pending:  'badge-pending',
    progress: 'badge-progress',
    resolved: 'badge-resolved',
    rejected: 'badge-rejected',
  }[status]
}

export function statusLabel(status: IncidentStatus) {
  return {
    pending:  'Pending',
    progress: 'In Progress',
    resolved: 'Resolved',
    rejected: 'Rejected',
  }[status]
}

export function severityColor(s: string) {
  return s === 'high' ? '#DC2626' : s === 'medium' ? '#F59E0B' : '#6B7280'
}
