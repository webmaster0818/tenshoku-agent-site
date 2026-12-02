import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { calcTakeHome, yen } from "@/data/take-home";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/tedori-13man-hitorigurashi/" },
  title: "手取り13万円で一人暮らしはできる？平均的な単身会社員より月4.9万円少ない家計を費目別に確認【家計調査 2025年】",
  description:
    "手取り13万円の一人暮らしを、総務省「家計調査 2025年」の単身・勤労者・34歳以下の支出と比べました。住居費を除いた支出144,736円だけで手取りを上回ります。外食・交際費など平均との差が大きい費目、家賃別の残り、必要な額面月158,000円と最低賃金の関係を掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "手取り13万円で一人暮らしはできる？平均的な単身会社員より月4.9万円少ない家計を費目別に確認【家計調査 2025年】",
    description: "家計調査の単身勤労者の支出の内訳と、手取り13万円の家計を比べています。",
  },
};

const CHECKED = "2026年12月2日";
const TAKE = 130000;

// 手取り13万円に必要な額面（東京都・協会けんぽ・独身・40歳未満・賞与なし。月給1,000円刻みで手取り13万円以上になる最小額）
const MONTHLY = 158000;
const r = calcTakeHome(MONTHLY * 12);

// 総務省「家計調査（家計収支編）2025年」単身世帯 第2表 勤労者世帯・34歳以下（1か月平均・円）
const KAKEI_AGE = 27.2;
const CONSUMPTION = 179225;
const HOUSING = 34489;
const RENT_PAY_SHARE = 77.4;
const FOOD = 41938;
const nonHousing = CONSUMPTION - HOUSING;
// 食料・光熱水道・交通通信・保健医療の平均の合計（当サイトでの区分）
const BASIC = 41938 + 8147 + 21172 + 6956;

// 同表の小分類のうち、金額が大きく、個人の選び方で増減しやすい費目（当サイトで抽出）
const DETAIL = [
  { k: "外食", group: "食料", v: 17996 },
  { k: "調理食品（総菜・弁当など）", group: "食料", v: 7357 },
  { k: "菓子類", group: "食料", v: 3702 },
  { k: "教養娯楽サービス（旅行・月謝・視聴料など）", group: "教養娯楽", v: 12913 },
  { k: "教養娯楽用品", group: "教養娯楽", v: 7854 },
  { k: "交際費", group: "その他の消費支出", v: 12742 },
  { k: "諸雑費（理美容など）", group: "その他の消費支出", v: 14993 },
  { k: "通信", group: "交通・通信", v: 6511 },
  { k: "自動車等関係費", group: "交通・通信", v: 6496 },
];
const detailSum = DETAIL.reduce((a, x) => a + x.v, 0);

// 総務省「令和5年 住宅・土地統計調査」第123-1表 1人世帯の1か月当たり家賃（借家全体・円）
const SINGLE_ALL = 52510;

// 厚生労働省「令和8年度 地域別最低賃金 全国一覧」（改定額・円）。沖縄県の発効日 令和8年12月2日で全都道府県が発効済み
const MW = { avg: 1177, tokyo: 1280, min: 1085 };
const hoursPerMonth = (holidays: number) => (8 * (365 - holidays)) / 12;
const hourlyOf = (m: number, holidays: number) => m / hoursPerMonth(holidays);
const hoursForMw = MONTHLY / MW.min; // 宮崎県の最低賃金を満たす月の所定労働時間の上限
const dailyForMw = (hoursForMw * 12) / 245; // 年間休日120日の場合の1日あたり

const pctOf = (v: number) => `約${Math.round((v / TAKE) * 100)}%`;
const RENTS = [30000, 35000, 40000, 45000, SINGLE_ALL];

const faq = [
  {
    q: "手取り13万円で一人暮らしはできますか？",
    a: `総務省「家計調査 2025年」の単身世帯・勤労者・34歳以下の消費支出は月${yen(CONSUMPTION)}で、手取り13万円を${yen(CONSUMPTION - TAKE)}上回ります。住居費を除いた支出でも${yen(nonHousing)}あり、家賃を払う前の段階で手取りを超えます。平均より支出を大きく抑える前提であれば生活は可能ですが、貯蓄や急な出費に回せる余裕はほとんど残りません（当サイト計算）。`,
  },
  {
    q: "手取り13万円の家賃はいくらまでが目安ですか？",
    a: `家賃の割合について公的機関が示した基準は見当たりませんでした。同調査の食料・光熱水道・交通通信・保健医療の平均の合計は${yen(BASIC)}で、これを払うと家賃に回せるのは${yen(TAKE - BASIC)}です。全国の1人世帯の平均家賃${yen(SINGLE_ALL)}では、この4費目だけで${yen(SINGLE_ALL + BASIC - TAKE)}不足します（当サイト計算）。`,
  },
  {
    q: "手取り13万円の額面はいくらですか？",
    a: `東京都・協会けんぽ・独身・40歳未満・賞与なしの前提で、額面の月給${yen(MONTHLY)}（年収${yen(MONTHLY * 12)}）のとき手取りは月${yen(r.netMonthly)}です（令和8年の税制・保険料率で当サイト試算）。この年収では令和8年分の所得税はかかりません。`,
  },
  {
    q: "フルタイムで手取り13万円は最低賃金違反ですか？",
    a: `1日8時間・年間休日120日の場合、額面${yen(MONTHLY)}の時給換算は約${Math.floor(hourlyOf(MONTHLY, 120))}円で、令和8年度の改定後に最も低い宮崎県の${MW.min.toLocaleString("ja-JP")}円を下回ります。基本給と対象となる手当の合計が${yen(MONTHLY)}であれば、全都道府県で最低賃金を下回る可能性があります。所定労働時間が月約${Math.floor(hoursForMw)}時間以下であれば宮崎県の最低賃金を満たす計算です（当サイト計算）。`,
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
  { label: "厚生労働省「令和8年度 地域別最低賃金 全国一覧」", url: "https://www.mhlw.go.jp/content/11200000/001753404.pdf" },
  { label: "厚生労働省「最低賃金に関するセルフチェックシート」（月給の時給換算の方法）", url: "https://www.mhlw.go.jp/content/11200000/001753408.xlsx" },
  { label: "厚生労働省「最低賃金の対象となる賃金」", url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/chingin/newpage_43898.html" },
];

const th = "p-3 text-right";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "手取り13万円の一人暮らし" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            手取り13万円で一人暮らしはできる？平均的な単身会社員より月4.9万円少ない家計を費目別に確認【家計調査 2025年】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: yen(nonHousing), l: "単身・勤労者・34歳以下の住居費を除いた支出（月平均）" },
              { v: `−${yen(CONSUMPTION - TAKE)}`, l: "手取り13万円と平均の消費支出の差" },
              { v: yen(17996), l: `外食の平均（食料の約${Math.round((17996 / FOOD) * 100)}%）` },
              { v: yen(MONTHLY), l: "手取り13万円に必要な額面月給（当サイト試算）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            手取り13万円の一人暮らしは、<strong>同じ年齢層の平均より月約4.9万円少ない支出に抑える必要があり、家賃を払う前の生活費だけで平均では手取りを超えます</strong>。
            総務省「家計調査 2025年」の単身世帯・勤労者・34歳以下（平均{KAKEI_AGE}歳）の消費支出は月{yen(CONSUMPTION)}、住居費を除くと{yen(nonHousing)}です。
            金額が大きく抑える余地があるのは外食（{yen(17996)}）・諸雑費（{yen(14993)}）・教養娯楽サービス（{yen(12913)}）・交際費（{yen(12742)}）で、手取り13万円の家計ではこれらの費目をどこまで抑えられるかが分かれ目になります（当サイト計算）。
          </p>
          <p className="text-xs text-text-muted mt-3">
            家計調査・住宅・土地統計調査・最低賃金は、いずれも{CHECKED}に公表元で数値を確認しました。差額・割合は当サイトで計算しています。
          </p>
        </div>

        <h2>平均の支出のうち、増減しやすい費目の内訳</h2>
        <p className="mb-4">
          家計調査の単身・勤労者・34歳以下の支出から、金額が大きく、個人の選び方で増減しやすい小分類を当サイトで9つ抜き出しました。
          9費目の合計は{yen(detailSum)}で、手取り13万円の{pctOf(detailSum)}にあたります。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">費目（小分類）</th>
                <th className="p-3 text-left">属する大分類</th>
                <th className={th}>平均支出（月額）</th>
                <th className="p-3 text-right rounded-tr-lg">手取り13万円に占める割合</th>
              </tr>
            </thead>
            <tbody>
              {DETAIL.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-text-muted">{x.group}</td>
                  <td className="p-3 text-right whitespace-nowrap">{yen(x.v)}</td>
                  <td className="p-3 text-right whitespace-nowrap">{pctOf(x.v)}</td>
                </tr>
              ))}
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy">
                <td className="p-3" colSpan={2}>9費目の合計</td>
                <td className="p-3 text-right whitespace-nowrap">{yen(detailSum)}</td>
                <td className="p-3 text-right whitespace-nowrap">{pctOf(detailSum)}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※e-Stat 家計調査（家計収支編）2025年 単身世帯 第2表（勤労者世帯・34歳以下・1か月平均）。費目の選び方と割合は当サイトによるものです。括弧内の例示は家計調査の収支項目分類の一般的な内容で、すべてを網羅するものではありません。
        </p>
        <p className="mb-10">
          食料{yen(FOOD)}のうち外食が{yen(17996)}、調理食品が{yen(7357)}で、合わせて食料の約{Math.round(((17996 + 7357) / FOOD) * 100)}%を占めます。
          通信（{yen(6511)}）はスマートフォンの料金プラン、自動車等関係費（{yen(6496)}）は車の保有の有無で大きく変わる費目です。
          住居費を除いた平均支出{yen(nonHousing)}から9費目を半分に抑えると{yen(nonHousing - detailSum / 2)}となり、手取り13万円から差し引いて家賃に回せるのは{yen(TAKE - (nonHousing - detailSum / 2))}です（当サイト計算）。
        </p>

        <h2>家賃別に見た手取り13万円の残り</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">家賃（月額）</th>
                <th className={th}>手取りに占める割合</th>
                <th className={th}>家賃を払った後の残り</th>
                <th className="p-3 text-right rounded-tr-lg">食料・光熱・交通通信・保健医療の平均を払った後</th>
              </tr>
            </thead>
            <tbody>
              {RENTS.map((v) => (
                <tr key={v} className={`border-b border-gray-100 ${v === SINGLE_ALL ? "bg-gray-50" : ""}`}>
                  <td className="p-3">{yen(v)}{v === SINGLE_ALL ? "（1人世帯の平均）" : ""}</td>
                  <td className="p-3 text-right whitespace-nowrap">{pctOf(v)}</td>
                  <td className="p-3 text-right whitespace-nowrap">{yen(TAKE - v)}</td>
                  <td className="p-3 text-right whitespace-nowrap">{TAKE - v - BASIC < 0 ? `−${yen(BASIC + v - TAKE)}` : yen(TAKE - v - BASIC)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※当サイト計算。右端の列は、家計調査の単身・勤労者・34歳以下の「食料」「光熱・水道」「交通・通信」「保健医療」の平均の合計（{yen(BASIC)}）を差し引いた残りです。共益費・管理費は含みません。1人世帯の平均家賃は令和5年 住宅・土地統計調査 第123-1表（公営住宅・社宅を含む借家全体）。
        </p>
        <p className="mb-10">
          家賃3万円であれば、4費目を平均どおりに払った後に{yen(TAKE - 30000 - BASIC)}が残ります。家賃5万円台になると、この4費目の平均だけで手取りを使い切ります。
          家計調査の住居費{yen(HOUSING)}は、家賃・地代を払っていない世帯（実家・持家など）も含めた平均で、この年齢層で家賃・地代を払っている世帯は{RENT_PAY_SHARE}%です。
          家賃帯ごとの単身世帯の割合は<Link href="/knowledge/tedori-16man-hitorigurashi/" className="text-teal font-bold hover:underline">手取り16万円の一人暮らし</Link>に、都道府県別の平均家賃は<Link href="/knowledge/tedori-19man-yachin/" className="text-teal font-bold hover:underline">手取り19万円の家賃の目安</Link>にまとめています。
        </p>

        <h2>手取り13万円に必要な額面は月{yen(MONTHLY)}</h2>
        <p className="mb-4">
          東京都・協会けんぽ・独身・40歳未満・賞与なしの前提で、手取りが13万円以上になる最小の額面月給は{yen(MONTHLY)}（年収{yen(MONTHLY * 12)}）です（令和8年の税制・保険料率で当サイト試算）。
          毎月差し引かれるのは、健康保険料{yen(r.health / 12)}、厚生年金保険料{yen(r.pension / 12)}、雇用保険料{yen(r.employment / 12)}、住民税{yen(r.residentTax / 12)}で、手取りは{yen(r.netMonthly)}です。
          健康保険・厚生年金は報酬月額15.5万円以上16.5万円未満の区分（標準報酬月額16万円）で計算されます。
        </p>
        <p className="mb-10">
          前年の所得が少なく住民税がかからない年は、同じ額面でも手取りは月{yen(r.netMonthly + r.residentTax / 12)}程度です。
          住民税の天引きが始まると手取りが月{yen(r.residentTax / 12)}ほど減るため、1年目の手取りを基準に家賃を決めると2年目に家計が苦しくなる点に注意が必要です（当サイト試算）。
        </p>

        <h2>額面15.8万円は最低賃金を満たしているか</h2>
        <p className="mb-4">
          月給制の場合、最低賃金を満たしているかは「月給÷1か月の所定労働時間数」で求めた時給で判断し、1か月の所定労働時間数は「1日の所定労働時間数×年間総労働日数÷12」で計算します（厚生労働省「最低賃金に関するセルフチェックシート」）。
          比べる月給からは、通勤手当・精皆勤手当・家族手当・残業代・賞与などを除きます（厚生労働省「最低賃金の対象となる賃金」）。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">働き方（1日8時間）</th>
                <th className={th}>月の所定労働時間</th>
                <th className={th}>額面{yen(MONTHLY)}の時給換算</th>
                <th className="p-3 text-right rounded-tr-lg">宮崎県 {MW.min.toLocaleString("ja-JP")}円との差</th>
              </tr>
            </thead>
            <tbody>
              {[105, 120, 125].map((h) => {
                const hr = hourlyOf(MONTHLY, h);
                return (
                  <tr key={h} className="border-b border-gray-100">
                    <td className="p-3">年間休日{h}日</td>
                    <td className="p-3 text-right whitespace-nowrap">約{hoursPerMonth(h).toFixed(1)}時間</td>
                    <td className="p-3 text-right whitespace-nowrap">約{Math.floor(hr).toLocaleString("ja-JP")}円</td>
                    <td className="p-3 text-right whitespace-nowrap">−{Math.ceil(MW.min - hr).toLocaleString("ja-JP")}円</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※最低賃金は厚生労働省「令和8年度 地域別最低賃金 全国一覧」の改定額（{CHECKED}確認）。最も低いのは宮崎県の{MW.min.toLocaleString("ja-JP")}円で、最後に発効した沖縄県（令和8年12月2日）を含め、{CHECKED}時点で全都道府県の改定額が発効しています。時給換算は当サイト計算です。
        </p>
        <p className="mb-10">
          1日8時間のフルタイムでは、年間休日125日でも額面{yen(MONTHLY)}の時給換算は宮崎県の最低賃金を下回ります。
          宮崎県の{MW.min.toLocaleString("ja-JP")}円を満たすには月の所定労働時間が約{Math.floor(hoursForMw)}時間以下である必要があり、年間休日120日なら1日約{dailyForMw.toFixed(1)}時間の勤務に相当します（当サイト計算）。
          フルタイムで基本給と対象となる手当の合計が月15.8万円程度の場合は、勤務地の最低賃金と照らし合わせて確認することをおすすめします。
          全国加重平均の最低賃金{MW.avg.toLocaleString("ja-JP")}円で1日8時間・年間休日120日働いた場合の月給は{yen(Math.ceil(MW.avg * hoursPerMonth(120)))}、手取りは{yen(calcTakeHome(Math.ceil(MW.avg * hoursPerMonth(120)) * 12).netMonthly)}となり、手取り13万円を上回ります。
          収入を上げる選択肢として、未経験から応募できる求人を扱う<Link href="/age/20s/" className="text-teal font-bold hover:underline">20代向けの転職エージェント</Link>で職種や勤務先を見直す方法もあります。
        </p>

        <h2>手取り13万円の家計を考えるときの注意</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "平均は収入の多い人も含む", d: `家計調査の単身・勤労者・34歳以下の可処分所得の平均は月${yen(311571)}で、手取り13万円の2倍を超えます。平均の支出は収入の多い人の支出も含むため、手取り13万円の家計の目標値としては高めに出ます。` },
            { t: "住居費の平均は家賃を払っていない人も含む", d: `住居費の平均${yen(HOUSING)}は、家賃・地代を払っていない世帯も含めた値です。賃貸で一人暮らしをする場合、実際の住居費はこれより高くなるのが一般的です。` },
            { t: "初期費用と急な出費の備えが別に必要", d: "敷金・礼金・仲介手数料・引っ越し代、家電の買い替えや医療費などは毎月の生活費とは別にかかります。毎月の残りがほとんどない家計では、こうした出費に備える貯蓄をどう確保するかを先に決めておく必要があります。" },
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
          <li><Link href="/knowledge/tedori-14man-hitorigurashi/" className="text-teal font-bold hover:underline">手取り14万円の一人暮らし</Link></li>
          <li><Link href="/knowledge/tedori-16man-hitorigurashi/" className="text-teal font-bold hover:underline">手取り16万円の一人暮らし</Link></li>
          <li><Link href="/knowledge/tedori-19man-yachin/" className="text-teal font-bold hover:underline">手取り19万円の家賃の目安</Link></li>
          <li><Link href="/knowledge/gesshu-16man-tedori/" className="text-teal font-bold hover:underline">月給16万円の手取り</Link></li>
          <li><Link href="/knowledge/tedori-200man/" className="text-teal font-bold hover:underline">年収200万円の手取り</Link></li>
          <li><Link href="/knowledge/tedori-hayamihyo/" className="text-teal font-bold hover:underline">手取りの早見表</Link></li>
          <li><Link href="/knowledge/biyoshi-yametai/" className="text-teal font-bold hover:underline">美容師を辞めたいときに確認すること</Link></li>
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
