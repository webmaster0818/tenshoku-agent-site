import type { Metadata } from "next";
import Link from "next/link";
import TakeHomePage from "@/components/TakeHomePage";
import { calcTakeHome, man, pct, yen, shareAbove, shareBand, NTA_R7 } from "@/data/take-home";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/tedori-250man/" },
  title: "年収250万円の手取りは約204.2万円・月約17.0万円【2026年・令和8年の税制で試算】年収252万円に上がると手取りが減る",
  description:
    "年収250万円の手取りを、令和8年分の税制と協会けんぽ東京支部の令和8年度料率で試算しました。独身・40歳未満で年約204.2万円（約81.7%）、月約17.0万円です。年収252万円（月給21万円）に上がると手取りが年1万円以上減る標準報酬月額の境目も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "年収250万円の手取りは約204.2万円・月約17.0万円【2026年】",
    description: "令和8年の税制・保険料率で年収250万円の手取りを試算し、年収252万円の境目で手取りが逆転する点を掲載しています。",
  },
};

const A = 2500000;
const r = calcTakeHome(A);
const o = calcTakeHome(A, true);
const steps = [2000000, 2500000, 2600000, 3000000].map((y) => calcTakeHome(y));
// 標準報酬月額の境目（健康保険法 第40条）：報酬月額19.5万円以上21万円未満 → 20万円、21万円以上23万円未満 → 22万円
const edges = [
  { label: "月給20.8万円（年収約250万円）", m: 208000 },
  { label: "月給20.9万円", m: 209000 },
  { label: "月給21万円", m: 210000 },
  { label: "月給21.1万円", m: 211000 },
  { label: "月給21.15万円", m: 211500 },
  { label: "月給21.2万円", m: 212000 },
].map((x) => ({ ...x, r: calcTakeHome(x.m * 12) }));
const e = (m: number) => edges.find((x) => x.m === m)!.r;
const r252 = calcTakeHome(2520000);

const faq = [
  {
    q: "年収250万円の手取りは月いくらですか？",
    a: `東京都・協会けんぽ・独身・賞与なしの前提で、40歳未満は月${man(r.netMonthly)}、40〜64歳は月${man(o.netMonthly)}が目安です（当サイト試算）。賞与がある場合は月給が下がるため、毎月の手取りはこれより少なくなります。`,
  },
  {
    q: "年収250万円から252万円に上がると手取りはどうなりますか？",
    a: `減ります。年収252万円（月給21万円）になると、健康保険・厚生年金の標準報酬月額が20万円から22万円に上がり、社会保険料が年${yen(r252.social - r.social)}増えます。当サイトの試算では、手取りは年収250万円の${yen(r.net)}から${yen(r252.net)}へ年${yen(r.net - r252.net)}少なくなります（40歳未満）。`,
  },
  {
    q: "年収250万円の人はどのくらいいますか？",
    a: `国税庁「令和7年分 民間給与実態統計調査」では、1年を通じて勤務した給与所得者の平均給与は${NTA_R7.average}です。給与階級別では200万円超300万円以下の人が${shareBand(2)}、300万円を超える人は${shareAbove(300)}です（同調査 第16表から当サイトで集計）。この統計にはパート・アルバイトなど短時間で働く人も含まれます。`,
  },
  {
    q: "年収250万円から引かれる税金と社会保険料はいくらですか？",
    a: `年額で、社会保険料${yen(r.social)}（健康保険${yen(r.health)}・厚生年金${yen(r.pension)}・雇用保険${yen(r.employment)}）、所得税${yen(r.incomeTax)}、住民税${yen(r.residentTax)}です（当サイト試算・40歳未満）。差し引かれる額の約${Math.round((r.social / (A - r.net)) * 100)}%が社会保険料です。`,
  },
];

export default function Page() {
  return (
    <TakeHomePage
      path="/knowledge/tedori-250man/"
      annual={A}
      crumb="年収250万円の手取り"
      h1="年収250万円の手取りは約204.2万円・月約17.0万円【2026年】"
      lead={
        <>
          <p>
            年収250万円の手取りは、<strong>40歳未満で年{man(r.net)}（月{man(r.netMonthly)}）</strong>、
            介護保険料がかかる40〜64歳で年{man(o.net)}です。年収の{pct(r.rate)}が手元に残り、
            {man(A - r.net)}が社会保険料（{man(r.social)}）と所得税・住民税（{man(r.incomeTax + r.residentTax)}）として差し引かれます。
          </p>
          <p className="mt-2">
            年収250万円（月給約20.8万円）は標準報酬月額20万円の区分（報酬月額19.5万円以上21万円未満）の上限に近く、<strong>年収252万円（月給21万円）に上がると手取りが年{yen(r.net - r252.net)}減ります</strong>（当サイト試算）。
          </p>
        </>
      }
      compareHeading="年収200万〜300万円の手取り比較"
      compare={[2000000, 2500000, 2600000, 3000000]}
      compareNote={
        <p>
          年収200万円から250万円に50万円上がると手取りは{man(steps[1].net - steps[0].net)}（約{Math.round(((steps[1].net - steps[0].net) / 500000) * 100)}%）、
          250万円から260万円の10万円では{man(steps[2].net - steps[1].net)}（約{Math.round(((steps[2].net - steps[1].net) / 100000) * 100)}%）しか増えません（当サイト試算）。250万円から260万円の間で標準報酬月額が一段上がるためです。
        </p>
      }
      faq={faq}
      related={[
        { href: "/knowledge/tedori-240man/", label: "年収240万円の手取り" },
        { href: "/knowledge/tedori-300man/", label: "年収300万円の手取り" },
        { href: "/knowledge/gesshu-21man-tedori/", label: "月給21万円の手取り" },
        { href: "/knowledge/tedori-hayamihyo/", label: "年収別の手取り早見表" },
        { href: "/knowledge/gesshu-48man-tedori/", label: "月収48万円の手取り" },
        { href: "/compare/salary-up/", label: "転職エージェント各社の年収アップ実績の比較" },
      ]}
    >
      <h2>年収252万円（月給21万円）の境目で手取りが逆転する</h2>
      <p>
        健康保険と厚生年金の保険料は、報酬月額を区切った標準報酬月額に料率を掛けて決まります（健康保険法 第40条、
        <a href="https://www.nenkin.go.jp/service/kounen/hokenryo/ryogaku/ryogakuhyo/20200825.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">日本年金機構 厚生年金保険料額表</a>）。
        報酬月額19.5万円以上21万円未満は20万円、21万円以上23万円未満は22万円で、ここでは2万円刻みで上がるため、21万円の境目では保険料の増え方が大きくなります。
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">額面月給（年収）</th>
              <th className="p-3 text-right">標準報酬月額</th>
              <th className="p-3 text-right">健康保険＋厚生年金（月額）</th>
              <th className="p-3 text-right rounded-tr-lg">手取り（年額）</th>
            </tr>
          </thead>
          <tbody>
            {edges.map((x) => (
              <tr key={x.m} className={`border-b border-gray-100 ${x.m === 208000 ? "bg-teal/5 font-bold text-navy" : ""}`}>
                <td className="p-3">
                  {x.label}
                  <span className="block text-xs text-text-muted">年収{yen(x.m * 12)}</span>
                </td>
                <td className="p-3 text-right whitespace-nowrap">{yen(x.r.grade)}</td>
                <td className="p-3 text-right whitespace-nowrap">{yen((x.r.health + x.r.pension) / 12)}</td>
                <td className="p-3 text-right whitespace-nowrap">{yen(x.r.net)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-text-muted mb-4">
        ※当サイト試算（東京都・協会けんぽ・独身・40歳未満・賞与なし）。健康保険料には子ども・子育て支援金を含みます。年収250万円ちょうどの試算（上の各表）は月給208,333円で計算しています。
      </p>
      <p className="mb-10">
        月給20.9万円から21万円に上がると、保険料が月{yen((e(210000).health + e(210000).pension - e(209000).health - e(209000).pension) / 12)}増え、手取りは年{yen(e(209000).net - e(210000).net)}減ります。
        年収250万円の手取り（{yen(r.net)}）を上回るのは月給21.15万円（年収253.8万円）からで、月給21.1万円（年収253.2万円）ではまだ下回ります（当サイト試算）。
        標準報酬月額は原則として4月〜6月の報酬（残業代・通勤手当を含む）の平均で決まるため、基本給が月20.8万円でも、4月〜6月の残業代や通勤手当を含めた平均が21万円以上になると22万円の区分になります。
        転職で年収250万円前後から月給21万円台の求人を比べるときは、この境目を知っておくと手取りの差が分かりやすくなります。
      </p>

      <p className="mb-10">
        年収を上げる転職の進め方は<Link href="/knowledge/agent-briefing/" className="text-teal font-bold hover:underline">転職エージェントへの伝え方</Link>や
        <Link href="/compare/salary-up/" className="text-teal font-bold hover:underline">年収アップ実績の比較</Link>にまとめています。
      </p>
    </TakeHomePage>
  );
}
