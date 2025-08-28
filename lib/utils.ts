import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatTime(hour: number): string {
  return new Date(2024, 0, 1, hour).toLocaleTimeString('en-US', {
    hour: 'numeric',
    hour12: true,
  })
}

export function getTimeBlockHeight(hour: number): string {
  return 'h-16' // 64px height for each hour block
}

export function generateTimeBlocks(): Array<{ hour: number; time: string }> {
  const blocks = []
  for (let hour = 6; hour <= 22; hour++) {
    blocks.push({
      hour,
      time: formatTime(hour),
    })
  }
  return blocks
}

export function getSubjectColor(subject: string): string {
  const colors = {
    math: 'bg-blue-100 text-blue-800 border-blue-200',
    science: 'bg-green-100 text-green-800 border-green-200',
    english: 'bg-purple-100 text-purple-800 border-purple-200',
    history: 'bg-orange-100 text-orange-800 border-orange-200',
    default: 'bg-secondary-100 text-secondary-800 border-secondary-200',
  }
  return colors[subject.toLowerCase() as keyof typeof colors] || colors.default
}
