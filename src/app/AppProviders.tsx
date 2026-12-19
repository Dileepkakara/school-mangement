import type { PropsWithChildren } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { ToastProvider } from '../components/common/Toast'

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <BrowserRouter>
      <ToastProvider>{children}</ToastProvider>
    </BrowserRouter>
  )
}
