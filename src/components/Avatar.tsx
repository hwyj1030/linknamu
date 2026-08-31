import Image from "next/image";

/** 이름에서 이니셜 추출: 한글은 첫 글자, 영문은 최대 두 단어의 앞글자 */
function initialsOf(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "?";
  if (/[가-힣]/.test(words[0])) return words[0].slice(0, 1);
  return words
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export function Avatar({
  src,
  name,
  size = 96,
}: {
  src: string | null;
  name: string;
  size?: number;
}) {
  const ring =
    "rounded-full ring-1 ring-black/10 shadow-sm dark:ring-white/15";

  if (src) {
    return (
      <Image
        src={src}
        alt={`${name} 프로필 사진`}
        width={size}
        height={size}
        priority
        className={`${ring} object-cover`}
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      style={{ width: size, height: size, fontSize: size * 0.36 }}
      className={`${ring} flex items-center justify-center bg-gradient-to-br from-emerald-400 to-teal-600 font-semibold text-white select-none`}
    >
      {initialsOf(name)}
    </div>
  );
}
