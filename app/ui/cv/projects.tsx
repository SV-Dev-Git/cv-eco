import type { Project } from '@/app/lib/definitions';
import Tags from '@/app/ui/cv/tags';

export default function Projects({ projects }: { projects: Project[] }) {
  return (
    <ul className="divide-y divide-neutral-800 print:divide-neutral-300">
      {projects.map((project) => (
        <li key={project.id} className="py-4 first:pt-0 last:pb-0">
          <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
            <h3 className="font-semibold">{project.name}</h3>
            <span className="shrink-0 text-sm">{project.period}</span>
          </div>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm">
            {project.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
          <Tags tags={project.tags} />
        </li>
      ))}
    </ul>
  );
}
