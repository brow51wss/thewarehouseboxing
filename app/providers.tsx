'use client'

import { ModalProvider } from '@/lib/modal-context'

export default function Providers({ children }: { children: React.ReactNode }) {
  return <ModalProvider>{children}</ModalProvider>
}
