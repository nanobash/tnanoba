import { Check } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Tag } from './Tag'

const RESET_AFTER_MS = 1500

// Fallback for browsers or embedded views that block the async Clipboard API
function copyWithSelection(text: string): boolean {
  const previouslyFocused = document.activeElement as HTMLElement | null
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.append(textarea)
  textarea.select()
  const ok = document.execCommand('copy')
  textarea.remove()
  previouslyFocused?.focus()
  return ok
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return copyWithSelection(text)
  }
}

type CopyTagProps = {
  value: string
}

export function CopyTag({ value }: CopyTagProps) {
  const [copied, setCopied] = useState(false)

  // Hide the checkmark again after a moment; clear the timer if clicked again or unmounted
  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), RESET_AFTER_MS)
    return () => clearTimeout(timer)
  }, [copied])

  const copy = async () => {
    if (await copyText(value)) setCopied(true)
  }

  return (
    <button
      type="button"
      onClick={copy}
      title={`Copy "${value}"`}
      aria-label={`Copy ${value}`}
      className="rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <Tag>
        {/* Extra side padding reserves room for the checkmark, so the chip never changes width */}
        <span className="relative inline-block px-2.5">
          <Check
            className={`absolute top-1/2 -left-1.5 size-3 -translate-y-1/2 text-emerald-500 transition-opacity ${
              copied ? 'opacity-100' : 'opacity-0'
            }`}
            strokeWidth={3}
            aria-hidden="true"
          />
          {value}
        </span>
      </Tag>
      <span className="sr-only" aria-live="polite">
        {copied ? `${value} copied` : ''}
      </span>
    </button>
  )
}
