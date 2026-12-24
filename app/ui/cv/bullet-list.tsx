import type { Interest } from '@/app/lib/definitions';

export default function BulletList({ items }: { items: Interest[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 text-sm">
      {items.map((item) => (
        <li key={item.label}>
          {item.label}
          {item.detail && (
            <span className="block text-xs">{item.detail}</span>
          )}
        </li>
      ))}
    </ul>
  );
}
