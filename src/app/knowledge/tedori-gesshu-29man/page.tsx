import type { Metadata } from "next";
import Link from "next/link";
import TakeHomePage from "@/components/TakeHomePage";
import { calcTakeHome, man, shareAbove, shareBand, yen } from "@/data/take-home";
import { BONUS_SOURCE, calcWithBonus, monthlyForNet } from "@/data/take-home-bonus";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/tedori-gesshu-29man/" },
  title: "手取り29万円の年収は約439.2万円・賞与4か月分なら約611.2万円｜額面は月約36.6万円から【2026年・令和8年の税制で試算】",
  description:
    "毎月の手取りが29万円になる年収を令和8年の税制と保険料率で逆算しました。賞与なしは年収約439.2万円（額面月36.6万円）、賞与が年4か月分ある場合は約611.2万円です。賞与の月数別の早見表と、40歳以上の場合の目安も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "手取り29万円の年収は約439.2万円・賞与4か月分なら約611.2万円【2026年】",
    description: "賞与の月数別に、手取り29万円になる額面の月給と年収を逆算しています。",
  },
};

const CHECKED = "2026年12月23日";
const link = "text-teal font-bold hover:underline";

const MONTHLY = 366000;
const r = calcTakeHome(MONTHLY * 12);
const o = calcTakeHome(369000 * 12, true);
const BONUS = [0, 2, 3, 4, 5].map((k) => ({ k, b: monthlyForNet(290000, k) }));
const b4 = BONUS[3].b;
// 同じ年収439.2万円で、賞与4か月分を含む場合（年収を16か月で割った月給）
const same = calcWithBonus((MONTHLY * 12) / 16, ((MONTHLY * 12) / 16) * 4);

const faq = [
  { q: "手取り29万円の年収はいくらですか？", a: `賞与なしの場合、額面の月給${yen(MONTHLY)}、年収${yen(MONTHLY * 12)}が目安です。このとき手取りは月${yen(r.netMonthly)}です。毎月の手取りが29万円で賞与が年4か月分ある場合、年収は${man(b4.annual)}になります（東京都・協会けんぽ・独身・40歳未満・当サイト試算）。` },
  { q: "手取り29万円から引かれているものは何ですか？", a: `額面月給${yen(MONTHLY)}の場合、月あたりで健康保険料（子ども・子育て支援金を含む）${yen(r.health / 12)}、厚生年金保険料${yen(r.pension / 12)}、雇用保険料${yen(r.employment / 12)}、所得税${yen(r.incomeTax / 12)}、住民税${yen(r.residentTax / 12)}が差し引かれます（当サイト試算・所得税は年額を12等分）。` },
  { q: "40歳以上で手取り29万円にするには額面がいくら必要ですか？", a: `40歳から介護保険料が加わるため、額面月給369,000円（年収4,428,000円）が目安です。このときの手取りは月${yen(o.netMonthly)}です（賞与なし・当サイト試算）。` },
  { q: "手取り29万円の年収は高いほうですか？", a: `賞与なしの年収439.2万円は、国税庁「令和7年分 民間給与実態統計調査」の平均給与487万円を下回ります。同調査で年収400万円を超える人は${shareAbove(400)}、400万円超500万円以下の人は${shareBand(4)}です。賞与が年4か月分ある場合の年収${man(b4.annual)}は、平均給与を上回ります。` },
];

export default function Page() {
  return (
    <TakeHomePage
      path="/knowledge/tedori-gesshu-29man/"
      annual={MONTHLY * 12}
      crumb="手取り29万円の年収"
      h1="手取り29万円の年収は約439.2万円・賞与4か月分なら約611.2万円【2026年】"
      lead={
        <>
          <p>
            毎月の手取りが29万円の人の年収は、<strong>賞与なしで{man(MONTHLY * 12)}（額面は月{man(MONTHLY)}）、賞与が年4か月分ある場合で{man(b4.annual)}</strong>が目安です（40歳未満）。
          </p>
          <p className="mt-2">
            同じ「手取り29万円」でも、賞与の有無で年収は170万円以上変わります。求人票の年収と比べるときは、賞与が何か月分含まれているかを先に確認してください。上の4つの数値と次の内訳は、賞与なしの場合です。
          </p>
        </>
      }
      compareHeading="手取り27万〜31万円に必要な額面（早見表・賞与なし）"
      compare={[341000, 355000, 366000, 380000, 392000].map((m) => m * 12)}
      compareNote={
        <p>
          上の表は、手取り27万・28万・29万・30万・31万円以上になる最小の額面月給（1,000円刻み）を年収に換算したものです。
          額面の月給はそれぞれ34.1万・35.5万・36.6万・38.0万・39.2万円です（当サイト試算・40歳未満）。
        </p>
      }
      faq={faq}
      related={[
        { href: "/knowledge/tedori-gesshu-30man/", label: "手取り30万円の額面" },
        { href: "/knowledge/tedori-gesshu-27man/", label: "手取り27万円の額面" },
        { href: "/knowledge/gesshu-36man-tedori/", label: "月収36万円の手取り" },
        { href: "/knowledge/gesshu-37man-tedori/", label: "月収37万円の手取り" },
        { href: "/knowledge/tedori-hayamihyo/", label: "年収別の手取り早見表" },
        { href: "/compare/salary-up/", label: "転職エージェントの年収アップ実績の比較" },
      ]}
    >
      <h2>賞与の月数別に見た手取り29万円の年収</h2>
      <p>毎月の手取りが29万円以上になる額面の月給と年収を、賞与の支給月数ごとに逆算しました。</p>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem] rounded-tl-lg">賞与（年間）</th>
<th className="p-3 text-right">額面の月給</th>
<th className="p-3 text-right">年収</th>
<th className="p-3 text-right rounded-tr-lg">年間の手取り（賞与込み）</th>
</tr>
</thead>
<tbody>
{BONUS.map((x) => (
<tr key={x.k} className="border-b border-gray-100">
<td className="p-3">{x.k === 0 ? "なし" : `${x.k}か月分`}</td>
<td className="p-3 text-right whitespace-nowrap">{yen(x.b.monthly)}</td>
<td className="p-3 text-right whitespace-nowrap font-bold text-navy">{man(x.b.annual)}</td>
<td className="p-3 text-right whitespace-nowrap">{man(x.b.net)}</td>
</tr>
))}
</tbody>
</table>
</div>

      <p className="text-xs text-text-muted mb-4">
        ※当サイト試算（1,000円刻み・東京都・協会けんぽ・独身・40歳未満・賞与は年2回均等）。所得税は年額を月給と賞与の割合で振り分け、住民税は同じ年収が続いた場合の額を12等分しています。実際の給与明細では、源泉徴収の方法により月ごとの所得税が変わります。
      </p>
      <p className="mb-10">
        賞与が増えると、毎月の手取りが同じでも必要な額面の月給が上がります。賞与を含む年収に応じて所得税と住民税が増え、その一部が毎月の給与から差し引かれるためです。
        賞与なしでは額面{yen(MONTHLY)}で足りますが、賞与が年4か月分ある場合は{yen(b4.monthly)}が必要です。
      </p>

      <h2>年収439.2万円の求人でも、賞与込みなら毎月の手取りは29万円に届かない</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[7rem] rounded-tl-lg">年収439.2万円の内訳</th>
<th className="p-3 text-right">額面の月給</th>
<th className="p-3 text-right">毎月の手取り</th>
<th className="p-3 text-right rounded-tr-lg">年間の手取り</th>
</tr>
</thead>
<tbody>
<tr className="border-b border-gray-100"><td className="p-3">賞与なし（12等分）</td><td className="p-3 text-right whitespace-nowrap">{yen(MONTHLY)}</td><td className="p-3 text-right whitespace-nowrap">{man(r.netMonthly)}</td><td className="p-3 text-right whitespace-nowrap">{man(r.net)}</td></tr>
<tr className="border-b border-gray-100"><td className="p-3">賞与4か月分を含む（16等分）</td><td className="p-3 text-right whitespace-nowrap">{yen(same.monthly)}</td><td className="p-3 text-right whitespace-nowrap">{man(same.payNet)}</td><td className="p-3 text-right whitespace-nowrap">{man(same.net)}</td></tr>
</tbody>
</table>
</div>

      <p className="text-xs text-text-muted mb-4">※当サイト試算。前提は上の表と同じです。</p>
      <p className="mb-10">
        求人票の「年収439万円」に賞与4か月分が含まれていると、額面の月給は{yen(same.monthly)}で、毎月の手取りは{man(same.payNet)}です。賞与なしの場合との差は月{man(r.netMonthly - same.payNet)}になります。
        家賃や生活費を毎月の手取りから払う場合は、年収の総額ではなく月給の額面で比べるほうが、入社後の家計を見積もりやすくなります。転職の初年度は賞与が満額にならないこともあるため、面接や内定時に初年度の賞与の扱いを確認してください。
        年収の交渉を任せたい場合は<Link href="/knowledge/how-to-choose/" className={link}>転職エージェントの選び方</Link>を参考にしてください。
      </p>
<p className="text-xs text-text-muted mb-10">出典（このページで追加した資料・{CHECKED}確認）：<a href={BONUS_SOURCE.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{BONUS_SOURCE.label}</a></p>
    </TakeHomePage>
  );
}
