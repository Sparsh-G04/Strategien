import Image from "next/image";

export interface Profile {
  id: string;
  name: string;
  sport: string;
  bio: string;
  photo: string;
}

interface ProfileCardProps {
  profile: Profile;
  /**
   * Photo shape:
   * - "square" (default): full-width square image across the card top.
   * - "oval": centered elliptical portrait.
   */
  shape?: "square" | "oval";
}

/** Trainer / mentor profile card (photo, name, sport, short bio). */
export default function ProfileCard({ profile, shape = "square" }: ProfileCardProps) {
  if (shape === "oval") {
    return (
      <article className="card p-5 text-center transition-transform hover:-translate-y-1">
        <div className="relative mx-auto h-36 w-36 overflow-hidden rounded-[50%]">
          <Image
            src={profile.photo}
            alt={`Photo of ${profile.name}`}
            fill
            sizes="128px"
            className="object-cover"
          />
        </div>
        <h3 className="mt-4 text-lg font-semibold text-content">{profile.name}</h3>
        <p className="text-sm font-medium text-accent-hover">{profile.sport}</p>
        <p className="mt-2 text-sm text-content-muted">{profile.bio}</p>
      </article>
    );
  }

  return (
    <article className="card overflow-hidden transition-transform hover:-translate-y-1">
      <div className="relative aspect-square w-full">
        <Image
          src={profile.photo}
          alt={`Photo of ${profile.name}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-content">{profile.name}</h3>
        <p className="text-sm font-medium text-accent-hover">{profile.sport}</p>
        <p className="mt-2 text-sm text-content-muted">{profile.bio}</p>
      </div>
    </article>
  );
}
