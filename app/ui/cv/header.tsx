import Image from 'next/image';
import type { Profile } from '@/app/lib/definitions';

export default function Header({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center gap-6 py-6 md:flex-row">
      <Image
        src={profile.photo}
        width={160}
        height={160}
        priority
        className="h-32 w-32 shrink-0 rounded-full object-cover md:h-36 md:w-36"
        alt={`Photo de ${profile.name}`}
      />
      <div className="text-center md:text-left">
        <h1 className="text-3xl font-bold md:text-4xl">{profile.name}</h1>
        <p className="mt-1 text-lg text-neutral-400 print:text-black">{profile.title}</p>
      </div>
    </header>
  );
}
