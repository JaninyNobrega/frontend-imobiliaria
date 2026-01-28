import Link from 'next/link'
import type { LucideIcon } from 'lucide-react'

type FeatureCardProps = {
  title: string
  description: string
  href: string
  icon: LucideIcon
  muted?: boolean // para cards “apagados”, como no Figma
}

export function FeatureCard({ title, description, href, icon: Icon, muted }: FeatureCardProps) {
  return (
    <Link
      href={href}
      className={[
  'block rounded-2xl border bg-white p-6 shadow-sm',
  'flex flex-col items-center text-center',
  'transition-all duration-200 ease-out',
  'hover:scale-[1.03] hover:shadow-lg hover:border-blue-200',
  muted ? 'text-slate-400 border-slate-200' : 'border-slate-200',
].join(' ')}



    >
      <div
        className={[
          'mb-5 flex h-12 w-12 items-center justify-center rounded-xl',
          muted
  ? 'border-slate-200 text-slate-400'
  : 'border-slate-200 hover:border-blue-400 hover:shadow-lg hover:scale-[1.02]',
'transition-all duration-200 ease-out',
        ].join(' ')}
      >
        <Icon size={22} />
      </div>

      <h3 className={['text-lg font-semibold', muted ? 'text-slate-400' : 'text-slate-900'].join(' ')}>
        {title}
      </h3>

      <p className={['mt-2 max-w-sm text-sm leading-relaxed', muted ? 'text-slate-400' : 'text-slate-600'].join(' ')}>
        {description}
      </p>
    </Link>
  )
}
