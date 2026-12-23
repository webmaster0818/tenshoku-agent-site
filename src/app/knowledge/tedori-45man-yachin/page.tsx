import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { calcTakeHome, yen } from "@/data/take-home";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/tedori-45man-yachin/" },
  title: "手取り45万円の家賃の目安は？4人世帯の平均家賃7.9万円は手取りの18%・東京23区は15.1万円で34%【令和5年 住宅・土地統計調査】",
  description:
    "手取り45万円で住める家賃を、総務省「令和5年 住宅・土地統計調査」の世帯人数別の家賃で確かめました。4人世帯の平均家賃は全国79,445円（手取りの約18%）、東京都特別区部は151,431円（約34%）です。家賃15万円以上を払う世帯の割合、必要な額面（月594,000円）も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "手取り45万円の家賃の目安は？世帯人数別の平均家賃で比較【令和5年 住宅・土地統計調査】",
    description: "住宅・土地統計調査の世帯人数別・地域別の家賃で、手取り45万円の家賃負担を比較しています。",
  },
};

const CHECKED = "2026年12月23日";
const TAKE = 450000;

// 手取り45万円に必要な額面（東京都・協会けんぽ・独身・40歳未満・賞与なし。月給1,000円刻みで手取り45万円以上になる最小額）
const MONTHLY = 594000;
const r = calcTakeHome(MONTHLY * 12);
const MONTHLY40 = 599000; // 40歳以上（介護保険料あり）の場合
const r40 = calcTakeHome(MONTHLY40 * 12, true);

// 総務省「令和5年 住宅・土地統計調査」第123-1表 世帯人員別の1か月当たり家賃（借家全体・家賃0円を含む平均・円）
// s15：家賃が判明している世帯のうち、家賃15万円以上の世帯の割合（%・当サイト集計）
const AREAS = [
  { k: "全国", v: [52510, 67498, 73741, 79445], s15: [1.0, 3.7, 5.1, 7.3] },
  { k: "東京都特別区部", v: [78548, 114360, 130513, 151431], s15: [4.8, 20.6, 28.1, 34.6] },
  { k: "東京都", v: [73684, 104551, 118930, 137183], s15: [3.9, 16.4, 22.6, 29.2] },
  { k: "神奈川県", v: [60846, 82905, 90549, 97835], s15: [0.9, 4.5, 6.9, 12.6] },
  { k: "千葉県", v: [53770, 69722, 76798, 82510], s15: [0.2, 1.6, 3.3, 6.9] },
  { k: "埼玉県", v: [54231, 70796, 75678, 80069], s15: [0.2, 1.3, 1.9, 4.7] },
  { k: "大阪府", v: [52109, 66631, 75726, 80894], s15: [0.6, 1.8, 2.9, 4.6] },
  { k: "愛知県", v: [49300, 61366, 66544, 70154], s15: [0.3, 1.2, 2.0, 1.8] },
  { k: "福岡県", v: [45168, 56835, 62987, 66721], s15: [0.2, 0.6, 1.0, 2.1] },
];
const SIZES = ["1人", "2人", "3人", "4人"];

const pctOf = (v: number) => `約${Math.round((v / TAKE) * 100)}%`;

const faq = [
  {
    q: "手取り45万円の家賃はいくらが目安ですか？",
    a: `家賃の割合について公的機関が示した目安は見当たりませんでした。参考として、総務省「令和5年 住宅・土地統計調査」の4人世帯の平均家賃は全国で${yen(79445)}（手取り45万円の${pctOf(79445)}）、3人世帯で${yen(73741)}（${pctOf(73741)}）です。手取りの3割なら13.5万円、3分の1なら15万円になります（当サイト計算）。`,
  },
  {
    q: "手取り45万円で東京23区に家族で住めますか？",
    a: `同調査の東京都特別区部の平均家賃は、3人世帯で${yen(130513)}（${pctOf(130513)}）、4人世帯で${yen(151431)}（${pctOf(151431)}）です。特別区部の4人世帯の約35%が家賃15万円以上を払っており、全国の4人世帯（約7%）と比べて大きく高い水準です（当サイト集計）。`,
  },
  {
    q: "手取り45万円の額面はいくらですか？",
    a: `東京都・協会けんぽ・独身・40歳未満・賞与なしの前提で、額面の月給${yen(MONTHLY)}（年収${yen(MONTHLY * 12)}）のとき、手取りは月${yen(r.netMonthly)}です。40歳以上は介護保険料が加わるため、額面月給${yen(MONTHLY40)}が目安です（令和8年の税制・保険料率で当サイト試算）。`,
  },
  {
    q: "家賃に手取りの3分の1を使うのは高すぎますか？",
    a: "国土交通省の社会資本整備審議会の資料では、年収200万円以下の民営借家世帯の平均家賃負担率（37.3%）以上を「高家賃負担」と定義して分析しています。これは分析上の定義で、望ましい上限を示したものではありません。手取り45万円の3分の1（15万円）の家賃を払う4人世帯は、全国では約7%にとどまります。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "e-Stat 令和5年住宅・土地統計調査 第123-1表「住宅の建て方(5区分)、世帯人員(6区分)別住宅の１か月当たり家賃(19区分)別借家に居住する主世帯数及び１か月当たり家賃－全国、都道府県、21大都市」", url: "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040210064&fileKind=0" },
  { label: "総務省統計局「令和5年住宅・土地統計調査 住宅及び世帯に関する基本集計 結果の概要」", url: "https://www.stat.go.jp/data/jyutaku/2023/pdf/kihon_gaiyou.pdf" },
  { label: "国土交通省 社会資本整備審議会住宅宅地分科会 資料（高家賃負担の定義：家賃負担率37.3%）", url: "https://www.mlit.go.jp/common/001139782.pdf" },
];

const th = "p-3 text-right";
const LEFT = [80000, 100000, 120000, 135000, 150000, 180000];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "手取り45万円の家賃の目安" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            手取り45万円の家賃の目安は？4人世帯の平均家賃7.9万円は手取りの18%・東京23区は15.1万円で34%【令和5年 住宅・土地統計調査】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: yen(79445), l: `4人世帯の平均家賃（全国）＝手取りの${pctOf(79445)}` },
              { v: yen(151431), l: `4人世帯の平均家賃（東京都特別区部）＝手取りの${pctOf(151431)}` },
              { v: "約7%", l: "家賃15万円以上を払う4人世帯の割合（全国）" },
              { v: yen(MONTHLY), l: "手取り45万円に必要な額面月給（当サイト試算）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            手取り45万円の家賃は、<strong>全国の4人世帯の平均家賃{yen(79445)}（手取りの{pctOf(79445)}）、3人世帯の平均{yen(73741)}（{pctOf(73741)}）</strong>が一つの目安です。
            家賃の割合について国や公的機関が示した基準は見当たらず、「手取りの3分の1」などの目安は統計上の根拠がある数字ではありません。
            ただし住む地域で大きく変わり、<strong>東京都特別区部の4人世帯の平均は{yen(151431)}で、手取りの{pctOf(151431)}</strong>にあたります（当サイト計算）。
          </p>
          <p className="text-xs text-text-muted mt-3">
            家賃は総務省「令和5年 住宅・土地統計調査」（2023年10月1日現在）の世帯人数別の公表値で、{CHECKED}にe-Statの統計表で確認しました。割合は当サイトで計算・集計しています。
          </p>
        </div>

        <h2>世帯人数別の平均家賃と手取り45万円に占める割合</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left min-w-[8rem] rounded-tl-lg">地域</th>
                {SIZES.map((s, i) => (
                  <th key={s} className={`${th}${i === SIZES.length - 1 ? " rounded-tr-lg" : ""}`}>{s}世帯</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {AREAS.map((a) => (
                <tr key={a.k} className="border-b border-gray-100">
                  <td className="p-3">{a.k}</td>
                  {a.v.map((v, i) => (
                    <td key={i} className="p-3 text-right whitespace-nowrap">{yen(v)}<br /><span className="text-xs text-text-muted">{pctOf(v)}</span></td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※e-Stat 令和5年住宅・土地統計調査 第123-1表（借家に住む主世帯・家賃0円を含む平均）。民営借家のほか、公営住宅・UR・社宅（給与住宅）などを含みます。下段は手取り45万円に占める割合（当サイト計算）。
        </p>
        <p className="mb-10">
          全国では3人世帯で{pctOf(73741)}、4人世帯で{pctOf(79445)}と、平均的な家賃なら手取りの2割以下に収まります。
          一方で東京都特別区部では、2人世帯で{pctOf(114360)}、3人世帯で{pctOf(130513)}、4人世帯で{pctOf(151431)}となり、同じ世帯人数の全国平均と比べて1.7〜1.9倍の家賃です。
        </p>

        <h2>家賃15万円以上を払う世帯の割合</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left min-w-[8rem] rounded-tl-lg">地域</th>
                {SIZES.map((s, i) => (
                  <th key={s} className={`${th}${i === SIZES.length - 1 ? " rounded-tr-lg" : ""}`}>{s}世帯</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {AREAS.map((a) => (
                <tr key={a.k} className="border-b border-gray-100">
                  <td className="p-3">{a.k}</td>
                  {a.s15.map((v, i) => (
                    <td key={i} className={`p-3 text-right whitespace-nowrap ${v >= 20 ? "font-bold text-navy" : ""}`}>{v.toFixed(1)}%</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※第123-1表の家賃階級別の世帯数から当サイト集計。家賃「不詳」の世帯を除いた中での割合です。15万円は手取り45万円の3分の1にあたります。太字は20%以上。
        </p>
        <p className="mb-10">
          手取りの3分の1にあたる家賃15万円以上を払っている世帯は、全国の4人世帯でも約7%です。東京都特別区部では4人世帯の約35%、3人世帯の約28%が15万円以上を払っており、子育て世帯が23区内で借りる場合は、手取りの3分の1を超える家賃も珍しくないことが分かります。
          神奈川県・千葉県・埼玉県では4人世帯でも5〜13%程度にとどまります。
        </p>

        <h2>家賃別に見た手取り45万円の残り</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">家賃（月額）</th>
                <th className={th}>手取りに占める割合</th>
                <th className="p-3 text-right rounded-tr-lg">家賃を払った後の残り</th>
              </tr>
            </thead>
            <tbody>
              {LEFT.map((v) => (
                <tr key={v} className="border-b border-gray-100">
                  <td className="p-3">{yen(v)}</td>
                  <td className="p-3 text-right whitespace-nowrap">{pctOf(v)}</td>
                  <td className="p-3 text-right whitespace-nowrap">{yen(TAKE - v)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">※当サイト計算。共益費・管理費、駐車場代は含みません。</p>

        <h2>手取り45万円に必要な額面は月{yen(MONTHLY)}</h2>
        <p className="mb-4">
          東京都・協会けんぽ・独身・40歳未満・賞与なしの前提で、手取りが45万円以上になる最小の額面月給は{yen(MONTHLY)}（年収{yen(MONTHLY * 12)}）です（令和8年の税制・保険料率で当サイト試算）。
          この場合、健康保険料{yen(r.health / 12)}、厚生年金保険料{yen(r.pension / 12)}、雇用保険料{yen(r.employment / 12)}、所得税{yen(r.incomeTax / 12)}、住民税{yen(r.residentTax / 12)}が毎月差し引かれ、手取りは{yen(r.netMonthly)}です。
          40歳以上は介護保険料が加わるため、額面月給{yen(MONTHLY40)}で手取り{yen(r40.netMonthly)}になります。
        </p>
        <p className="mb-10">
          配偶者や子どもを扶養している場合は、配偶者控除・扶養控除で所得税・住民税が下がり、同じ額面でも手取りが増えます。この試算は扶養なしの前提です。
          手取りから額面を逆算した早見表は<Link href="/knowledge/tedori-hayamihyo/" className="text-teal font-bold hover:underline">手取りの早見表</Link>、近い金額は<Link href="/knowledge/tedori-gesshu-40man/" className="text-teal font-bold hover:underline">手取り40万円の額面</Link>・<Link href="/knowledge/gesshu-45man-tedori/" className="text-teal font-bold hover:underline">月収45万円の手取り</Link>に掲載しています。
        </p>

        <h2>家賃の目安を考えるときの注意</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "統計の平均家賃は公営住宅・社宅を含む", d: "第123-1表の平均は借家全体の値で、家賃が比較的安い公営住宅・UR・社宅も含みます。民間の賃貸物件を探す場合は、これより高くなる可能性があります。" },
            { t: "家賃のほかに共益費・初期費用がかかる", d: "共益費・管理費や駐車場代、入居時の敷金・礼金・仲介手数料などは、家賃とは別に必要です。" },
            { t: "手取りは扶養や住民税の有無で変わる", d: "扶養家族がいると税金が下がり、手取りは試算より多くなります。賞与がある場合は、年収ベースで家賃の負担を考えると実態に近づきます。" },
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
          <li><Link href="/knowledge/gesshu-45man-tedori/" className="text-teal font-bold hover:underline">月収45万円の手取り</Link></li>
          <li><Link href="/knowledge/tedori-gesshu-40man/" className="text-teal font-bold hover:underline">手取り40万円の額面</Link></li>
          <li><Link href="/knowledge/tedori-gesshu-50man/" className="text-teal font-bold hover:underline">手取り50万円の額面</Link></li>
          <li><Link href="/knowledge/tedori-19man-yachin/" className="text-teal font-bold hover:underline">手取り19万円の家賃の目安</Link></li>
          <li><Link href="/knowledge/jutaku-teate-ranking/" className="text-teal font-bold hover:underline">住宅手当の平均支給額 産業別ランキング</Link></li>
          <li><Link href="/knowledge/tedori-hayamihyo/" className="text-teal font-bold hover:underline">手取りの早見表</Link></li>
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
