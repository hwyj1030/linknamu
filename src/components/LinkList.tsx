import { LinkCard } from "@/components/LinkCard";
import type { LinkItem } from "@/lib/types";

export function LinkList({ links }: { links: LinkItem[] }) {
  if (links.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-black/10 p-8 text-center text-sm text-zinc-500 dark:border-white/15 dark:text-zinc-400">
        아직 등록된 링크가 없습니다.
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard link={link} />
        </li>
      ))}
    </ul>
  );
}
