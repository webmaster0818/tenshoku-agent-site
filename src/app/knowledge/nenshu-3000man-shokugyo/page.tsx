import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { COMPANIES } from "@/data/company-list";
import { NTA_R7 } from "@/data/take-home";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/nenshu-3000man-shokugyo/" },
  title: "年収3000万円の職業は？統計の6,583区分で超えるのは大企業の経営・金融・保険専門職の3区分だけ【令和7年 賃金構造基本統計調査】",
  description:
    "厚生労働省「令和7年 賃金構造基本統計調査」の職種・年齢・企業規模別6,583区分をすべて計算しました。平均年収3,000万円を超えるのは、1,000人以上の企業の経営・金融・保険専門職45〜59歳の3区分だけです。医師・航空機操縦士の値も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "年収3000万円の職業は？統計で超えるのは3区分だけ【令和7年】",
    description: "賃金構造基本統計調査の職種・年齢階級・企業規模別の全区分から、平均年収3,000万円を超える職業を算出しています。",
  },
};

const CHECKED = "2026年12月5日";

// 厚生労働省「令和7年 賃金構造基本統計調査」（職種）第5表 職種（小分類）・年齢階級別（男女計・産業計）
// [所定内給与額（千円・6月分）, 年間賞与その他特別給与額（千円・令和6年1年間）, 労働者数（十人）]
type Cell = { job: string; age: string; size: string; m: number; b: number; w: number };
const annual = (m: number, b: number) => (m * 12 + b) / 10;
const f1 = (v: number) => `約${(Math.round(v * 10) / 10).toLocaleString("ja-JP", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}万円`;
const ppl = (w: number) => `${(w * 10).toLocaleString("ja-JP")}人`;

// 年齢階級別×企業規模別（企業規模計・1,000人以上・100〜999人・10〜99人）の数値がある区分の数（当サイトで集計）
const AGE_CELLS = 6583;

// 平均年収が2,500万円以上となる区分（全8区分・当サイト計算の降順）
const TOP: Cell[] = [
  { job: "その他の経営・金融・保険専門職業従事者", age: "55〜59歳", size: "1,000人以上", m: 2180.0, b: 15055.8, w: 95 },
  { job: "その他の経営・金融・保険専門職業従事者", age: "45〜49歳", size: "1,000人以上", m: 2081.1, b: 13799.1, w: 273 },
  { job: "その他の経営・金融・保険専門職業従事者", age: "50〜54歳", size: "1,000人以上", m: 2019.0, b: 13519.2, w: 90 },
  { job: "医師", age: "60〜64歳", size: "10〜99人", m: 2275.7, b: 72.4, w: 146 },
  { job: "航空機操縦士", age: "55〜59歳", size: "1,000人以上", m: 2020.5, b: 3102.6, w: 115 },
  { job: "医師", age: "35〜39歳", size: "10〜99人", m: 2241.1, b: 68.7, w: 15 },
  { job: "航空機操縦士", age: "55〜59歳", size: "企業規模計", m: 1966.0, b: 2995.8, w: 122 },
  { job: "航空機操縦士", age: "60〜64歳", size: "1,000人以上", m: 1748.1, b: 4035.0, w: 1 },
];
const OVER_3000 = TOP.filter((x) => annual(x.m, x.b) >= 3000);

// 同じ職種の企業規模計（年齢階級別）
const KEIEI_ALL: Cell[] = [
  { job: "その他の経営・金融・保険専門職業従事者", age: "45〜49歳", size: "企業規模計", m: 1128.8, b: 6300.7, w: 708 },
  { job: "その他の経営・金融・保険専門職業従事者", age: "50〜54歳", size: "企業規模計", m: 836.1, b: 3649.4, w: 511 },
  { job: "その他の経営・金融・保険専門職業従事者", age: "55〜59歳", size: "企業規模計", m: 1039.7, b: 4992.4, w: 407 },
];

// 職種全体（年齢計・企業規模計）の上位3職種
const TOTAL_TOP = [
  { job: "航空機操縦士", m: 1179.5, b: 1604.3 },
  { job: "医師", m: 1027.7, b: 1164.1 },
  { job: "その他の経営・金融・保険専門職業従事者", m: 714.3, b: 2435.2 },
];

// 国税庁 第16表：年収2,500万円超（千人）
const OVER_2500 = NTA_R7.bands[13].n;
const OVER_2500_SHARE = `${((OVER_2500 / NTA_R7.total) * 100).toFixed(2)}%`;

// 当サイト掲載企業のうち、有価証券報告書の平均年間給与が最も高い企業（企業一覧の掲載値から自動算出）
const TOP_COMPANY = COMPANIES.filter((c) => c.salary.includes("有価証券報告書"))
  .map((c) => {
    const v = c.salary.match(/([\d,]+)万円/);
    return { name: c.name, slug: c.slug, v: v ? Number(v[1].replace(/,/g, "")) : 0 };
  })
  .sort((a, b) => b.v - a.v)[0];

const faq = [
  {
    q: "平均年収が3,000万円を超える職業はありますか？",
    a: `厚生労働省「令和7年 賃金構造基本統計調査」の職種（小分類）別の平均では、3,000万円を超える職業はありません。年齢階級・企業規模別の${AGE_CELLS.toLocaleString("ja-JP")}区分まで分けると、企業規模1,000人以上の「その他の経営・金融・保険専門職業従事者」の45〜49歳・50〜54歳・55〜59歳の${OVER_3000.length}区分だけが3,000万円を超えます（所定内給与額×12か月＋年間賞与・男女計・当サイト計算）。`,
  },
  {
    q: "年収3,000万円の会社員はどのくらいいますか？",
    a: `国税庁「令和7年分 民間給与実態統計調査」の給与階級は2,500万円超が最上位で、3,000万円超の人数は公表されていません。1年を通じて勤務した給与所得者${(NTA_R7.total / 10).toLocaleString("ja-JP")}万人のうち、2,500万円超は約${(OVER_2500 / 10).toFixed(1)}万人（${OVER_2500_SHARE}）です。`,
  },
  {
    q: "医師やパイロットは年収3,000万円に届きますか？",
    a: `同調査の雇用されている医師で最も高い区分は、企業規模10〜99人の60〜64歳で${f1(annual(TOP[3].m, TOP[3].b))}です。航空機操縦士は1,000人以上の55〜59歳の${f1(annual(TOP[4].m, TOP[4].b))}が最も高く、いずれも平均で3,000万円には届きません。開業医の所得はこの調査に含まれません。`,
  },
  {
    q: "年収3,000万円の手取りはいくらですか？",
    a: "当サイトの試算（令和8年の税制・東京都・協会けんぽ・独身）では、年収3,000万円の手取りは約1,775.1万円、月約147.9万円です。詳しくは年収3000万円の手取りのページに掲載しています。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "e-Stat 令和7年 賃金構造基本統計調査 一般労働者 職種 第5表「職種（小分類）、年齢階級別きまって支給する現金給与額、所定内給与額及び年間賞与その他特別給与額（産業計）」", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421120" },
  { label: "厚生労働省「令和8年 賃金構造基本統計調査 業種別主な職種早見表」（1189 の記入例）", url: "https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/detail/dl/20260626-detail-03.pdf" },
  { label: "国税庁 令和7年分 民間給与実態統計調査（第16表 給与階級別給与所得者数・構成割合）", url: "https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/pdf/2025_001.pdf" },
];

function CellTable({ rows }: { rows: Cell[] }) {
  return (
    <div className="overflow-x-auto mb-4">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-navy text-white">
            <th className="p-3 text-left rounded-tl-lg">職種</th>
            <th className="p-3 text-left">年齢・企業規模</th>
            <th className="p-3 text-right">月給（所定内）</th>
            <th className="p-3 text-right">年間賞与</th>
            <th className="p-3 text-right">年収</th>
            <th className="p-3 text-right rounded-tr-lg">労働者数</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((x) => {
            const a = annual(x.m, x.b);
            return (
              <tr key={x.job + x.age + x.size} className="border-b border-gray-100">
                <td className="p-3">{x.job}</td>
                <td className="p-3 whitespace-nowrap">{x.age}・{x.size}</td>
                <td className="p-3 text-right whitespace-nowrap">{(x.m / 10).toFixed(1)}万円</td>
                <td className="p-3 text-right whitespace-nowrap">{(x.b / 10).toFixed(1)}万円</td>
                <td className={`p-3 text-right whitespace-nowrap ${a >= 3000 ? "font-bold text-navy" : ""}`}>{f1(a)}</td>
                <td className="p-3 text-right whitespace-nowrap">{ppl(x.w)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "年収3000万円の職業" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            年収3000万円の職業は？統計の6,583区分で超えるのは大企業の経営・金融・保険専門職の3区分だけ【令和7年】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "0職種", l: "職種全体の平均で3,000万円超" },
              { v: `${OVER_3000.length}区分`, l: `年齢・企業規模別${AGE_CELLS.toLocaleString("ja-JP")}区分のうち3,000万円超` },
              { v: f1(annual(TOP[0].m, TOP[0].b)), l: "最高 経営・金融・保険専門職 55〜59歳・1,000人以上" },
              { v: OVER_2500_SHARE, l: "年収2,500万円超の給与所得者の割合" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            厚生労働省「令和7年 賃金構造基本統計調査」の職種（小分類）別の平均で、年収が3,000万円を超える職業はありません。
            当サイトで職種・年齢階級・企業規模別の{AGE_CELLS.toLocaleString("ja-JP")}区分をすべて計算したところ、
            <strong>3,000万円を超えるのは企業規模1,000人以上の「その他の経営・金融・保険専門職業従事者」45〜59歳の{OVER_3000.length}区分だけ</strong>でした。
            医師・航空機操縦士は最も高い区分でも約2,700万円台です。給与所得者全体では、年収2,500万円超の人が{OVER_2500_SHARE}です（国税庁 民間給与実態統計調査）。
          </p>
          <p className="text-xs text-text-muted mt-3">
            算出方法：所定内給与額（令和7年6月分）×12か月＋年間賞与その他特別給与額（令和6年の1年間）。残業代などの超過労働給与は含みません。
            統計値は{CHECKED}にe-Statの公表資料（第5表のExcelファイル）で確認し、年収は当サイトで計算しています。
          </p>
        </div>

        <h2>平均年収2,500万円以上の区分は8つ</h2>
        <p className="mb-4">
          {AGE_CELLS.toLocaleString("ja-JP")}区分を年収の高い順に並べると、2,500万円以上は次の8区分です。3,000万円を超えるのは上位3区分で、4位以下は約2,500万〜2,740万円に集まっています。
        </p>
        <CellTable rows={TOP} />
        <p className="text-xs text-text-muted mb-10">
          ※e-Stat 令和7年 賃金構造基本統計調査 職種 第5表（一般労働者・男女計・産業計）。労働者数は調査結果から推計された人数（十人単位の公表値を10倍）です。推計労働者数が数十人の区分（医師35〜39歳・10〜99人、航空機操縦士60〜64歳・1,000人以上）は参考値です。
        </p>

        <h2>3,000万円を超えるのは賞与が1,300万円を超える区分</h2>
        <p className="mb-4">
          3,000万円を超える3区分は、いずれも月給（所定内給与額）が約200万〜218万円、年間賞与が約1,352万〜1,506万円で、年収の3分の1以上を賞与が占めます。
          同じ職種でも企業規模計で見ると、年収は次のとおり2,000万円を下回ります。
        </p>
        <CellTable rows={KEIEI_ALL} />
        <p className="mb-4">
          厚生労働省の「業種別主な職種早見表」では、職種番号1189「その他の経営・金融・保険専門職業従事者」に社会保険労務士・中小企業診断士・経営コンサルタントなどを記入するよう案内しています（
          <a href="https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/detail/dl/20260626-detail-03.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">業種別主な職種早見表</a>）。
          ただし、1,000人以上の企業でどの業種のどの職務がこの区分に記入されたかは統計から分かりません。3区分の推計労働者数は合計{ppl(OVER_3000.reduce((s, x) => s + x.w, 0))}で、
          特定の資格や職業名に置き換えて「この職業なら3,000万円」と読まないことをおすすめします。
        </p>
        <p className="mb-10">
          年齢計・企業規模計の職種平均では、航空機操縦士{f1(annual(TOTAL_TOP[0].m, TOTAL_TOP[0].b))}、医師{f1(annual(TOTAL_TOP[1].m, TOTAL_TOP[1].b))}、
          その他の経営・金融・保険専門職業従事者{f1(annual(TOTAL_TOP[2].m, TOTAL_TOP[2].b))}が上位3職種です。職種平均では3,000万円の半分程度にとどまります。
          航空機操縦士・医師の年齢階級別の値は<Link href="/knowledge/nenshu-2000man-shokugyo/" className="text-teal font-bold hover:underline">年収2000万円の職業</Link>に掲載しています。
        </p>

        <h2>医師は所定内給与だけで年2,700万円台の区分がある</h2>
        <p className="mb-10">
          医師の企業規模10〜99人・60〜64歳は、所定内給与額が月{(TOP[3].m / 10).toFixed(1)}万円と全区分で最も高く、賞与は{(TOP[3].b / 10).toFixed(1)}万円にとどまります。
          年収は{f1(annual(TOP[3].m, TOP[3].b))}で、賞与の大きい大企業の区分とは構成が異なります（推計{ppl(TOP[3].w)}）。
          雇用されている医師全体の平均は{f1(annual(TOTAL_TOP[1].m, TOTAL_TOP[1].b))}で、3,000万円を超える区分はありません。開業医の所得はこの調査の対象外です。
        </p>

        <h2>年収2,500万円超の給与所得者は約{(OVER_2500 / 10).toFixed(1)}万人</h2>
        <p className="mb-4">
          国税庁「令和7年分 民間給与実態統計調査」第16表の給与階級は「2,500万円超」が最上位で、3,000万円超だけの人数は公表されていません。
          1年を通じて勤務した給与所得者{(NTA_R7.total / 10).toLocaleString("ja-JP")}万人のうち、2,500万円超は約{(OVER_2500 / 10).toFixed(1)}万人（{OVER_2500_SHARE}）です。
          年収3,000万円の給与所得者は、この約{(OVER_2500 / 10).toFixed(1)}万人よりさらに少ないことになります。
        </p>
        <p className="mb-10">
          企業ごとの平均では、当サイトの<Link href="/company/" className="text-teal font-bold hover:underline">企業一覧</Link>に掲載している企業のうち、有価証券報告書の平均年間給与が最も高いのは
          <Link href={`/company/${TOP_COMPANY.slug}/`} className="text-teal font-bold hover:underline">{TOP_COMPANY.name}</Link>の約{TOP_COMPANY.v.toLocaleString("ja-JP")}万円で、3,000万円を超える企業はありません（提出会社単体の値）。
          統計上の平均で3,000万円を超えるのはごく一部の区分に限られるため、実際に年収3,000万円を得ている人の多くは、役職・成果報酬・勤務先の個別の事情によるものと考えられます。
        </p>

        <h2>統計を読むときの注意</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "役員・開業医・個人事業主は含まれない", d: "賃金構造基本統計調査は、常用労働者10人以上の事業所に雇用されている労働者が対象です。会社役員の報酬、開業医や独立した士業、フリーランスの所得は含まれません。" },
            { t: "人数の少ない区分は年によって大きく変わる", d: "3,000万円を超える3区分は推計労働者数が約900〜2,730人です。成果連動の賞与が大きい区分は年による振れも大きいため、複数年の推移で確かめることをおすすめします。" },
            { t: "年間賞与は前年1年間の実績", d: "年間賞与その他特別給与額は令和6年1年間の支給額で、6月分の月給と時点が異なります。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mb-10">
          年収3,000万円の手取りは<Link href="/knowledge/tedori-3000man/" className="text-teal font-bold hover:underline">年収3000万円の手取り</Link>で試算しています。
          144職種の順位は<Link href="/knowledge/shokugyo-nenshu-ranking/" className="text-teal font-bold hover:underline">職業別の年収ランキング</Link>に掲載しています。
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
          <li><Link href="/knowledge/nenshu-2000man-shokugyo/" className="text-teal font-bold hover:underline">年収2000万円の職業</Link></li>
          <li><Link href="/knowledge/nenshu-1000man-shokugyo/" className="text-teal font-bold hover:underline">平均年収1000万円を超える職業</Link></li>
          <li><Link href="/knowledge/tedori-3000man/" className="text-teal font-bold hover:underline">年収3000万円の手取り</Link></li>
          <li><Link href="/knowledge/shokugyo-nenshu-ranking/" className="text-teal font-bold hover:underline">職業別の年収ランキング</Link></li>
          <li><Link href="/type/high-class/" className="text-teal font-bold hover:underline">ハイクラス向け転職エージェントの比較</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも{CHECKED}に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
