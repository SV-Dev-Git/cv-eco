import type { Language } from '@/app/lib/definitions';

export default function Languages({ languages }: { languages: Language[] }) {
  return (
    <dl className="space-y-2 text-sm">
      {languages.map((lang) => (
        <div key={lang.name} className="flex justify-between gap-4">
          <dt>{lang.name}</dt>
          <dd>{lang.level}</dd>
        </div>
      ))}
    </dl>
  );
}
