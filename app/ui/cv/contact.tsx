import type { Profile } from '@/app/lib/definitions';

export default function Contact({ profile }: { profile: Profile }) {
  const items = [
    { label: 'E-mail', value: profile.email, href: `mailto:${profile.email}` },
    { label: 'Téléphone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
    { label: 'Localisation', value: profile.location },
  ];

  return (
    <dl className="space-y-2 text-sm">
      {items.map((item) => (
        <div key={item.label} className="flex justify-between gap-4">
          <dt>{item.label}</dt>
          <dd className="break-all text-right">
            {item.href ? (
              <a href={item.href} className="underline">
                {item.value}
              </a>
            ) : (
              item.value
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
