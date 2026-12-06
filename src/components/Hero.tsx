import { profile } from '../data/profile'

export function Hero() {
  return (
    <section className="flex min-h-screen flex-col justify-center">
      {profile.openToWork && (
        <p className="mb-6 inline-flex w-fit items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">
          <span className="size-2 rounded-full bg-emerald-500" />
          Open to new roles
        </p>
      )}

      <h1 className="text-5xl font-bold tracking-tight">{profile.name}</h1>

      <p className="mt-3 text-2xl font-semibold text-slate-500">{profile.role}</p>

      <p className="mt-6 max-w-xl text-lg">{profile.tagline}</p>

      <p className="mt-2 text-sm text-slate-400">{profile.location}</p>

      <ul className="mt-8 flex flex-wrap gap-6">
        {profile.links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="font-medium underline-offset-4 hover:underline"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
