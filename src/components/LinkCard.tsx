import { Icon } from "@/components/Icon";
import type { LinkItem } from "@/lib/types";

const numberFormat = new Intl.NumberFormat("ko-KR");

export function LinkCard({ link }: { link: LinkItem }) {
  const isExternal = link.url.startsWith("http");

  return (
    <a
      href={link.url}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className="group flex items-center gap-3 rounded-2xl border border-black/[.08] bg-white/80 p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-black/15 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 active:translate-y-0 dark:border-white/10 dark:bg-white/[.04] dark:hover:border-white/20"
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-zinc-700 transition-colors group-hover:bg-emerald-50 group-hover:text-emerald-700 dark:bg-white/[.06] dark:text-zinc-200 dark:group-hover:bg-emerald-500/15 dark:group-hover:text-emerald-300">
        <Icon name={link.icon} className="size-5" />
      </span>

      <span className="min-w-0 flex-1">
        <span className="block truncate font-medium">{link.title}</span>
        {link.description && (
          <span className="mt-0.5 block truncate text-xs text-zinc-500 dark:text-zinc-400">
            {link.description}
          </span>
        )}
      </span>

      {link.clicks !== undefined && (
        <span className="shrink-0 text-xs tabular-nums text-zinc-400 dark:text-zinc-500">
          {numberFormat.format(link.clicks)}
          <span className="sr-only"> 회 클릭됨</span>
        </span>
      )}
    </a>
  );
}
