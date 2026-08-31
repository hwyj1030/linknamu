import { Avatar } from "@/components/Avatar";
import type { Profile } from "@/lib/types";

export function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center gap-3 text-center">
      <Avatar src={profile.avatarUrl} name={profile.name} />

      <div className="space-y-1">
        <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
          {profile.name}
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          @{profile.handle}
        </p>
      </div>

      <p className="max-w-xs text-balance text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 sm:max-w-sm">
        {profile.bio}
      </p>
    </header>
  );
}
