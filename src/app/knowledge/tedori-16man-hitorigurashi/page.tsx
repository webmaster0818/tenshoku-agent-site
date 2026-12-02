import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { calcTakeHome, yen } from "@/data/take-home";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/tedori-16man-hitorigurashi/" },
  title: "手取り16万円で一人暮らしはできる？家賃別の残りと、家賃5万円未満の借家に住む単身世帯の割合（全国46.8%・東京都19.2%）",
  description:
    "手取り16万円の一人暮らしを、総務省「家計調査 2025年」の単身・勤労者・34歳以下の支出（月179,225円）と比べました。令和5年 住宅・土地統計調査から1人世帯の家賃帯の分布を5都府県で集計し、家賃別の残り、必要な額面月197,000円と最低賃金の関係も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "手取り16万円で一人暮らしはできる？家賃別の残りと、家賃5万円未満の借家に住む単身世帯の割合",
    description: "家計調査と住宅・土地統計調査から、手取り16万円の一人暮らしの家賃と生活費を試算しています。",
  },
};

const CHECKED = "2026年12月2日";
const TAKE = 160000;

// 手取り16万円に必要な額面（東京都・協会けんぽ・独身・40歳未満・賞与なし。月給1,000円刻みで手取り16万円以上になる最小額）
const MONTHLY = 197000;
const r = calcTakeHome(MONTHLY * 12);

// 総務省「家計調査（家計収支編）2025年」単身世帯 第2表 勤労者世帯・34歳以下（1か月平均・円）
const KAKEI_AGE = 27.2;
const CONSUMPTION = 179225;
const HOUSING = 34489;
const RENT_PAY_SHARE = 77.4;
const nonHousing = CONSUMPTION - HOUSING;
const BASIC = 41938 + 8147 + 21172 + 6956; // 食料・光熱水道・交通通信・保健医療の平均の合計（当サイトでの区分）

// 総務省「令和5年 住宅・土地統計調査」第123-1表 借家に住む1人世帯（住宅の建て方の総数）
// 家賃の累積割合（%）は、家賃「不詳」を除いた世帯数を分母に当サイトで計算
const RENT_DIST = [
  { area: "全国", households: 11849000, avg: 52510, u30: 16.5, u40: 30.0, u50: 46.8, u60: 65.1, u70: 79.2 },
  { area: "東京都", households: 2310200, avg: 73684, u30: 9.5, u40: 13.4, u50: 19.2, u60: 32.4, u70: 48.3 },
  { area: "大阪府", households: 1069600, avg: 52109, u30: 13.2, u40: 26.9, u50: 46.3, u60: 64.6, u70: 82.0 },
  { area: "愛知県", households: 692200, avg: 49300, u30: 15.1, u40: 28.6, u50: 47.2, u60: 70.4, u70: 86.7 },
  { area: "福岡県", households: 624300, avg: 45168, u30: 18.9, u40: 38.7, u50: 58.8, u60: 77.7, u70: 89.7 },
];
const SINGLE_ALL = 52510;
const SINGLE_TOKYO = 73684;

// 厚生労働省「令和8年度 地域別最低賃金 全国一覧」（改定額・円）
const MW = { avg: 1177, tokyo: 1280, min: 1085 };
const hoursPerMonth = (holidays: number) => (8 * (365 - holidays)) / 12;
const hourlyOf = (m: number, holidays: number) => m / hoursPerMonth(holidays);

const pctOf = (v: number) => `約${Math.round((v / TAKE) * 100)}%`;
const RENTS = [40000, 45000, 50000, SINGLE_ALL, 60000, SINGLE_TOKYO];
const signed = (v: number) => (v < 0 ? `−${yen(-v)}` : yen(v));

const faq = [
  {
    q: "手取り16万円で一人暮らしはできますか？",
    a: `総務省「家計調査 2025年」の単身世帯・勤労者・34歳以下の消費支出は月${yen(CONSUMPTION)}で、手取り16万円より${yen(CONSUMPTION - TAKE)}多い金額です。住居費を除いた支出は${yen(nonHousing)}で、手取り16万円から差し引くと家賃に回せるのは${yen(TAKE - nonHousing)}です。家賃を全国の1人世帯の平均${yen(SINGLE_ALL)}とする場合は、住居以外の支出を平均より月${yen(SINGLE_ALL - (TAKE - nonHousing))}抑える必要があります（当サイト計算）。`,
  },
  {
    q: "手取り16万円の家賃はいくらまでが目安ですか？",
    a: `家賃の割合について公的機関が示した基準は見当たりませんでした。家計調査の食料・光熱水道・交通通信・保健医療の平均の合計${yen(BASIC)}を払うと、家賃に回せるのは${yen(TAKE - BASIC)}です。令和5年 住宅・土地統計調査では、借家に住む1人世帯のうち家賃5万円未満は全国で46.8%、東京都で19.2%です（家賃不詳を除いて当サイト計算）。`,
  },
  {
    q: "手取り16万円の額面はいくらですか？",
    a: `東京都・協会けんぽ・独身・40歳未満・賞与なしの前提で、額面の月給${yen(MONTHLY)}（年収${yen(MONTHLY * 12)}）のとき手取りは月${yen(r.netMonthly)}です（令和8年の税制・保険料率で当サイト試算）。所得税は年${yen(r.incomeTax)}、住民税は年${yen(r.residentTax)}です。`,
  },
  {
    q: "手取り16万円は最低賃金と比べてどうですか？",
    a: `1日8時間・年間休日120日の場合、額面${yen(MONTHLY)}の時給換算は約${Math.floor(hourlyOf(MONTHLY, 120)).toLocaleString("ja-JP")}円です。令和8年度の最低賃金の全国加重平均${MW.avg.toLocaleString("ja-JP")}円は上回りますが、東京都の${MW.tokyo.toLocaleString("ja-JP")}円は下回ります。年間休日105日の場合は約${Math.floor(hourlyOf(MONTHLY, 105)).toLocaleString("ja-JP")}円で、全国加重平均も下回ります（当サイト計算）。`,
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "e-Stat 令和5年住宅・土地統計調査 第123-1表「住宅の建て方(5区分)、世帯人員(6区分)別住宅の１か月当たり家賃(19区分)別借家に居住する主世帯数及び１か月当たり家賃－全国、都道府県、21大都市」", url: "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040210064&fileKind=0" },
  { label: "e-Stat 家計調査（家計収支編）2025年 単身世帯 第2表「年齢階級別１世帯当たり１か月間の収入と支出（単身世帯）」", url: "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040424656&fileKind=4" },
  { label: "厚生労働省「令和8年度 地域別最低賃金 全国一覧」", url: "https://www.mhlw.go.jp/content/11200000/001753404.pdf" },
  { label: "厚生労働省「最低賃金に関するセルフチェックシート」（月給の時給換算の方法）", url: "https://www.mhlw.go.jp/content/11200000/001753408.xlsx" },
  { label: "厚生労働省「最低賃金の対象となる賃金」", url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/chingin/newpage_43898.html" },
];

const th = "p-3 text-right";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "手取り16万円の一人暮らし" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            手取り16万円で一人暮らしはできる？家賃別の残りと、家賃5万円未満の借家に住む単身世帯の割合（全国46.8%・東京都19.2%）
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: yen(TAKE - nonHousing), l: "住居以外を平均どおりに支出した場合に家賃に回せる額" },
              { v: "46.8%", l: "借家の1人世帯のうち家賃5万円未満（全国）" },
              { v: "19.2%", l: "同・東京都" },
              { v: yen(MONTHLY), l: "手取り16万円に必要な額面月給（当サイト試算）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            手取り16万円の一人暮らしは、<strong>住居以外の生活費を平均並みに使うと家賃に回せるのは約1.5万円で、家賃を払うには平均より支出を抑える必要があります</strong>。
            総務省「家計調査 2025年」の単身世帯・勤労者・34歳以下（平均{KAKEI_AGE}歳）の住居費を除いた支出は月{yen(nonHousing)}です。
            一方、令和5年 住宅・土地統計調査で借家に住む1人世帯の家賃を見ると、5万円未満は全国で46.8%、4万円未満は30.0%で、地方では家賃を抑えた部屋の選択肢が多い一方、東京都では5万円未満は19.2%にとどまります（家賃不詳を除いて当サイト計算）。
          </p>
          <p className="text-xs text-text-muted mt-3">
            住宅・土地統計調査・家計調査・最低賃金は、いずれも{CHECKED}に公表元で数値を確認しました。割合・差額は当サイトで計算しています。
          </p>
        </div>

        <h2>1人世帯の家賃帯の分布（5都府県）</h2>
        <p className="mb-4">
          令和5年 住宅・土地統計調査 第123-1表から、借家に住む1人世帯について「家賃が○万円未満の世帯の割合（累積）」を当サイトで計算しました。
          手取り16万円で現実的な家賃の部屋が、地域ごとにどの程度の割合を占めるかの目安になります。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">地域</th>
                <th className={th}>平均家賃</th>
                <th className={th}>3万円未満</th>
                <th className={th}>4万円未満</th>
                <th className={th}>5万円未満</th>
                <th className={th}>6万円未満</th>
                <th className="p-3 text-right rounded-tr-lg">7万円未満</th>
              </tr>
            </thead>
            <tbody>
              {RENT_DIST.map((x) => (
                <tr key={x.area} className="border-b border-gray-100">
                  <td className="p-3 whitespace-nowrap">{x.area}<span className="block text-[11px] text-text-muted">{x.households.toLocaleString("ja-JP")}世帯</span></td>
                  <td className="p-3 text-right whitespace-nowrap">{yen(x.avg)}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.u30.toFixed(1)}%</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.u40.toFixed(1)}%</td>
                  <td className="p-3 text-right whitespace-nowrap font-bold text-navy">{x.u50.toFixed(1)}%</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.u60.toFixed(1)}%</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.u70.toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※e-Stat 令和5年住宅・土地統計調査 第123-1表（住宅の建て方の総数・世帯人員1人）。世帯数は家賃不詳を含む総数、割合は家賃不詳を除いた世帯数を分母とした累積割合で、家賃0円の世帯を含みます（当サイト計算）。平均家賃は同表の「家賃0円を含む」平均です。借家には公営住宅・UR・社宅（給与住宅）を含むため、民間の賃貸住宅の募集家賃とは異なります。共益費・管理費は含みません。
        </p>
        <p className="mb-10">
          全国では借家に住む1人世帯の約3割が家賃4万円未満、半数近くが5万円未満です。福岡県では5万円未満が58.8%と5都府県で最も高く、東京都は19.2%で、東京都の1人世帯の半数以上は家賃7万円以上の部屋に住んでいます。
          手取り16万円で東京都の平均家賃{yen(SINGLE_TOKYO)}を払うと、手取りの{pctOf(SINGLE_TOKYO)}が家賃になります。
          47都道府県の平均家賃は<Link href="/knowledge/tedori-19man-yachin/" className="text-teal font-bold hover:underline">手取り19万円の家賃の目安</Link>に一覧でまとめています。
        </p>

        <h2>家賃別に見た手取り16万円の残り</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">家賃（月額）</th>
                <th className={th}>手取りに占める割合</th>
                <th className={th}>食料・光熱・交通通信・保健医療の平均を払った後</th>
                <th className="p-3 text-right rounded-tr-lg">住居以外を平均どおりに払った後</th>
              </tr>
            </thead>
            <tbody>
              {RENTS.map((v) => (
                <tr key={v} className={`border-b border-gray-100 ${v === SINGLE_ALL || v === SINGLE_TOKYO ? "bg-gray-50" : ""}`}>
                  <td className="p-3">{yen(v)}{v === SINGLE_ALL ? "（全国の平均）" : v === SINGLE_TOKYO ? "（東京都の平均）" : ""}</td>
                  <td className="p-3 text-right whitespace-nowrap">{pctOf(v)}</td>
                  <td className="p-3 text-right whitespace-nowrap">{signed(TAKE - v - BASIC)}</td>
                  <td className="p-3 text-right whitespace-nowrap">{signed(TAKE - v - nonHousing)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※当サイト計算。「4費目の平均」は家計調査の単身・勤労者・34歳以下の「食料」「光熱・水道」「交通・通信」「保健医療」の合計（{yen(BASIC)}）、「住居以外」は消費支出から住居を除いた{yen(nonHousing)}です。
        </p>
        <p className="mb-10">
          家賃5万円の場合、食料・光熱水道・交通通信・保健医療を平均どおりに払うと{yen(TAKE - 50000 - BASIC)}が残り、被服・日用品・娯楽・交際費・貯蓄はこの範囲でまかなうことになります。
          住居以外をすべて平均どおりに使うと、家賃4万円でも{yen(40000 + nonHousing - TAKE)}の不足です。
          家計調査の住居費{yen(HOUSING)}には家賃を払っていない世帯も含まれ、この年齢層で家賃・地代を払っている世帯は{RENT_PAY_SHARE}%です。
          手取り13万円・14万円の場合の費目別の比較は<Link href="/knowledge/tedori-13man-hitorigurashi/" className="text-teal font-bold hover:underline">手取り13万円の一人暮らし</Link>・<Link href="/knowledge/tedori-14man-hitorigurashi/" className="text-teal font-bold hover:underline">手取り14万円の一人暮らし</Link>にまとめています。
        </p>

        <h2>手取り16万円に必要な額面は月{yen(MONTHLY)}</h2>
        <p className="mb-4">
          東京都・協会けんぽ・独身・40歳未満・賞与なしの前提で、手取りが16万円以上になる最小の額面月給は{yen(MONTHLY)}（年収{yen(MONTHLY * 12)}）です（令和8年の税制・保険料率で当サイト試算）。
          毎月差し引かれるのは、健康保険料{yen(r.health / 12)}、厚生年金保険料{yen(r.pension / 12)}、雇用保険料{yen(r.employment / 12)}、所得税{yen(r.incomeTax / 12)}、住民税{yen(r.residentTax / 12)}で、手取りは{yen(r.netMonthly)}です。
          健康保険・厚生年金は報酬月額19.5万円以上21万円未満の区分（標準報酬月額20万円）で計算されます。
        </p>
        <p className="mb-10">
          額面月給と手取りの関係は<Link href="/knowledge/gesshu-16man-tedori/" className="text-teal font-bold hover:underline">月給16万円の手取り</Link>や<Link href="/knowledge/tedori-hayamihyo/" className="text-teal font-bold hover:underline">手取りの早見表</Link>でも確認できます。
          前年の所得が少なく住民税がかからない年は、同じ額面でも手取りは月{yen(r.netMonthly + r.residentTax / 12)}程度で、住民税の天引きが始まると手取りが月{yen(r.residentTax / 12)}ほど減ります（当サイト試算）。
        </p>

        <h2>額面19.7万円を最低賃金と比べると</h2>
        <p className="mb-4">
          月給制の場合、最低賃金を満たしているかは「月給÷1か月の所定労働時間数」で求めた時給で判断し、1か月の所定労働時間数は「1日の所定労働時間数×年間総労働日数÷12」で計算します（厚生労働省「最低賃金に関するセルフチェックシート」）。
          比べる月給からは、通勤手当・精皆勤手当・家族手当・残業代・賞与などを除きます（厚生労働省「最低賃金の対象となる賃金」）。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">働き方（1日8時間）</th>
                <th className={th}>額面{yen(MONTHLY)}の時給換算</th>
                <th className={th}>全国加重平均 {MW.avg.toLocaleString("ja-JP")}円</th>
                <th className="p-3 text-right rounded-tr-lg">東京都 {MW.tokyo.toLocaleString("ja-JP")}円</th>
              </tr>
            </thead>
            <tbody>
              {[105, 120, 125].map((h) => {
                const hr = hourlyOf(MONTHLY, h);
                return (
                  <tr key={h} className="border-b border-gray-100">
                    <td className="p-3">年間休日{h}日</td>
                    <td className="p-3 text-right whitespace-nowrap">約{Math.floor(hr).toLocaleString("ja-JP")}円</td>
                    <td className="p-3 text-right whitespace-nowrap">{hr >= MW.avg ? "上回る" : "下回る"}</td>
                    <td className="p-3 text-right whitespace-nowrap">{hr >= MW.tokyo ? "上回る" : "下回る"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※最低賃金は厚生労働省「令和8年度 地域別最低賃金 全国一覧」の改定額（{CHECKED}確認・同日時点で全都道府県が発効済み）。時給換算は当サイト計算です。全国加重平均は都道府県ごとの最低賃金を労働者数で加重した平均で、個々の勤務地に適用される額ではありません。
        </p>
        <p className="mb-10">
          年間休日120日・1日8時間で額面{yen(MONTHLY)}の場合、時給換算は約{Math.floor(hourlyOf(MONTHLY, 120)).toLocaleString("ja-JP")}円で、東京都の最低賃金{MW.tokyo.toLocaleString("ja-JP")}円を下回ります。
          東京都で1日8時間・年間休日120日働き、最低賃金どおりの月給{yen(Math.ceil(MW.tokyo * hoursPerMonth(120)))}を受け取った場合の手取りは{yen(calcTakeHome(Math.ceil(MW.tokyo * hoursPerMonth(120)) * 12).netMonthly)}です（当サイト試算）。
          勤務地が東京都でフルタイムの場合は、手取り16万円の求人の基本給と手当が最低賃金を満たしているかを確認することをおすすめします。
          収入を上げる方法としては、<Link href="/age/20s/" className="text-teal font-bold hover:underline">20代向けの転職エージェント</Link>で職種や勤務先を見直す方法があります。
        </p>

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
          <li><Link href="/knowledge/tedori-13man-hitorigurashi/" className="text-teal font-bold hover:underline">手取り13万円の一人暮らし</Link></li>
          <li><Link href="/knowledge/tedori-14man-hitorigurashi/" className="text-teal font-bold hover:underline">手取り14万円の一人暮らし</Link></li>
          <li><Link href="/knowledge/tedori-19man-yachin/" className="text-teal font-bold hover:underline">手取り19万円の家賃の目安</Link></li>
          <li><Link href="/knowledge/gesshu-16man-tedori/" className="text-teal font-bold hover:underline">月給16万円の手取り</Link></li>
          <li><Link href="/knowledge/tedori-240man/" className="text-teal font-bold hover:underline">年収240万円の手取り</Link></li>
          <li><Link href="/knowledge/tedori-hayamihyo/" className="text-teal font-bold hover:underline">手取りの早見表</Link></li>
          <li><Link href="/age/20s/" className="text-teal font-bold hover:underline">20代の転職エージェント比較</Link></li>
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
