import { profile } from './data/profile'

function App() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6">
      <h1 className="text-5xl font-bold tracking-tight">{profile.name}</h1>

      <p className="mt-3 text-2xl font-semibold text-slate-500">{profile.role}</p>

      <p className="mt-6 text-lg">{profile.tagline}</p>

      <p className="mt-2 text-sm text-slate-400">{profile.location}</p>
    </main>
  )
}

export default App
