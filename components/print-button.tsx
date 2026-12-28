'use client'

import { FileDown } from 'lucide-react'

export default function PrintButton({ label }: { label: string }) {
  return (
    <button type="button" onClick={() => window.print()} className="btn no-print">
      <FileDown size={16} aria-hidden="true" />
      {label}
    </button>
  )
}
