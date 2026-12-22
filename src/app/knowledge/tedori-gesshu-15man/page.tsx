import type { Metadata } from "next";
import Link from "next/link";
import TakeHomePage from "@/components/TakeHomePage";
import { calcTakeHome, man, pct, yen, shareBand } from "@/data/take-home";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/tedori-gesshu-15man/" },
  title: "手取り15万円の年収は約219.6万円・額面は月約18.3万円｜最低賃金のフルタイムと比較【2026年・令和8年の税制で試算】",
  description:
    "手取り15万円に必要な額面を令和8年の税制・保険料率で逆算すると、月約18.3万円、年収約219.6万円です（独身・40歳未満・賞与なし）。週40時間で働く場合は47都道府県すべての最低賃金を下回る水準であることも、令和8年度の最低賃金から計算しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "手取り15万円の年収は約219.6万円・額面は月約18.3万円【2026年】",
    description: "令和8年の税制・保険料率で手取り15万円に必要な額面を逆算し、最低賃金で働いた場合の月給と比較しています。",
  },
};

const CHECKED = "2026年12月22日";
const MONTHLY = 183000;
const r = calcTakeHome(MONTHLY * 12);
const OVER40_MONTHLY = 186000;
const o = calcTakeHome(OVER40_MONTHLY * 12, true);

// 厚生労働省「令和8年度 地域別最低賃金 全国一覧」（円/時間）
const WAGE = [
  { k: "東京都", w: 1280 },
  { k: "大阪府", w: 1231 },
  { k: "愛知県", w: 1195 },
  { k: "北海道", w: 1131 },
  { k: "福岡県", w: 1114 },
  { k: "宮崎県", w: 1085 },
];
const WAGE_ALL = [1131, 1090, 1090, 1098, 1090, 1092, 1094, 1136, 1125, 1120, 1196, 1195, 1280, 1279, 1108, 1119, 1113, 1112, 1113, 1117, 1121, 1154, 1195, 1143, 1136, 1180, 1231, 1172, 1107, 1101, 1090, 1092, 1104, 1141, 1101, 1103, 1092, 1093, 1086, 1114, 1095, 1087, 1092, 1096, 1085, 1090, 1086];
// 週40時間（1日8時間・週5日）の1か月平均所定労働時間：40時間×365日÷7日÷12か月
const H40 = (40 * 365) / 7 / 12;
const HOURS = [
  { k: "週40時間（法定労働時間の上限）", h: H40 },
  { k: "1日8時間・年間休日120日", h: (245 * 8) / 12 },
  { k: "1日8時間・年間休日125日", h: (240 * 8) / 12 },
  { k: "1日7時間30分・年間休日120日", h: (245 * 7.5) / 12 },
].map((x) => ({ ...x, hourly: MONTHLY / x.h, below: WAGE_ALL.filter((w) => w > MONTHLY / x.h).length }));
const LOWEST = Math.min(...WAGE_ALL);
const low = calcTakeHome(LOWEST * H40 * 12);

const faq = [
  {
    q: "手取り15万円の年収はいくらですか？",
    a: `東京都・協会けんぽ・独身・40歳未満・賞与なしの前提で、額面の月給${yen(MONTHLY)}、年収${yen(MONTHLY * 12)}のとき、手取りは月${yen(r.netMonthly)}です（当サイト試算）。額面に対する手取りの割合は${pct(r.rate)}です。`,
  },
  {
    q: "手取り15万円は最低賃金より低いですか？",
    a: `労働時間によります。週40時間（1か月平均${H40.toFixed(1)}時間）働く場合、月給${yen(MONTHLY)}を時給に直すと約${Math.floor(MONTHLY / H40).toLocaleString("ja-JP")}円で、令和8年度の最低賃金が最も低い宮崎県（${LOWEST.toLocaleString("ja-JP")}円）も下回ります。年間休日が多い会社や1日の労働時間が短い会社では、最低賃金を上回る場合があります。`,
  },
  {
    q: "手取り15万円から引かれているものは何ですか？",
    a: `額面月給${yen(MONTHLY)}の場合、月あたりで健康保険料${yen(r.health / 12)}、厚生年金保険料${yen(r.pension / 12)}、雇用保険料${yen(r.employment / 12)}、所得税${yen(r.incomeTax / 12)}、住民税${yen(r.residentTax / 12)}が差し引かれます（当サイト試算・所得税は年末調整後の年額を12等分）。`,
  },
  {
    q: "40歳以上で手取り15万円にするには額面がいくら必要ですか？",
    a: `40歳から介護保険料が加わるため、手取り15万円以上にするには額面月給${yen(OVER40_MONTHLY)}（年収${yen(OVER40_MONTHLY * 12)}）が目安です。このときの手取りは月${yen(o.netMonthly)}です（当サイト試算）。`,
  },
  {
    q: "給料が最低賃金を下回っているときはどうすればよいですか？",
    a: "最低賃金より低い賃金の取り決めは法律上無効とされ、会社は最低賃金額との差額を支払う必要があります。まず給与明細と所定労働時間を確認し、勤務先または最寄りの労働基準監督署に相談してください。",
  },
];

export default function Page() {
  return (
    <TakeHomePage
      path="/knowledge/tedori-gesshu-15man/"
      annual={MONTHLY * 12}
      crumb="手取り15万円の年収"
      h1="手取り15万円の年収は約219.6万円・額面は月約18.3万円【2026年】"
      lead={
        <>
          <p>
            手取り15万円の年収は<strong>{man(MONTHLY * 12)}（額面は月{man(MONTHLY)}）</strong>が目安です（40歳未満・賞与なし）。
            額面月給{yen(MONTHLY)}の手取りは月{yen(r.netMonthly)}で、社会保険料が月{yen(r.social / 12)}、所得税と住民税が合わせて月{yen((r.incomeTax + r.residentTax) / 12)}差し引かれます。
          </p>
          <p className="mt-2">
            週40時間のフルタイムで働いている場合、この月給は<strong>令和8年度の最低賃金を47都道府県すべてで下回る計算</strong>です。手取りが15万円前後の人は、所定労働時間とあわせて確認してください。
          </p>
        </>
      }
      compareHeading="手取り13万〜17万円に必要な額面（早見表）"
      compare={[158000, 170000, 183000, 197000, 209000].map((m) => m * 12)}
      compareNote={
        <p>
          上の表は、手取り13万・14万・15万・16万・17万円以上になる最小の額面月給（1,000円刻み）を年収に換算したものです。
          手取りを15万円から17万円に増やすには、額面で月2.6万円、年31.2万円の増額が必要です（当サイト試算・40歳未満）。
        </p>
      }
      faq={faq}
      related={[
        { href: "/knowledge/tedori-14man-hitorigurashi/", label: "手取り14万円で一人暮らしはできるか" },
        { href: "/knowledge/tedori-16man-hitorigurashi/", label: "手取り16万円で一人暮らしはできるか" },
        { href: "/knowledge/tedori-gesshu-17man/", label: "手取り17万円の額面" },
        { href: "/knowledge/gesshu-15man-tedori/", label: "月収15万円の手取り" },
        { href: "/knowledge/gyokai-nenshu-ranking/", label: "年収が高い業界ランキング" },
        { href: "/type/second-new-grad/", label: "第二新卒向けの転職エージェント" },
      ]}
    >
      <h2>手取り15万円の月給を時給に直して最低賃金と比べる</h2>
      <p>
        月給制の人も最低賃金の対象です。厚生労働省は、月給を1か月平均所定労働時間で割った金額が、最低賃金額（時間額）以上であることを確認するよう案内しています。
        額面{yen(MONTHLY)}を、所定労働時間ごとに時給へ直しました。
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">働き方</th>
              <th className="p-3 text-right">1か月平均の所定労働時間</th>
              <th className="p-3 text-right">時給換算</th>
              <th className="p-3 text-right rounded-tr-lg">最低賃金を下回る都道府県</th>
            </tr>
          </thead>
          <tbody>
            {HOURS.map((x) => (
              <tr key={x.k} className="border-b border-gray-100">
                <td className="p-3">{x.k}</td>
                <td className="p-3 text-right whitespace-nowrap">{x.h.toFixed(1)}時間</td>
                <td className="p-3 text-right whitespace-nowrap font-bold text-navy">約{Math.floor(x.hourly).toLocaleString("ja-JP")}円</td>
                <td className="p-3 text-right whitespace-nowrap">{x.below}／47</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-text-muted mb-4">
        ※当サイト計算（1円未満切り捨て）。額面{yen(MONTHLY)}の全額が最低賃金の対象になる賃金である場合の値です。通勤手当・時間外手当などは対象に含まれないため、これらを含む月給では時給換算の金額がさらに下がります。最低賃金は令和8年度の地域別最低賃金（{CHECKED}確認）。
      </p>
      <p className="mb-10">
        週40時間の場合は約{Math.floor(MONTHLY / H40).toLocaleString("ja-JP")}円で、最も低い宮崎県の{LOWEST.toLocaleString("ja-JP")}円にも届きません。1日8時間・年間休日120日の会社でも、{HOURS[1].below}都道府県で最低賃金を下回ります。
        フルタイムで働いて手取りが15万円の場合は、欠勤や休業による控除、寮費・組合費などの天引きがないかも給与明細で確認してください。
      </p>

      <h2>最低賃金で週40時間働いた場合の月給と手取り</h2>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">都道府県</th>
              <th className="p-3 text-right">最低賃金（時間額）</th>
              <th className="p-3 text-right">月給</th>
              <th className="p-3 text-right rounded-tr-lg">手取り（月額の目安）</th>
            </tr>
          </thead>
          <tbody>
            {WAGE.map((x) => {
              const t = calcTakeHome(x.w * H40 * 12);
              return (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.w.toLocaleString("ja-JP")}円</td>
                  <td className="p-3 text-right whitespace-nowrap">{man(x.w * H40)}</td>
                  <td className="p-3 text-right whitespace-nowrap font-bold text-navy">{man(t.netMonthly)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-text-muted mb-4">※月給は最低賃金×{H40.toFixed(1)}時間。手取りは、健康保険料率をいずれも協会けんぽ東京支部の率でそろえた当サイト試算です。</p>
      <p className="mb-10">
        最低賃金が最も低い宮崎県でも、週40時間働いた場合の手取りは月{man(low.netMonthly)}で、15万円を上回ります。
        国税庁「令和7年分 民間給与実態統計調査」では、1年を通じて勤務した給与所得者のうち、年収{(MONTHLY * 12 / 10000).toFixed(1)}万円が含まれる「200万円超300万円以下」の人は{shareBand(2)}です。この統計にはパートなどの短時間で働く人も含まれます。
        今の収入を上げる方法を考える場合は、<Link href="/compare/salary-up/" className="text-teal font-bold hover:underline">転職エージェント各社の年収アップ実績の比較</Link>も参考にしてください。
      </p>

      <h2>最低賃金に関する出典</h2>
      <ul className="text-xs text-text-muted space-y-1 mb-10">
        <li><a href="https://www.mhlw.go.jp/content/11200000/001753404.pdf" target="_blank" rel="noopener noreferrer" className="hover:underline">厚生労働省「令和8年度 地域別最低賃金 全国一覧」（{CHECKED}確認）</a></li>
        <li><a href="https://saiteichingin.mhlw.go.jp/point/page_point_check.html" target="_blank" rel="noopener noreferrer" className="hover:underline">厚生労働省 最低賃金特設サイト「最低賃金額以上かどうかを確認する方法」（{CHECKED}確認）</a></li>
      </ul>
    </TakeHomePage>
  );
}
