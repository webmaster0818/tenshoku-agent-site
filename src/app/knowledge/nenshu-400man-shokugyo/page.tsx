import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { SHOKUSHU, SHOKUSHU_CHECKED, SHOKUSHU_SOURCES, shokushuAnnual } from "@/data/shokushu-r7";
import { NTA_R7, shareAbove, shareBand } from "@/data/take-home";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/nenshu-400man-shokugyo/" },
  title: "年収400万円台の職業は46職種【令和7年 賃金構造基本統計調査】一般事務・看護師・保育士など働く人の約3割",
  description:
    "厚生労働省「令和7年 賃金構造基本統計調査」の144職種から、平均年収が400万円台の職業を当サイトで算出しました。400万〜500万円は46職種で、働く人の約3割です。350万〜400万円の職種と25〜29歳で400万円に届く職種も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "年収400万円台の職業は46職種【令和7年 賃金構造基本統計調査】",
    description: "賃金構造基本統計調査の職種別データから、平均年収400万円台の職業と、400万円に近い職種・年齢別の到達状況を算出しています。",
  },
};

const CHECKED = "2026年12月11日";
const LINE = 400;

const f1 = (v: number) => `約${v.toLocaleString("ja-JP", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}万円`;
const ppl = (w: number) => `${(w * 10).toLocaleString("ja-JP")}人`;
const p1 = (r: number) => `${(r * 100).toFixed(1)}%`;

const ROWS = SHOKUSHU.map((x) => ({
  k: x.k,
  age: x.age,
  w: x.w,
  y: shokushuAnnual(x.t[0], x.t[1]),
  y2529: x.a2529 ? shokushuAnnual(x.a2529[0], x.a2529[1]) : null,
  w2529: x.a2529 ? x.a2529[2] : 0,
  y4549: x.a4549 ? shokushuAnnual(x.a4549[0], x.a4549[1]) : null,
  w4549: x.a4549 ? x.a4549[2] : 0,
})).sort((a, b) => b.y - a.y);

// 平均年収400万円以上500万円未満の職種（年収400万円台）
const BAND = ROWS.filter((x) => x.y >= LINE && x.y < 500);
const OVER = ROWS.filter((x) => x.y >= LINE);
const NEAR = ROWS.filter((x) => x.y >= 350 && x.y < LINE);
const UNDER350 = ROWS.filter((x) => x.y < 350).length;
const W_ALL = ROWS.reduce((s, x) => s + x.w, 0);
const W_BAND = BAND.reduce((s, x) => s + x.w, 0);
const W_OVER = OVER.reduce((s, x) => s + x.w, 0);
const BAND_BY_WORKERS = [...BAND].sort((a, b) => b.w - a.w).slice(0, 5);
const OVER_2529_COUNT = ROWS.filter((x) => x.y2529 !== null && x.y2529 >= LINE).length;
// 全年齢の平均では400万円未満だが、45〜49歳の平均で400万円以上になる職種（45〜49歳の推計労働者数100人以上）
const OVER_4549_ONLY = ROWS.filter((x) => x.y < LINE && x.y4549 !== null && x.y4549 >= LINE && x.w4549 >= 10).sort((a, b) => (b.y4549 ?? 0) - (a.y4549 ?? 0));
// 全年齢の平均は400万円台だが、25〜29歳の平均ですでに400万円以上（25〜29歳の推計労働者数100人以上）
const BAND_EARLY = BAND.filter((x) => x.y2529 !== null && x.y2529 >= LINE && x.w2529 >= 10).sort((a, b) => (b.y2529 ?? 0) - (a.y2529 ?? 0));
const BAND_300_400 = NTA_R7.bands[3].n;
const BAND_400_500 = NTA_R7.bands[4].n;

const faq = [
  {
    q: "平均年収が400万円台の職業はいくつありますか？",
    a: `厚生労働省「令和7年 賃金構造基本統計調査」の職種（小分類）144職種のうち、平均年収（所定内給与額×12か月＋年間賞与・男女計）が400万円以上500万円未満の職業は${BAND.length}職種です（当サイト計算）。400万円以上の職種は合わせて${OVER.length}職種です。`,
  },
  {
    q: "年収400万円台の職業で働く人が多いのはどの職種ですか？",
    a: `推計労働者数が多いのは、${BAND_BY_WORKERS.map((x) => `${x.k}（${ppl(x.w)}）`).join("、")}です。${BAND.length}職種で働く人は合わせて推計${ppl(W_BAND)}で、144職種全体の${p1(W_BAND / W_ALL)}にあたります（当サイト計算）。`,
  },
  {
    q: "20代で年収400万円に届く職業はありますか？",
    a: `25〜29歳の平均で400万円以上になる職種は${OVER_2529_COUNT}職種です（当サイト計算）。全年齢の平均が400万円台の職種のうち、25〜29歳の平均ですでに400万円以上の職種は${BAND_EARLY.length}職種あります（25〜29歳の推計労働者数100人以上）。`,
  },
  {
    q: "年収400万円台の会社員はどのくらいいますか？",
    a: `国税庁「令和7年分 民間給与実態統計調査」第16表では、1年を通じて勤務した給与所得者${(NTA_R7.total / 10).toLocaleString("ja-JP")}万人のうち、400万円超500万円以下の人は約${Math.round(BAND_400_500 / 10).toLocaleString("ja-JP")}万人（${shareBand(4)}）です。400万円超の人は${shareAbove(400)}です。パート・アルバイトを含む全体の値です。`,
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  ...SHOKUSHU_SOURCES,
  { label: "国税庁 令和7年分 民間給与実態統計調査（第16表 給与階級別給与所得者数・構成割合）", url: "https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/pdf/2025_001.pdf" },
];

const th = "p-3 text-right";
const link = "text-teal font-bold hover:underline";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "年収400万円の職業" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            年収400万円台の職業は{BAND.length}職種【令和7年 賃金構造基本統計調査】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: `${BAND.length}職種`, l: "平均年収400万〜500万円（144職種中）" },
              { v: p1(W_BAND / W_ALL), l: "400万円台の職種で働く人の割合" },
              { v: `${OVER_2529_COUNT}職種`, l: "25〜29歳の平均で400万円以上" },
              { v: shareBand(4), l: "年収400万円超500万円以下の給与所得者" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            厚生労働省「令和7年 賃金構造基本統計調査」の職種（小分類）144職種のうち、平均年収が400万円以上500万円未満の職業は<strong>{BAND.length}職種</strong>です（一般労働者・男女計・当サイト計算）。
            一般事務・営業事務・看護師・保育士・トラック運転手・製造の組立工など、働く人の多い職種が集まっており、144職種で働く人の<strong>{p1(W_BAND / W_ALL)}</strong>がこの範囲の職種に就いています。
            400万円以上の職種は合わせて{OVER.length}職種（働く人の{p1(W_OVER / W_ALL)}）です。
          </p>
          <p className="text-xs text-text-muted mt-3">
            算出方法：所定内給与額（令和7年6月分）×12か月＋年間賞与その他特別給与額（令和6年の1年間）。残業代などの超過労働給与は含みません。
            賃金構造基本統計調査の値は{SHOKUSHU_CHECKED}にe-Statで取得し、年収は当サイトで計算しています（ページ作成日：{CHECKED}）。
          </p>
        </div>

        <h2>平均年収400万円台の{BAND.length}職種</h2>
        <p className="mb-4">年収の高い順です。500万円以上の職種は<Link href="/knowledge/nenshu-500man-shokugyo/" className={link}>年収500万円の職業</Link>に掲載しています。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職種（統計上の名称）</th>
                <th className={th}>平均年齢</th>
                <th className={th}>労働者数</th>
                <th className={th}>年収（全年齢）</th>
                <th className="p-3 text-right rounded-tr-lg">年収（25〜29歳）</th>
              </tr>
            </thead>
            <tbody>
              {BAND.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.age}歳</td>
                  <td className="p-3 text-right whitespace-nowrap">{ppl(x.w)}</td>
                  <td className="p-3 text-right whitespace-nowrap font-bold text-navy">{f1(x.y)}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.y2529 !== null ? f1(x.y2529) : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※e-Stat 令和7年 賃金構造基本統計調査 職種 第1表・第5表（男女計・産業計・企業規模10人以上）。労働者数は十人単位の公表値を10倍した推計人数です。年齢階級別の値は人数が少ないほど振れが大きくなります。
        </p>
        <p className="mb-10">
          働く人が多いのは{BAND_BY_WORKERS.map((x) => `${x.k}（${ppl(x.w)}）`).join("、")}です。
          年収400万円台は、事務職・医療福祉職・運輸職・製造職の平均が多く集まる水準です。
        </p>

        <h2>平均年収350万〜400万円の{NEAR.length}職種</h2>
        <p>400万円にあと一歩の職種です。45〜49歳の平均もあわせて掲載しています。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職種（統計上の名称）</th>
                <th className={th}>平均年齢</th>
                <th className={th}>年収（全年齢）</th>
                <th className="p-3 text-right rounded-tr-lg">年収（45〜49歳）</th>
              </tr>
            </thead>
            <tbody>
              {NEAR.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.age}歳</td>
                  <td className="p-3 text-right whitespace-nowrap font-bold text-navy">{f1(x.y)}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.y4549 !== null ? f1(x.y4549) : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※職種 第1表・第5表（男女計・産業計・企業規模10人以上）。</p>
        <p className="mb-10">
          全年齢の平均が350万円未満の職種は{UNDER350}職種です。全年齢の平均では400万円未満でも、45〜49歳の平均では400万円以上になる職種が{OVER_4549_ONLY.length}職種あります（45〜49歳の推計労働者数100人以上）：
          {OVER_4549_ONLY.map((x) => `${x.k}（${f1(x.y4549 ?? 0)}）`).join("、")}。
        </p>

        <h2>20代後半で400万円に届く職種</h2>
        <p className="mb-4">
          全年齢の平均が400万円台の職種のうち、25〜29歳の平均ですでに400万円以上になる職種は{BAND_EARLY.length}職種です（25〜29歳の推計労働者数100人以上・当サイト計算）。
          若いうちから年収の差が小さい職種で、看護師などの資格職や事務職が含まれます。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職種（統計上の名称）</th>
                <th className={th}>年収（25〜29歳）</th>
                <th className={th}>年収（全年齢）</th>
                <th className="p-3 text-right rounded-tr-lg">25〜29歳の労働者数</th>
              </tr>
            </thead>
            <tbody>
              {BAND_EARLY.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap font-bold text-navy">{f1(x.y2529 ?? 0)}</td>
                  <td className="p-3 text-right whitespace-nowrap">{f1(x.y)}</td>
                  <td className="p-3 text-right whitespace-nowrap">{ppl(x.w2529)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          ※職種 第5表（男女計・産業計・企業規模10人以上）。25〜29歳の賞与は前年に在籍していた人の支給額のため、入社1〜2年目の人は実際より少なく出ることがあります。
        </p>

        <h2>年収400万円台の人の割合</h2>
        <p className="mb-4">
          国税庁「令和7年分 民間給与実態統計調査」第16表では、1年を通じて勤務した給与所得者{(NTA_R7.total / 10).toLocaleString("ja-JP")}万人のうち、400万円超500万円以下の人は約{Math.round(BAND_400_500 / 10).toLocaleString("ja-JP")}万人（{shareBand(4)}）、300万円超400万円以下の人は約{Math.round(BAND_300_400 / 10).toLocaleString("ja-JP")}万人（{shareBand(3)}）です。
          400万円超の人は{shareAbove(400)}、平均給与は{NTA_R7.average}です。この統計にはパート・アルバイトも含まれるため、正社員だけで見た割合とは異なります。
        </p>
        <p className="mb-10">
          年収400万円の手取りは<Link href="/knowledge/tedori-400man/" className={link}>年収400万円の手取り</Link>、144職種すべての順位は<Link href="/knowledge/shokugyo-nenshu-ranking/" className={link}>職業別の年収ランキング</Link>に掲載しています。
        </p>

        <h2>統計を読むときの注意</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "職業の平均であり、個人の年収ではない", d: "同じ職種でも年齢・経験・勤務先の規模・地域で年収は大きく異なります。平均が400万円台の職種でも、全員がその範囲に入るわけではありません。" },
            { t: "残業代は含まない", d: "所定内給与額と賞与から計算しているため、運輸・製造など残業の多い職種では実際の年収がこの値より高くなることがあります。" },
            { t: "対象は常用労働者10人以上の事業所の一般労働者", d: "短時間労働者・個人事業主・フリーランスは含まれません。年間賞与は令和6年1年間の支給額です。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

        <h2>よくある質問</h2>
        <div className="space-y-4 mb-10">
          {faq.map((x) => (
            <div key={x.q} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">Q. {x.q}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.a}</p>
            </div>
          ))}
        </div>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/knowledge/tedori-400man/" className={link}>年収400万円の手取り</Link></li>
          <li><Link href="/knowledge/nenshu-500man-shokugyo/" className={link}>年収500万円の職業</Link></li>
          <li><Link href="/knowledge/nenshu-600man-shokugyo/" className={link}>年収600万円の職業</Link></li>
          <li><Link href="/knowledge/shokugyo-nenshu-ranking/" className={link}>職業別の年収ランキング</Link></li>
          <li><Link href="/knowledge/gesshu-44man-tedori/" className={link}>月収44万円の手取り</Link></li>
          <li><Link href="/compare/salary-up/" className={link}>転職エージェント各社の年収アップ実績の比較</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">賃金構造基本統計調査は{SHOKUSHU_CHECKED}、国税庁の統計は2026年12月1日に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
