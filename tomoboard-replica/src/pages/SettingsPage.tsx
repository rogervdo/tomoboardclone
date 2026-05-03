import { Link } from 'react-router-dom'

export default function SettingsPage() {
  return (
    <main className="tomodachi-panel mx-auto w-full max-w-2xl space-y-6 p-6 sm:p-10">
      <nav className="text-sm font-medium text-tomodachi-blue">
        <Link className="hover:underline" to="/">
          ← Portfolio home
        </Link>
      </nav>
      <header>
        <h1 className="font-display text-3xl font-black text-tomo-heading sm:text-4xl">Settings</h1>
        <p className="mt-3 text-sm text-tomo-muted sm:text-base">
          Placeholder for preferences (theme, backups, imports). Wire this to real options if you extend the replica.
        </p>
      </header>
    </main>
  )
}
