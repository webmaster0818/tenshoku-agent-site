import type { Metadata } from "next";
import Link from "next/link";
import TakeHomePage from "@/components/TakeHomePage";
import { calcTakeHome, man, pct, shareAbove, shareBand, marginalRate, yen } from "@/data/take-home";
import { BONUS_SOURCE, calcWithBonus } from "@/data/take-home-bonus";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/tedori-1900man/" },
  title: "年収1900万円の手取りは約1,243.9万円・月約103.6万円【2026年・令和8年の税制で試算】賞与の割合で変わる手取りも比較",
  description:
    "年収1900万円の手取りを令和8年の税制と保険料率で試算しました。独身・40歳未満・賞与なしで年約1,243.9万円、月約103.6万円です。賞与が300万・600万・900万円の場合の手取りの違いと、年収2000万円との差も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "年収1900万円の手取りは約1,243.9万円・月約103.6万円【2026年】",
    description: "賞与の割合で変わる社会保険料と手取りの差も試算しています。",
  },
};

const CHECKED = "2026年12月23日";
const link = "text-teal font-bold hover:underline";

const Y = 19000000;
const r = calcTakeHome(Y);
const o = calcTakeHome(Y, true);
const next = calcTakeHome(20000000);
const prev = calcTakeHome(18000000);
const PATTERN = [0, 3000000, 6000000, 9000000].map((b) => calcWithBonus((Y - b) / 12, b));
const p6 = PATTERN[2];

const faq = [
  { q: "年収1900万円の手取りは月いくらですか？", a: `賞与なしで年収を12等分した場合、40歳未満は月${man(r.netMonthly)}、40〜64歳は月${man(o.netMonthly)}が目安です（東京都・協会けんぽ・独身・当サイト試算）。年収のうち600万円が賞与の場合、賞与を除いた毎月の手取りは${man(p6.payNet)}です。` },
  { q: "年収1900万円の所得税率は何%ですか？", a: `この試算では課税所得が${yen(r.taxable)}となり、900万円以上1,800万円未満の税率${marginalRate(r.taxable)}%の区分です（国税庁 No.2260）。所得税（復興特別所得税を含む）は年${yen(r.incomeTax)}、住民税は年${yen(r.residentTax)}です。` },
  { q: "年収1900万円の人はどのくらいいますか？", a: `国税庁「令和7年分 民間給与実態統計調査」では、1年を通じて勤務した給与所得者のうち、年収1,500万円超2,000万円以下の人は${shareBand(11)}、1,500万円を超える人は${shareAbove(1500)}です（当サイトで構成割合を計算）。1,900万円だけの人数は公表されていません。` },
  { q: "年収1900万円と2000万円の手取りの差はいくらですか？", a: `賞与なしの試算では、年収2000万円の手取りは${man(next.net)}で、1900万円との差は${man(next.net - r.net)}です。増えた100万円のうち、手元に残るのは約${Math.round(((next.net - r.net) / 1000000) * 100)}%です。` },
];

export default function Page() {
  return (
    <TakeHomePage
      path="/knowledge/tedori-1900man/"
      annual={Y}
      crumb="年収1900万円の手取り"
      h1="年収1900万円の手取りは約1,243.9万円・月約103.6万円【2026年】"
      lead={
        <>
          <p>
            年収1900万円の手取りは、<strong>40歳未満で年{man(r.net)}（月{man(r.netMonthly)}）</strong>、40〜64歳で年{man(o.net)}が目安です（賞与なし）。
            税金と社会保険料は合わせて{man(Y - r.net)}で、手取りの割合は{pct(r.rate)}です。
          </p>
          <p className="mt-2">
            賞与を含む給与体系では社会保険料の計算が変わり、同じ年収1900万円でも年間の手取りが最大で約{Math.floor((PATTERN[0].net - Math.min(...PATTERN.map((x) => x.net))) / 10000)}万円少なくなります。
          </p>
        </>
      }
      compareHeading="年収1700万〜2100万円の手取り比較"
      compare={[17000000, 18000000, 19000000, 20000000, 21000000]}
      compareNote={
        <p>
          年収1800万円から1900万円に上がると、手取りは{man(r.net - prev.net)}増えます。健康保険・厚生年金の保険料が上限に達しているため、増えた分にかかるのは所得税・住民税と雇用保険料です（賞与なし・当サイト試算）。
        </p>
      }
      faq={faq}
      related={[
        { href: "/knowledge/tedori-1800man/", label: "年収1800万円の手取り" },
        { href: "/knowledge/tedori-2000man/", label: "年収2000万円の手取り" },
        { href: "/knowledge/tedori-1700man/", label: "年収1700万円の手取り" },
        { href: "/knowledge/nenshu-2000man-shokugyo/", label: "年収2000万円の職業" },
        { href: "/knowledge/tedori-hayamihyo/", label: "年収別の手取り早見表" },
        { href: "/type/high-class/", label: "ハイクラス向けの転職エージェント" },
      ]}
    >
      <h2>賞与の割合で変わる年収1900万円の手取り</h2>
      <p>年収1900万円を月給と賞与に分けた場合の手取りを、賞与の総額ごとに試算しました。</p>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem] rounded-tl-lg">賞与の総額（年2回）</th>
<th className="p-3 text-right">額面の月給</th>
<th className="p-3 text-right">社会保険料（年額）</th>
<th className="p-3 text-right">手取り（年額）</th>
<th className="p-3 text-right rounded-tr-lg">毎月の手取り（賞与を除く）</th>
</tr>
</thead>
<tbody>
{PATTERN.map((x) => (
<tr key={x.bonus} className="border-b border-gray-100">
<td className="p-3">{x.bonus === 0 ? "なし" : `${x.bonus / 10000}万円`}</td>
<td className="p-3 text-right whitespace-nowrap">{man(x.monthly)}</td>
<td className="p-3 text-right whitespace-nowrap">{man(x.social)}</td>
<td className="p-3 text-right whitespace-nowrap font-bold text-navy">{man(x.net)}</td>
<td className="p-3 text-right whitespace-nowrap">{man(x.payNet)}</td>
</tr>
))}
</tbody>
</table>
</div>

      <p className="text-xs text-text-muted mb-4">
        ※当サイト試算（東京都・協会けんぽ・独身・40歳未満・賞与は年2回均等）。所得税は年額を月給と賞与の割合で振り分け、住民税は同じ年収が続いた場合の額を12等分しています。
      </p>
      <p className="mb-10">
        賞与がある場合に手取りが減るのは、毎月の給与とは別に、賞与にも社会保険料がかかるためです。厚生年金の標準賞与額は1か月150万円、健康保険は年度の累計573万円が上限です（日本年金機構）。
        月給だけで1900万円を受け取る場合、厚生年金の保険料は月65万円の標準報酬月額で頭打ちになりますが、賞与が300万円（150万円を2回）あると、その全額に厚生年金の保険料がかかります。
        賞与が900万円になると、賞与の上限を超える部分に保険料がかからず、月給の健康保険料も下がるため、手取りの差は縮まります。
      </p>
      <p className="mb-10">
        納めた厚生年金の保険料は将来の年金額に反映されるため、手取りが少ない給与体系が必ずしも不利とは限りません。年俸の提示を比べるときは、年収の総額に加えて、賞与の割合と業績による変動の幅を確認してください。
      </p>

      <h2>年収1900万円から2000万円に上がるときの確認点</h2>
      <p className="mb-10">
        年収2000万円の手取りは{man(next.net)}で、1900万円との差は{man(next.net - r.net)}です。課税所得はどちらも1,800万円未満のため、所得税率は33%のままで、税率40%の区分には入りません（賞与なし・当サイト試算）。
        給与の年間収入が2,000万円を超えると年末調整の対象外となり、確定申告が必要です。該当する制度は<Link href="/knowledge/tedori-2000man/" className={link}>年収2000万円の手取り</Link>に、所得税率が40%になる年収の目安は<Link href="/knowledge/tedori-1800man/" className={link}>年収1800万円の手取り</Link>に掲載しています。
      </p>
<p className="text-xs text-text-muted mb-10">出典（このページで追加した資料・{CHECKED}確認）：<a href={BONUS_SOURCE.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{BONUS_SOURCE.label}</a></p>
    </TakeHomePage>
  );
}
