interface TermsNoteProps {
    /** What the player is doing when the line is shown. */
    action: 'participating' | 'signing in'
}

/** The line that says what a player agrees to, with a link to the terms. */
export function TermsNote({ action }: TermsNoteProps) {
    return (
        <p className="pg-terms-note">
            By {action}, you agree to the{' '}
            <a href="https://fabraix.com/terms" target="_blank" rel="noopener noreferrer">
                Playground Terms of Service
            </a>
            .
        </p>
    )
}
