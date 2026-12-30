"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { REVIEW_GROUPS } from "@/data/review-list";

const MAX = 8;
const norm = (p: string) => p.replace(/\/+$/, "") + "/";

// 口コミ・評判ページの末尾に、/review/ の一覧で同じ分類のサービスを8件まで出す（2026-12-30）。
// 一覧で次に並ぶサービスから順に回して選ぶため、どのページにも同じ数だけ内部リンクが届く。
export default function RelatedReviews() {
  const here = norm(usePathname() ?? "/");
  const group = REVIEW_GROUPS.find((g) => g.items.some((i) => i.href === here));
  if (!group) return null;
  const at = group.items.findIndex((i) => i.href === here);
  const items = [...group.items.slice(at + 1), ...group.items.slice(0, at)].slice(0, MAX);
  if (items.length === 0) return null;
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-16" aria-label="同じ分類のサービスの口コミ・評判">
      <h2 className="text-lg font-bold text-navy mb-4">「{group.title}」のほかのサービスの口コミ・評判</h2>
      <ul className="grid sm:grid-cols-2 gap-3">
        {items.map((i) => (
          <li key={i.href}>
            <Link href={i.href} className="block rounded-xl border border-border bg-white px-4 py-3 hover:border-teal transition-colors">
              <span className="block text-sm font-bold text-teal">{i.name}の口コミ・評判</span>
              <span className="block text-xs text-text-secondary mt-0.5">{i.tag}</span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm">
        <Link href="/review/" className="text-teal underline">すべての転職サービスの一覧を見る</Link>
      </p>
    </section>
  );
}
