import type { Education as EducationType } from '@/app/lib/definitions';

export default function Education({ education }: { education: EducationType[] }) {
  return (
    <ol className="divide-y divide-neutral-800 print:divide-neutral-300">
      {education.map((edu) => (
        <li key={edu.id} className="py-4 first:pt-0 last:pb-0">
          <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
            <h3 className="font-semibold">{edu.degree}</h3>
            <span className="shrink-0 text-sm">{edu.period}</span>
          </div>
          <p className="text-sm">{edu.school}</p>
          {edu.details && (
            <p className="text-sm">{edu.details}</p>
          )}
        </li>
      ))}
    </ol>
  );
}
