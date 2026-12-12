import type { Metadata } from "next";
import Link from "next/link";
import TakeHomePage from "@/components/TakeHomePage";
import { calcTakeHome, incomeTaxRaw, pct, yen } from "@/data/take-home";

const MONTHLY = 460000;
const r = calcTakeHome(MONTHLY * 12);
const o = calcTakeHome(MONTHLY * 12, true);
// 標準報酬月額の区分：報酬月額45.5万円以上48.5万円未満＝47万円（健康保険法 第40条）。月収46万円は区分の下端に近い
const prevTop = calcTakeHome(454000 * 12); // 44万円の区分の上端
const firstYear = (r.net + r.residentTax) / 12;
const table = [450000, 454000, 455000, 458000, 459000, 460000, 470000].map((m) => ({ m, r: calcTakeHome(m * 12), o: calcTakeHome(m * 12, true) }));
const man1 = (v: number) => `約${(Math.round(v / 1000) / 10).toFixed(1)}万円`;
const NET = man1(r.netMonthly);
// 月収45.4万円（44万円の区分の上端）の手取りに追いつく月収（1,000円刻みで探索）
let catchUp = 455000;
while (calcTakeHome(catchUp * 12).netMonthly < prevTop.netMonthly) catchUp += 1000;

// 扶養控除・配偶者控除による所得税（復興特別所得税を含む・年額）の変化。社会保険料と基礎控除は変わらない前提
// 国税庁 No.1191 配偶者控除（合計所得金額900万円以下：38万円）・No.1180 扶養控除（一般38万円・特定63万円）。令和8年分
const taxWith = (ded: number) => {
  const t = Math.max(0, Math.floor((r.salaryIncome - r.social - r.basic - ded) / 1000) * 1000);
  return Math.floor((incomeTaxRaw(t) * 1.021) / 100) * 100;
};
const cases = [
  { k: "扶養なし（独身）", d: 0, note: "当ページの基本の試算" },
  { k: "配偶者を扶養（配偶者控除）", d: 380000, note: "配偶者の給与収入136万円以下" },
  { k: "16〜18歳の子1人（一般の扶養控除）", d: 380000, note: "その年12月31日時点で16歳以上19歳未満" },
  { k: "19〜22歳の子1人（特定扶養親族）", d: 630000, note: "その年12月31日時点で19歳以上23歳未満" },
  { k: "配偶者＋16〜18歳の子1人", d: 760000, note: "38万円＋38万円" },
  { k: "配偶者＋19〜22歳の子1人", d: 1010000, note: "38万円＋63万円" },
].map((x) => ({ ...x, tax: taxWith(x.d), diff: r.incomeTax - taxWith(x.d) }));
const spouse = cases[1];
const NTA_SPOUSE = "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1191.htm";
const NTA_DEP = "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1180.htm";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/gesshu-46man-tedori/" },
  title: `月収46万円の手取りは${NET}【2026年・令和8年の税制で試算】配偶者・子を扶養に入れた場合の所得税`,
  description: `額面の月収46万円の手取りを令和8年分の税制と協会けんぽ東京支部の料率で試算しました。独身・40歳未満・賞与なしで月${NET}です。40歳以上の手取り、月収45.4万円との逆転、配偶者や子を扶養に入れた場合の所得税の減り方を掲載しています。`,
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: `月収46万円の手取りは${NET}【2026年】`,
    description: "令和8年の税制・保険料率で、額面の月収46万円の手取りと内訳、配偶者控除・扶養控除による所得税の変化を試算しています。",
  },
};

const faq = [
  {
    q: "月収46万円の手取りはいくらですか？",
    a: `東京都・協会けんぽ・独身・40歳未満・賞与なしの前提で、額面の月収${yen(MONTHLY)}の手取りは月${yen(r.netMonthly)}です（当サイト試算）。額面に対する手取りの割合は${pct(r.rate)}です。40〜64歳は介護保険料が加わり、月${yen(o.netMonthly)}になります。`,
  },
  {
    q: "月収46万円から引かれるものは何ですか？",
    a: `月あたりで健康保険料（子ども・子育て支援金を含む）${yen(r.health / 12)}、厚生年金保険料${yen(r.pension / 12)}、雇用保険料${yen(r.employment / 12)}、所得税${yen(r.incomeTax / 12)}、住民税${yen(r.residentTax / 12)}です（当サイト試算・所得税は年末調整後の年額を12等分）。`,
  },
  {
    q: "配偶者を扶養に入れると月収46万円の手取りはいくら増えますか？",
    a: `配偶者の給与収入が136万円以下（令和8年分）で配偶者控除38万円を受けられる場合、当サイトの試算では所得税が年${yen(spouse.diff)}（月約${yen(spouse.diff / 12)}）少なくなります。住民税にも配偶者控除があるため、実際の手取りの増加はこれより大きくなります。健康保険の被扶養者になった配偶者の保険料はかからず、本人の健康保険料は変わりません。`,
  },
  {
    q: "月収45万円から46万円に上がると手取りは増えますか？",
    a: `月収45.4万円までは標準報酬月額44万円、45.5万円からは47万円の区分になり、社会保険料が上がります。当サイトの試算では、月収45.4万円の手取り月${yen(prevTop.netMonthly)}を上回るのは月収${(catchUp / 10000).toFixed(1)}万円からで、月収46万円の手取り（月${yen(r.netMonthly)}）は45.4万円より月${yen(r.netMonthly - prevTop.netMonthly)}多くなります。`,
  },
];

export default function Page() {
  return (
    <TakeHomePage
      path="/knowledge/gesshu-46man-tedori/"
      annual={MONTHLY * 12}
      crumb="月収46万円の手取り"
      h1={`月収46万円の手取りは${NET}【2026年・令和8年の税制で試算】`}
      lead={
        <>
          <p>
            額面の月収46万円の手取りは、<strong>40歳未満で月{yen(r.netMonthly)}（{NET}）</strong>、<strong>40〜64歳で月{yen(o.netMonthly)}</strong>が目安です（賞与なし・独身・東京都・協会けんぽ）。
            40歳未満の場合、社会保険料が月{yen(r.social / 12)}、所得税と住民税が合わせて月{yen((r.incomeTax + r.residentTax) / 12)}差し引かれ、額面の{pct(r.rate)}が手元に残ります。
          </p>
          <p className="mt-2">
            月収46万円は標準報酬月額47万円の区分（45.5万円以上48.5万円未満）の<strong>下端に近い位置</strong>にあります。配偶者や子を扶養に入れると所得税が下がり、配偶者控除の場合は年{yen(spouse.diff)}少なくなります（当サイト試算・所得税のみ）。
            賞与がない場合の年収は552万円です。以下の内訳・比較表は年収換算（552万円）で表示しています。
          </p>
        </>
      }
      compareHeading="月収44万〜48万円の手取り（早見表）"
      compare={[440000, 450000, 460000, 470000, 480000].map((m) => m * 12)}
      compareNote={
        <>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="p-3 text-left rounded-tl-lg">額面の月収</th>
                  <th className="p-3 text-right">標準報酬月額</th>
                  <th className="p-3 text-right">手取り（40歳未満）</th>
                  <th className="p-3 text-right rounded-tr-lg">手取り（40〜64歳）</th>
                </tr>
              </thead>
              <tbody>
                {table.map((x) => (
                  <tr key={x.m} className={`border-b border-gray-100 ${x.m === MONTHLY ? "bg-teal/5 font-bold text-navy" : ""}`}>
                    <td className="p-3">{(x.m / 10000).toLocaleString("ja-JP")}万円</td>
                    <td className="p-3 text-right whitespace-nowrap">{(x.r.grade / 10000).toLocaleString("ja-JP")}万円</td>
                    <td className="p-3 text-right whitespace-nowrap">{yen(x.r.netMonthly)}</td>
                    <td className="p-3 text-right whitespace-nowrap">{yen(x.o.netMonthly)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            1つ目の表は年収換算の比較、2つ目の表は額面の月収ごとの標準報酬月額と手取り月額（40歳未満・40〜64歳）です（当サイト試算・賞与なし）。
            月収45.4万円から45.5万円に上がると標準報酬月額が44万円から47万円に変わり、手取りが減ります。45.4万円の手取りを上回るのは月収{(catchUp / 10000).toFixed(1)}万円からで、46万円はその境目を少し上回る位置です。
            区分の境目の詳しい説明は<Link href="/knowledge/gesshu-45man-tedori/" className="text-teal font-bold hover:underline">月収45万円の手取り</Link>、40歳以上の介護保険料の内訳は
            <Link href="/knowledge/gesshu-47man-tedori/" className="text-teal font-bold hover:underline">月収47万円の手取り</Link>にまとめています。
          </p>
        </>
      }
      faq={faq}
      related={[
        { href: "/knowledge/gesshu-45man-tedori/", label: "月収45万円の手取り" },
        { href: "/knowledge/gesshu-47man-tedori/", label: "月収47万円の手取り" },
        { href: "/knowledge/gesshu-48man-tedori/", label: "月収48万円の手取り" },
        { href: "/knowledge/gesshu-44man-tedori/", label: "月収44万円の手取り" },
        { href: "/knowledge/bonus-80man-tedori/", label: "ボーナス80万円の手取り" },
        { href: "/knowledge/saitama-heikin-nenshu/", label: "埼玉県の平均年収" },
      ]}
    >
      <h2>配偶者や子を扶養に入れた場合の所得税</h2>
      <p>
        当ページの基本の試算は独身・扶養なしの前提です。配偶者控除や扶養控除を受けられる場合は、課税される所得が控除額の分だけ少なくなり、所得税が下がります。
        月収46万円（年収552万円・賞与なし）の場合の所得税（復興特別所得税を含む・年額）を、控除のパターン別に試算しました。
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">家族の状況</th>
              <th className="p-3 text-right">所得税の控除額</th>
              <th className="p-3 text-right">所得税（年額）</th>
              <th className="p-3 text-right">扶養なしとの差（年額）</th>
              <th className="p-3 text-right rounded-tr-lg">同（月額）</th>
            </tr>
          </thead>
          <tbody>
            {cases.map((x) => (
              <tr key={x.k} className={`border-b border-gray-100 ${x.d === 0 ? "bg-teal/5 font-bold text-navy" : ""}`}>
                <td className="p-3">{x.k}<span className="block text-[11px] text-text-muted font-normal">{x.note}</span></td>
                <td className="p-3 text-right whitespace-nowrap">{x.d === 0 ? "なし" : `${(x.d / 10000).toLocaleString("ja-JP")}万円`}</td>
                <td className="p-3 text-right whitespace-nowrap">{yen(x.tax)}</td>
                <td className="p-3 text-right whitespace-nowrap">{x.d === 0 ? "－" : `−${yen(x.diff)}`}</td>
                <td className="p-3 text-right whitespace-nowrap">{x.d === 0 ? "－" : `−${yen(x.diff / 12)}`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-text-muted mb-4">
        ※当サイト試算。控除額は<a href={NTA_SPOUSE} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">国税庁 No.1191 配偶者控除</a>（本人の合計所得金額900万円以下：38万円）と
        <a href={NTA_DEP} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">国税庁 No.1180 扶養控除</a>（一般の控除対象扶養親族38万円・特定扶養親族63万円）によります（2026年12月12日確認）。
        配偶者・子の給与収入はいずれも136万円以下（令和8年分）とし、社会保険料と基礎控除は扶養なしの場合と同じにしています。15歳以下の子は扶養控除の対象外です。住民税の控除は含めていません。
      </p>
      <p className="mb-10">
        扶養なしの場合、月収46万円の課税所得は{yen(r.taxable)}で、所得税の税率は10%です。配偶者控除38万円を受けると課税所得が195万円未満（{yen(r.taxable - 380000)}）になり、税率が5%に下がるため、所得税は年{yen(spouse.diff)}少なくなります（当サイト試算）。
        住民税にも配偶者控除・扶養控除があり（控除額は所得税と異なります）、実際の手取りの増加は上の表の金額より大きくなります。
        配偶者の給与収入が136万円を超える場合は配偶者控除ではなく配偶者特別控除の対象になり、控除額は配偶者の所得に応じて変わります（国税庁 No.1191）。
        勤務先の家族手当の有無も手取りに影響するため、転職先を比べる際は求人票の手当の欄も確認しておくと安心です。転職先の選び方は<Link href="/knowledge/how-to-choose/" className="text-teal font-bold hover:underline">転職エージェントの選び方</Link>にまとめています。
      </p>

      <h3>入社1年目と2年目の手取りの違い</h3>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">時期</th>
              <th className="p-3 text-right">住民税（月額）</th>
              <th className="p-3 text-right rounded-tr-lg">手取り（月額の目安）</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-100">
              <td className="p-3">入社1年目（前年の所得なし）</td>
              <td className="p-3 text-right whitespace-nowrap">0円</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(firstYear)}</td>
            </tr>
            <tr className="border-b border-gray-100">
              <td className="p-3">2年目の6月以降（前年も月収46万円）</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.residentTax / 12)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.netMonthly)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mb-10">
        住民税は前年の所得をもとに翌年6月から差し引かれるため（総務省 個人住民税）、前年に所得がない状態で月収46万円の仕事に就いた場合、2年目の6月から手取りが月{yen(firstYear - r.netMonthly)}少なくなります。
        転職の場合は前年の勤め先の所得で住民税がかかるため、この差は生じません。
      </p>
    </TakeHomePage>
  );
}
