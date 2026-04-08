import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(date))
}

export function formatDateTime(date: string | Date): string {
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date))
}

export function formatCurrency(amount: number, currency = 'EUR'): string {
  return new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export function getRiskColor(level: 'high' | 'medium' | 'low'): string {
  const map = {
    high:   'var(--color-risk-high)',
    medium: 'var(--color-risk-medium)',
    low:    'var(--color-risk-low)',
  }
  return map[level]
}

export function getRiskBadgeClass(level: 'high' | 'medium' | 'low'): string {
  const map = {
    high:   'badge badge-risk-high',
    medium: 'badge badge-risk-medium',
    low:    'badge badge-risk-low',
  }
  return map[level]
}

export function getConfidenceLabel(confidence: number): string {
  if (confidence >= 85) return 'High'
  if (confidence >= 65) return 'Medium'
  return 'Low'
}

export function getConfidenceColor(confidence: number): string {
  if (confidence >= 85) return 'var(--color-risk-low)'
  if (confidence >= 65) return 'var(--color-risk-medium)'
  return 'var(--color-risk-high)'
}
