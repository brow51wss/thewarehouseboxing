'use client'

import { useModal } from '@/lib/modal-context'

interface Props {
  className?: string
  children: React.ReactNode
}

export default function ModalTrigger({ className, children }: Props) {
  const { open } = useModal()
  return (
    <button className={className} onClick={open}>
      {children}
    </button>
  )
}
