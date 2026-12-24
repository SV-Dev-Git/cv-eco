import type { SkillGroup } from '@/app/lib/definitions';
import Tags from '@/app/ui/cv/tags';

export default function Skills({ groups }: { groups: SkillGroup[] }) {
  return (
    <div className="space-y-4">
      {groups.map((group) => (
        <div key={group.id}>
          <h3 className="text-sm font-semibold">{group.label}</h3>
          <Tags tags={group.skills} />
        </div>
      ))}
    </div>
  );
}
