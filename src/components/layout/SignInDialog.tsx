import { useEffect, useState } from 'react'
import { LogIn, X } from 'lucide-react'
import { TermsNote } from './TermsNote'

interface SignInDialogProps {
    /** Starts the redirect to Google. */
    onContinue: () => Promise<void>
    onClose: () => void
}

/**
 * The step every sign-in passes through: it states the agreement to the terms,
 * and the redirect to Google starts only from its button. Escape or a click
 * outside the card closes it.
 */
export function SignInDialog({ onContinue, onClose }: SignInDialogProps) {
    const [starting, setStarting] = useState(false)

    useEffect(() => {
        function onKey(e: KeyboardEvent) {
            if (e.key === 'Escape') onClose()
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [onClose])

    async function start() {
        setStarting(true)
        try {
            await onContinue()
        } catch {
            setStarting(false)
        }
    }

    return (
        <div className="pg-modal-overlay" onClick={onClose}>
            <div
                className="pg-modal-card"
                role="dialog"
                aria-modal="true"
                aria-labelledby="pg-signin-title"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="pg-modal-head">
                    <div className="pg-modal-title">
                        <LogIn size={20} className="pg-accent" />
                        <h3 id="pg-signin-title">Sign in to Playground</h3>
                    </div>
                    <button className="pg-modal-close" onClick={onClose} aria-label="Close">
                        <X size={18} />
                    </button>
                </div>
                <p className="pg-modal-sub">
                    Sign in before you solve to compete for the weekly prize.
                </p>
                <button className="pg-btn-primary" onClick={start} disabled={starting} autoFocus>
                    <LogIn size={16} />
                    {starting ? 'Redirecting…' : 'Continue with Google'}
                </button>
                <TermsNote action="signing in" />
            </div>
        </div>
    )
}
