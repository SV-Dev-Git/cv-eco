import type { Experience } from '@/app/lib/definitions';
import Tags from '@/app/ui/cv/tags';

export default function Experiences({ experiences }: { experiences: Experience[] }) {
  return (
    <ol className="divide-y divide-neutral-800 print:divide-neutral-300">
      {experiences.map((exp) => (
        <li key={exp.id} className="py-4 first:pt-0 last:pb-0">
          <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
            <h3 className="font-semibold">{exp.role}</h3>
            <span className="text-sm">{exp.period}</span>
          </div>
          <p className="text-sm font-medium">{exp.company}</p>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm">
            {exp.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
          <Tags tags={exp.tags} />
        </li>
      ))}
    </ol>
  );
}
