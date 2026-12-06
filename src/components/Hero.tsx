import { profile } from '../data/profile'

export function Hero() {
  return (
    <section id="top" className="flex min-h-[calc(100svh-4rem)] flex-col justify-center py-16">
      {profile.openToWork && (
        <p className="mb-6 inline-flex w-fit items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
          <span className="size-2 rounded-full bg-emerald-500" />
          Open to new roles
        </p>
      )}

      <h1 className="text-5xl font-bold tracking-tight">{profile.name}</h1>

      <p className="mt-3 text-2xl font-semibold text-subtle">{profile.role}</p>

      <p className="mt-6 max-w-xl text-lg">{profile.tagline}</p>

      <p className="mt-2 text-sm text-subtle">{profile.location}</p>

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

      <dl className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {profile.stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse rounded-lg bg-surface p-4">
            <dt className="text-sm text-subtle">{stat.label}</dt>
            <dd className="text-2xl font-bold">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
