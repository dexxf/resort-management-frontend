export default function AuthProviderIcon({ provider }) {
  if (provider === 'google') {
    return (
      <svg className="auth-provider-icon" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
        <path fill="#4285F4" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.2-.1-2.3-.4-3.5Z" />
        <path fill="#34A853" d="M6.3 14.7l6.6 4.8C14.7 15.6 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4 16.4 4 9.8 8.3 6.3 14.7Z" />
        <path fill="#FBBC05" d="M24 44c5.1 0 9.7-1.9 13.2-5.2l-6.1-5.2C29.1 35.3 26.7 36 24 36c-5.3 0-9.7-3.3-11.3-8.1l-6.6 5.1C9.5 39.5 16.2 44 24 44Z" />
        <path fill="#EA4335" d="M12.7 27.9c-.4-1.2-.7-2.5-.7-3.9s.3-2.7.7-3.9l-6.6-5.1C4.8 17.9 4 20.9 4 24s.8 6.1 2.1 9l6.6-5.1Z" />
      </svg>
    )
  }

  return (
    <svg className="auth-provider-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="12" fill="#1877F2" />
      <path fill="#fff" d="M13.5 21v-8.2h2.8l.4-3.2h-3.2v-2c0-.9.3-1.5 1.6-1.5h1.7V3.2c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.2H7.3v3.2h2.8V21h3.4Z" />
    </svg>
  )
}
