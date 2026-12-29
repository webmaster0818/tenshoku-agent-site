import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { calcTakeHome, yen } from "@/data/take-home";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/tedori-24man-hitorigurashi/" },
  title: "手取り24万円で一人暮らしはできる？平均的な支出なら月約6.1万円が残る・21大都市の家賃別に試算【家計調査 2025年】",
  description:
    "手取り24万円の一人暮らしを、総務省「家計調査 2025年」の単身の会社員の支出と、住宅・土地統計調査の21大都市の1人世帯の平均家賃で試算しました。貯蓄に回せる額の目安と、必要な額面（月301,000円）を掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "手取り24万円で一人暮らしはできる？21大都市の家賃別に残る金額を試算",
    description: "家計調査の単身勤労者の支出と、21大都市の1人世帯の平均家賃で、手取り24万円の家計を試算しています。",
  },
};

const CHECKED = "2026年12月14日";
const TAKE = 240000;
const link = "text-teal font-bold hover:underline";

// 手取り24万円に必要な額面（東京都・協会けんぽ・独身・40歳未満・賞与なし。月給1,000円刻みで手取り24万円以上になる最小額）
const MONTHLY = 301000;
const r = calcTakeHome(MONTHLY * 12);

// 総務省「家計調査（家計収支編）2025年」単身世帯 第2表 単身世帯のうち勤労者世帯（1か月平均・円）
const GROUPS = [
  { k: "34歳以下", age: 27.2, cons: 179225, housing: 34489, rent: 34148, disp: 311571, surplus: 132346, surplusRate: 42.5, own: 8.2, renting: 77.4 },
  { k: "35〜59歳", age: 50.2, cons: 205690, housing: 30021, rent: 27087, disp: 346276, surplus: 140587, surplusRate: 40.6, own: 46.5, renting: 46.1 },
  { k: "勤労者世帯 全体", age: 43.3, cons: 191523, housing: 30327, rent: 28062, disp: 314148, surplus: 122625, surplusRate: 39.0, own: 34.1, renting: 56.3 },
];
const Y = GROUPS[0];
const nonHousingY = Y.cons - Y.housing;

// 総務省「令和5年 住宅・土地統計調査」第123-1表 1人世帯の1か月当たり家賃（借家全体・家賃0円を含む平均・円）
const CITIES = [
  { k: "東京都区部", v: 78548 },
  { k: "川崎市", v: 65925 },
  { k: "横浜市", v: 63282 },
  { k: "さいたま市", v: 57528 },
  { k: "大阪市", v: 54935 },
  { k: "相模原市", v: 53932 },
  { k: "京都市", v: 53161 },
  { k: "千葉市", v: 52515 },
  { k: "名古屋市", v: 52368 },
  { k: "神戸市", v: 50700 },
  { k: "静岡市", v: 49709 },
  { k: "福岡市", v: 49611 },
  { k: "仙台市", v: 48939 },
  { k: "広島市", v: 48673 },
  { k: "札幌市", v: 46471 },
  { k: "堺市", v: 45947 },
  { k: "岡山市", v: 45943 },
  { k: "浜松市", v: 44191 },
  { k: "新潟市", v: 43486 },
  { k: "熊本市", v: 41923 },
  { k: "北九州市", v: 39389 },
];
const NATIONAL = 52510;
const pctOf = (v: number) => `約${Math.round((v / TAKE) * 100)}%`;
const leftAfter = (rent: number) => TAKE - rent - nonHousingY;
const TOP = CITIES[0];
const LOW = CITIES[CITIES.length - 1];

const faq = [
  {
    q: "手取り24万円で一人暮らしはできますか？",
    a: `総務省「家計調査 2025年」の単身世帯・勤労者・34歳以下の消費支出は月${yen(Y.cons)}で、手取り24万円から平均どおりに支出しても${yen(TAKE - Y.cons)}が残ります。ただしこの平均の住居費${yen(Y.housing)}には家賃を払っていない人も含まれるため、家賃を払う場合は残りが少なくなります（当サイト計算）。`,
  },
  {
    q: "手取り24万円の家賃はいくらまでが目安ですか？",
    a: `家賃の割合について公的機関が示した基準は見当たりませんでした。同調査の34歳以下の住居以外の支出は${yen(nonHousingY)}で、これを払うと手取り24万円から家賃と貯蓄に回せるのは${yen(TAKE - nonHousingY)}です。東京都区部の1人世帯の平均家賃${yen(TOP.v)}を払っても${yen(leftAfter(TOP.v))}が残ります（令和5年 住宅・土地統計調査・当サイト計算）。`,
  },
  {
    q: "手取り24万円で毎月いくら貯金できますか？",
    a: `住居以外を34歳以下の平均どおりに支出した場合、家賃が全国の1人世帯の平均${yen(NATIONAL)}なら月${yen(leftAfter(NATIONAL))}が残ります（当サイト計算）。同じ調査の34歳以下の勤労者の黒字率（可処分所得のうち消費に使わなかった割合）は${Y.surplusRate}%ですが、平均の可処分所得は${yen(Y.disp)}で手取り24万円より多い点に注意が必要です。`,
  },
  {
    q: "手取り24万円の額面はいくらですか？",
    a: `東京都・協会けんぽ・独身・40歳未満・賞与なしの前提で、額面の月給${yen(MONTHLY)}（年収${yen(MONTHLY * 12)}）のとき、手取りは月${yen(r.netMonthly)}です（令和8年の税制・保険料率で当サイト試算）。`,
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "e-Stat 家計調査（家計収支編）2025年 単身世帯 第2表「年齢階級別１世帯当たり１か月間の収入と支出（単身世帯）」", url: "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040424656&fileKind=4" },
  { label: "e-Stat 令和5年住宅・土地統計調査 第123-1表「住宅の建て方(5区分)、世帯人員(6区分)別住宅の１か月当たり家賃(19区分)別借家に居住する主世帯数及び１か月当たり家賃－全国、都道府県、21大都市」", url: "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040210064&fileKind=0" },
];

const th = "p-3 text-right";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "手取り24万円の一人暮らし" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            手取り24万円で一人暮らしはできる？平均的な支出なら月約6.1万円が残る・21大都市の家賃別に試算【家計調査 2025年】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: yen(Y.cons), l: "単身・勤労者・34歳以下の消費支出（月平均）" },
              { v: `＋${yen(TAKE - Y.cons)}`, l: "手取り24万円から平均どおりに支出した後の残り" },
              { v: yen(TOP.v), l: `東京都区部の1人世帯の平均家賃＝手取りの${pctOf(TOP.v)}` },
              { v: yen(MONTHLY), l: "手取り24万円に必要な額面月給（当サイト試算）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            手取り24万円の一人暮らしは、<strong>統計上の平均的な支出をしても毎月お金が残る水準</strong>です。
            総務省「家計調査 2025年」の単身世帯・勤労者・34歳以下（平均{Y.age}歳）の消費支出は月{yen(Y.cons)}で、手取り24万円との差は{yen(TAKE - Y.cons)}です。
            家賃を払う人の場合は、住居以外の平均支出{yen(nonHousingY)}と家賃を合わせて考える必要があります。21大都市で1人世帯の平均家賃が最も高い東京都区部（{yen(TOP.v)}）でも、残りは月{yen(leftAfter(TOP.v))}です（当サイト計算）。
          </p>
          <p className="text-xs text-text-muted mt-3">
            家計調査 2025年と令和5年 住宅・土地統計調査の公表値は、いずれも{CHECKED}にe-Statで確認しました。差額・割合は当サイトで計算しています。
          </p>
        </div>

        <h2>単身の会社員の平均支出と手取り24万円の比較（年齢別）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">単身・勤労者世帯</th>
                <th className={th}>消費支出</th>
                <th className={th}>うち住居</th>
                <th className={th}>手取り24万円から消費支出を引いた残り</th>
                <th className={th}>平均の可処分所得</th>
                <th className="p-3 text-right rounded-tr-lg">平均の黒字率</th>
              </tr>
            </thead>
            <tbody>
              {GROUPS.map((x) => (
                <tr key={x.k} className={`border-b border-gray-100 ${x.k === Y.k ? "bg-teal/5 font-bold text-navy" : ""}`}>
                  <td className="p-3">{x.k}<span className="block text-xs text-text-muted font-normal">平均{x.age}歳</span></td>
                  <td className="p-3 text-right whitespace-nowrap">{yen(x.cons)}</td>
                  <td className="p-3 text-right whitespace-nowrap">{yen(x.housing)}</td>
                  <td className="p-3 text-right whitespace-nowrap">{yen(TAKE - x.cons)}（{pctOf(TAKE - x.cons)}）</td>
                  <td className="p-3 text-right whitespace-nowrap">{yen(x.disp)}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.surplusRate}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※e-Stat 家計調査（家計収支編）2025年 単身世帯 第2表（単身世帯のうち勤労者世帯・1か月平均）。黒字率は可処分所得に占める黒字（可処分所得−消費支出）の割合です。残りと割合は当サイト計算です。
        </p>
        <p className="mb-10">
          34歳以下の単身の会社員の平均の可処分所得（いわゆる手取り）は{yen(Y.disp)}、消費支出は{yen(Y.cons)}で、可処分所得の{Y.surplusRate}%が黒字（貯蓄や借金の返済などに回るお金）になっています。
          手取り24万円で同じ額を支出すると、残りは{yen(TAKE - Y.cons)}で手取りの{pctOf(TAKE - Y.cons)}です。35〜59歳の平均（消費支出{yen(GROUPS[1].cons)}）で支出した場合の残りは{yen(TAKE - GROUPS[1].cons)}になります。
          ただし、34歳以下で家賃・地代を払っている世帯は{Y.renting}%、35〜59歳では{GROUPS[1].renting}%（持家率{GROUPS[1].own}%）で、住居費の平均は家賃を払っていない人も含めた値です。
          34歳以下の「家賃地代」の平均{yen(Y.rent)}も、家賃を払っていない世帯を含めた平均です。
        </p>

        <h2>21大都市の1人世帯の平均家賃と、手取り24万円で残る金額</h2>
        <p className="mb-4">
          総務省「令和5年 住宅・土地統計調査」で、東京都区部と20の政令指定都市について、借家に住む1人世帯の1か月当たりの平均家賃を家賃の高い順に並べました。
          右の2列は、手取り24万円からその平均家賃と、家計調査の34歳以下の住居以外の平均支出（{yen(nonHousingY)}）を差し引いた残りです（当サイト計算）。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">都市</th>
                <th className={th}>1人世帯の平均家賃</th>
                <th className={th}>手取り24万円に占める割合</th>
                <th className="p-3 text-right rounded-tr-lg">家賃と住居以外の平均支出を払った後の残り</th>
              </tr>
            </thead>
            <tbody>
              {CITIES.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{yen(x.v)}</td>
                  <td className="p-3 text-right whitespace-nowrap">{pctOf(x.v)}</td>
                  <td className="p-3 text-right whitespace-nowrap">{yen(leftAfter(x.v))}</td>
                </tr>
              ))}
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy">
                <td className="p-3">全国</td>
                <td className="p-3 text-right whitespace-nowrap">{yen(NATIONAL)}</td>
                <td className="p-3 text-right whitespace-nowrap">{pctOf(NATIONAL)}</td>
                <td className="p-3 text-right whitespace-nowrap">{yen(leftAfter(NATIONAL))}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※e-Stat 令和5年住宅・土地統計調査 第123-1表（住宅の建て方：総数・世帯人員：1人・住宅の家賃の平均〔家賃0円を含む〕）。公営住宅・社宅などを含む借家全体の平均で、共益費・管理費は含みません。残りと割合は当サイト計算です。
        </p>
        <p className="mb-10">
          最も高い東京都区部の平均家賃{yen(TOP.v)}は手取り24万円の{pctOf(TOP.v)}で、住居以外を平均どおりに支出しても月{yen(leftAfter(TOP.v))}が残ります。最も低い{LOW.k}（{yen(LOW.v)}）では残りが{yen(leftAfter(LOW.v))}になり、住む都市によって毎月残る金額に{yen(TOP.v - LOW.v)}の差があります。
          この平均は2023年10月1日現在の調査で、公営住宅や社宅も含む借家全体の値です。現在募集されている物件の家賃とは異なる点に注意が必要です。
          家賃の割合ごとの考え方は<Link href="/knowledge/tedori-19man-yachin/" className={link}>手取り19万円の家賃の目安</Link>、手取りが少ない場合の家計は<Link href="/knowledge/tedori-14man-hitorigurashi/" className={link}>手取り14万円の一人暮らし</Link>で比べています。
        </p>

        <h2>手取り24万円に必要な額面は月{yen(MONTHLY)}</h2>
        <p className="mb-4">
          東京都・協会けんぽ・独身・40歳未満・賞与なしの前提で、手取りが24万円以上になる最小の額面月給は{yen(MONTHLY)}（年収{yen(MONTHLY * 12)}）です（令和8年の税制・保険料率で当サイト試算）。
          毎月差し引かれるのは、健康保険料{yen(r.health / 12)}、厚生年金保険料{yen(r.pension / 12)}、雇用保険料{yen(r.employment / 12)}、所得税{yen(r.incomeTax / 12)}、住民税{yen(r.residentTax / 12)}で、手取りは{yen(r.netMonthly)}です。
        </p>
        <p className="mb-10">
          額面の月給30万円の場合の内訳は<Link href="/knowledge/gesshu-30man-tedori/" className={link}>月給30万円の手取り</Link>、月給24万円（手取りではなく額面）の場合は<Link href="/knowledge/gesshu-24man-tedori/" className={link}>月給24万円の手取り</Link>にまとめています。
          額面の月給を上げる転職を考える場合は、<Link href="/compare/salary-up/" className={link}>年収アップ実績の比較</Link>も参考にしてください。
        </p>

        <h2>手取り24万円の家計を考えるときの注意</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "平均の可処分所得は手取り24万円より多い", d: `家計調査の34歳以下の単身勤労者の可処分所得は${yen(Y.disp)}で、手取り24万円を${yen(Y.disp - TAKE)}上回ります。収入が多い人の支出も含む平均のため、支出の平均を家計の目標値にすると高めに出る費目があります。` },
            { t: "家賃の平均には家賃を払っていない世帯も含まれる", d: `家計調査の34歳以下の単身勤労者で家賃・地代を払っている世帯は${Y.renting}%です。住居費の平均${yen(Y.housing)}は、実家暮らしや持家の人も含めた平均のため、賃貸で一人暮らしをする場合の家賃は、上の21大都市の表のように別に見積もる必要があります。` },
            { t: "賞与や住民税の有無で手取りは変わる", d: "入社1年目で住民税がかからない場合や、賞与がある場合は、同じ月給でも年間の手取りが変わります。貯蓄の計画は、年間の手取り額で考えると実態に近くなります。" },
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
          <li><Link href="/knowledge/tedori-28man-seikatsu/" className={link}>手取り28万円の生活（世帯人数別の収支）</Link></li>
          <li><Link href="/knowledge/tedori-14man-hitorigurashi/" className={link}>手取り14万円の一人暮らし</Link></li>
          <li><Link href="/knowledge/tedori-16man-hitorigurashi/" className={link}>手取り16万円の一人暮らし</Link></li>
          <li><Link href="/knowledge/tedori-19man-yachin/" className={link}>手取り19万円の家賃の目安</Link></li>
          <li><Link href="/knowledge/gesshu-30man-tedori/" className={link}>月給30万円の手取り</Link></li>
          <li><Link href="/knowledge/gesshu-24man-tedori/" className={link}>月給24万円の手取り</Link></li>
          <li><Link href="/knowledge/gesshu-14man-tedori/" className={link}>月給14万円の手取り</Link></li>
          <li><Link href="/age/20s/" className={link}>20代の転職エージェント比較</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも{CHECKED}に当サイトで内容を確認しています。手取りの試算に使った税率・保険料率は<Link href="/knowledge/tedori-hayamihyo/" className="text-teal hover:underline">手取りの早見表</Link>の出典欄に掲載しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
