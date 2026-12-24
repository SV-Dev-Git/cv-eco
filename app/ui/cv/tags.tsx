export default function Tags({ tags }: { tags: string[] }) {
  if (tags.length === 0) return null;
  return (
    <ul className="mt-2 flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full border border-neutral-600 px-3 py-1 text-xs"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}
