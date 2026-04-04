"use client"
import { useTheme } from '@/context/ThemeContext'
import GoBack from '@/components/GoBack'

export default function ThemeRoot({ children }: { children: React.ReactNode }) {
  const { theme } = useTheme()
  return (
    <div
      id="theme-root"
      className={theme === 'dark' ? 'dark' : ''}
      style={{
        background: theme === 'dark' ? '#202020' : '#f9f9f9',
        transition: 'background 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
        minHeight: '100vh',
        '--lm-casestudy-body': '#454545',
        '--lm-casestudy-body-light': '#636363',
        '--lm-caption-heading': '#9c9c9c',
      } as React.CSSProperties}
    >
      {children}
      <GoBack />
    </div>
  )
}
