import { LinkList } from "@/components/LinkList";
import { ProfileHeader } from "@/components/ProfileHeader";
import { links, profile } from "@/lib/profile";

export default function Home() {
  return (
    <div className="flex flex-1 justify-center bg-zinc-50 px-5 py-12 dark:bg-black sm:py-16">
      <main className="flex w-full max-w-sm flex-col gap-8">
        <ProfileHeader profile={profile} />
        <LinkList links={links} />
      </main>
    </div>
  );
}
