import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/jutaku-eigyo-yametoke/" },
  title: "住宅営業はやめとけと言われる理由｜持家の着工は10年で29%減・不動産セールスの年収約628万円を統計で確認【国交省・厚労省】",
  description:
    "「住宅営業はやめとけ」と言われる理由を、建築着工統計、賃金構造基本統計調査、大手ハウスメーカー3社の有価証券報告書、雇用動向調査で確認しました。市場の縮小、年収、業績手当の比重、離職率を掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "住宅営業はやめとけ？持家の着工29%減・年収・離職率を統計で確認",
    description: "持家の新設着工は2025年に201,285戸で、10年前から29.0%減りました。営業職の年収と大手3社の平均年間給与も比較しています。",
  },
};

const CHECKED = "2026年12月15日";
const link = "text-teal font-bold hover:underline";
const n = (v: number) => v.toLocaleString("ja-JP");

// 国土交通省 建築着工統計 時系列表「利用関係別－新設住宅の戸数」（暦年）持家
const STARTS = [
  { y: "1973年（昭和48年・系列の最大）", v: 764996 },
  { y: "1996年（平成8年）", v: 643546 },
  { y: "2015年（平成27年）", v: 283366 },
  { y: "2020年（令和2年）", v: 261088 },
  { y: "2022年（令和4年）", v: 253287 },
  { y: "2024年（令和6年）", v: 218175 },
  { y: "2025年（令和7年）", v: 201285 },
];
const LATEST = 201285;

// 厚生労働省 令和7年 賃金構造基本統計調査 職種 第1表（産業計・企業規模計・男女計）
// [年齢, 勤続年数, 所定内実労働時間, 超過実労働時間, 所定内給与額（千円）, 年間賞与（千円）, 労働者数（十人）]
type Job = { k: string; note: string; age: number; ten: number; reg: number; ot: number; m: number; b: number; w: number };
const JOBS: Job[] = [
  { k: "その他の営業職業従事者", note: "不動産セールス員を含む", age: 42.4, ten: 13.6, reg: 163, ot: 10, m: 399.0, b: 1493.8, w: 90741 },
  { k: "販売類似職業従事者", note: "不動産仲介人・売買人を含む", age: 40.4, ten: 9.0, reg: 164, ot: 11, m: 406.0, b: 1438.4, w: 8865 },
  { k: "自動車営業職業従事者", note: "比較", age: 39.9, ten: 14.8, reg: 164, ot: 15, m: 347.1, b: 1268.3, w: 10953 },
  { k: "保険営業職業従事者", note: "比較", age: 46.8, ten: 10.8, reg: 145, ot: 1, m: 392.0, b: 680.3, w: 24761 },
];
const ALL = { m: 340.6, b: 1009.6 };
const annual = (m: number, b: number) => (m * 12 + b) / 10;
const f1 = (v: number) => `約${(Math.round(v * 10) / 10).toLocaleString("ja-JP", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}万円`;

// 各社 有価証券報告書「提出会社の状況」
const MAKERS = [
  { k: "大和ハウス工業", term: "第87期（2026年3月期）", emp: 16508, age: 40.7, ten: 15.7, pay: 11011469 },
  { k: "住友林業", term: "第86期（2025年12月期）", emp: 5581, age: 44.1, ten: 16.0, pay: 9755717 },
  { k: "積水ハウス", term: "第75期（2026年1月期）", emp: 14178, age: 43.5, ten: 16.2, pay: 9071924 },
];

const faq = [
  {
    q: "住宅営業はやめとけと言われるのはなぜですか？",
    a: `理由としてよく挙げられるのは、市場の縮小、成果による収入の変動、休日の働き方です。このうち公的統計で確認できるのは市場の縮小で、持家の新設着工戸数は2025年に${n(LATEST)}戸と、10年前（2015年）の${n(283366)}戸から29.0%減っています。収入の変動については、積水ハウスが有価証券報告書で「業績手当等の基準外賃金の割合が特に営業職は大きく」と説明しています。休日の働き方は公的統計で住宅営業だけを取り出せないため、当サイトでは確認できていません。`,
  },
  {
    q: "住宅営業の年収はどのくらいですか？",
    a: `住宅営業だけの公的統計はありません。厚生労働省の職種区分で不動産セールス員を含む「その他の営業職業従事者」の年収（所定内給与額×12か月＋年間賞与）は${f1(annual(399.0, 1493.8))}で、一般労働者全体の${f1(annual(ALL.m, ALL.b))}を上回ります（令和7年 賃金構造基本統計調査・当サイト計算）。大手ハウスメーカーの平均年間給与は、大和ハウス工業11,011,469円、住友林業9,755,717円、積水ハウス9,071,924円です（営業職以外を含む全従業員の平均）。`,
  },
  {
    q: "住宅営業の離職率は高いですか？",
    a: "職種別の離職率は公表されていません。令和7年 雇用動向調査の産業別の離職率は、建設業8.7%、不動産業・物品賃貸業12.1%で、いずれも産業計の13.7%を下回ります。ハウスメーカーは建設業に含まれることが多いものの、産業全体の値で、住宅営業という職種の離職率ではありません。",
  },
  {
    q: "住宅営業に資格は必要ですか？",
    a: "住宅の請負契約の営業に必須の資格はありません。土地や建売住宅の売買を扱う場合は、宅地建物取引業法で事務所ごとに一定数の宅地建物取引士を置くことが求められます。宅地建物取引士試験の令和8年度の受験者数は246,440人、合格者数は45,847人、合格率は18.6%でした（不動産適正取引推進機構）。",
  },
  {
    q: "住宅営業は未経験でも転職できますか？",
    a: "厚生労働省「一般職業紹介状況」の2026年10月の有効求人倍率（パートを含む常用）は、営業職業従事者で2.02倍、職業計で1.09倍です。営業職は求人が多い職種ですが、この統計は住宅営業に限ったものではなく、未経験者向けの求人の割合も分かりません。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "国土交通省 建築着工統計調査 時系列表 利用関係別－新設住宅の戸数（e-Stat）", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040405973" },
  { label: "厚生労働省 令和7年 賃金構造基本統計調査 職種 第1表（e-Stat）", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116" },
  { label: "厚生労働省 賃金構造基本統計調査 業種別主な職種早見表", url: "https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/detail/dl/20260626-detail-03.pdf" },
  { label: "厚生労働省 一般職業紹介状況 第21表 職業別労働市場関係指標（e-Stat）", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040533678" },
  { label: "厚生労働省 令和7年 雇用動向調査結果の概況 産業別の入職と離職", url: "https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/dl/kekka_gaiyo-02.pdf" },
  { label: "積水ハウス 有価証券報告書 第75期（EDINET）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100XZ22.pdf" },
  { label: "大和ハウス工業 有価証券報告書 第87期（EDINET）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YAZ5.pdf" },
  { label: "住友林業 有価証券報告書 第86期（EDINET）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100XTVO.pdf" },
  { label: "不動産適正取引推進機構 宅地建物取引士資格試験 試験実施概況", url: "https://www.retio.or.jp/wp-content/uploads/2026/12/2026_10years_result.pdf" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "住宅営業はやめとけと言われる理由" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            住宅営業はやめとけと言われる理由｜持家の着工は10年で29%減・不動産セールスの年収約628万円を統計で確認【国交省・厚労省】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: `${n(LATEST)}戸`, l: "持家の新設着工戸数（2025年）" },
              { v: "−29.0%", l: "10年前（2015年）との比較" },
              { v: f1(annual(399.0, 1493.8)), l: "不動産セールス員を含む営業職の年収（令和7年）" },
              { v: "8.7%", l: "建設業の離職率（令和7年・産業計13.7%）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            「住宅営業はやめとけ」と言われる理由のうち、公的統計で裏付けられるのは<strong>市場の縮小</strong>です。持家（個人が自分で住むために建てる住宅）の新設着工戸数は2025年に{n(LATEST)}戸で、10年前の2015年から<strong>29.0%減</strong>、1973年の最大値の約26%の水準です。
            一方、年収は不動産セールス員を含む営業職で{f1(annual(399.0, 1493.8))}と一般労働者全体の{f1(annual(ALL.m, ALL.b))}を上回り、離職率も建設業8.7%・不動産業12.1%と産業計の13.7%より低い値です。「やめとけ」の理由として挙げられる点がすべて統計で確認できるわけではありません。
          </p>
          <p className="text-xs text-text-muted mt-3">
            住宅営業だけを取り出した公的統計はないため、当サイトでは住宅営業を含む区分（職種・産業）の値で確認しています。各統計表と有価証券報告書は{CHECKED}に原本で確認しました。
          </p>
        </div>

        <h2>持家の新設着工戸数の推移</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年</th>
                <th className="p-3 text-right">持家の新設着工戸数</th>
                <th className="p-3 text-right rounded-tr-lg">2025年はこの年の何%か</th>
              </tr>
            </thead>
            <tbody>
              {STARTS.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className="p-3 text-right whitespace-nowrap">{n(x.v)}戸</td>
                  <td className="p-3 text-right whitespace-nowrap">{((LATEST / x.v) * 100).toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※国土交通省「建築着工統計調査」時系列表 利用関係別－新設住宅の戸数（暦年・{CHECKED}確認）。右列は当サイトの計算です。年度の系列では、令和7年度の持家は195,111戸（前年度比12.6%減）です。「持家」は建築主が自分で住むために建てる住宅で、注文住宅のほか、自己の土地に建てる住宅を含みます。</p>
        <p className="mb-10">
          持家の着工戸数は2020年代に入って減少が続き、2025年は2024年の{n(218175)}戸からさらに7.7%減りました。ハウスメーカーや工務店の住宅営業は、主にこの持家の受注を担う仕事です。市場全体が縮むなかで受注を確保する必要があることが、「厳しい」「やめとけ」と言われる背景の一つと考えられます。
          ただし、着工戸数は全国の合計で、会社ごとの受注や営業担当者1人あたりの件数は分かりません。
        </p>

        <h2>営業職の年収と労働時間（賃金構造基本統計調査）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職種</th>
                <th className="p-3 text-right">年収（計算値）</th>
                <th className="p-3 text-right">月の所定内／超過実労働時間</th>
                <th className="p-3 text-right">平均年齢</th>
                <th className="p-3 text-right rounded-tr-lg">勤続年数</th>
              </tr>
            </thead>
            <tbody>
              {JOBS.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3 font-bold text-navy">{x.k}<span className="block text-xs font-normal text-text-muted">{x.note}</span></td>
                  <td className="p-3 text-right whitespace-nowrap">{f1(annual(x.m, x.b))}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.reg}時間／{x.ot}時間</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.age}歳</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.ten}年</td>
                </tr>
              ))}
              <tr className="border-b border-gray-100">
                <td className="p-3 font-bold text-navy">一般労働者全体</td>
                <td className="p-3 text-right whitespace-nowrap">{f1(annual(ALL.m, ALL.b))}</td>
                <td className="p-3 text-right whitespace-nowrap">162時間／11時間</td>
                <td className="p-3 text-right whitespace-nowrap">44.4歳</td>
                <td className="p-3 text-right whitespace-nowrap">12.7年</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※厚生労働省「令和7年 賃金構造基本統計調査」職種 第1表（産業計・企業規模計・男女計）と産業大分類 第1表（産業計）。年収＝所定内給与額×12か月＋年間賞与その他特別給与額で、当サイトが計算しています。職種の区分は厚生労働省「業種別主な職種早見表」で、不動産セールス員は「その他の営業職業従事者」、不動産仲介人・売買人は「販売類似職業従事者」に分類されています。「その他の営業職業従事者」には不動産以外の営業職も含まれます。</p>
        <p className="mb-10">
          不動産セールス員を含む「その他の営業職業従事者」の所定内給与額は月399.0千円、年間賞与は1,493.8千円で、年収は{f1(annual(399.0, 1493.8))}です。超過実労働時間は月10時間で、一般労働者全体（11時間）と同程度でした。
          ただし、この統計の超過実労働時間は会社が把握している残業時間で、住宅営業に多いとされる土日の商談や、成果による収入の差は平均値からは読み取れません。
          営業職全体の求人倍率や職種別の比較は<Link href="/knowledge/mikeiken-eigyo-yametoke/" className={link}>未経験で営業はやめとけ？</Link>で確認しています。
        </p>

        <h2>大手ハウスメーカー3社の平均年間給与</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">会社（事業年度）</th>
                <th className="p-3 text-right">従業員数</th>
                <th className="p-3 text-right">平均年齢</th>
                <th className="p-3 text-right">平均勤続年数</th>
                <th className="p-3 text-right rounded-tr-lg">平均年間給与</th>
              </tr>
            </thead>
            <tbody>
              {MAKERS.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3 font-bold text-navy">{x.k}<span className="block text-xs font-normal text-text-muted">{x.term}</span></td>
                  <td className="p-3 text-right whitespace-nowrap">{n(x.emp)}人</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.age}歳</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.ten}年</td>
                  <td className="p-3 text-right whitespace-nowrap">{n(x.pay)}円</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※各社の有価証券報告書「提出会社の状況」（{CHECKED}確認）。平均年間給与は賞与及び基準外賃金を含み、営業職以外の従業員を含む全従業員の平均です。住友林業は2026年5月8日に訂正報告書を提出していますが、従業員の状況は訂正の対象外です。</p>
        <p className="mb-10">
          積水ハウスは有価証券報告書の男女間賃金差異の説明で、「当社の総賃金に占める業績手当等の基準外賃金の割合が特に営業職は大きく」と記載しています。営業職の収入は、業績に応じた手当の比重が大きいことが会社の開示からも分かります。成果が出れば平均を大きく上回る一方、受注が少ない時期は収入が下がりやすい仕組みです。
          大和ハウス工業は「2025年４月より給与水準を改定し、年収で平均10％アップさせるとともに、新卒社員の初任給を月額25万円から35万円に引き上げました」としています。各社の歩合率などの具体的な報酬制度は、有価証券報告書には記載がありませんでした。
          建設会社の年収比較は<Link href="/company/kensetsu-salary/" className={link}>建設ゼネコンの年収ランキング</Link>にまとめています。
        </p>

        <h2>離職率と資格</h2>
        <p className="mb-4">
          令和7年 雇用動向調査の産業別の離職率は、建設業8.7%（一般労働者7.9%）、不動産業・物品賃貸業12.1%（同10.5%）で、産業計の13.7%（同11.4%）を下回ります。職種別の離職率は公表されていないため、住宅営業の離職率そのものは分かりません。
        </p>
        <p className="mb-10">
          住宅営業に必須の資格はありませんが、土地や建売住宅の売買を扱う会社では宅地建物取引士の資格が評価されることがあります。令和8年度の宅地建物取引士試験は、受験者数246,440人、合格者数45,847人、合格率18.6%でした。
          転職先として住宅業界を検討する際は、不動産会社の年収を<Link href="/company/fudosan-salary/" className={link}>不動産デベロッパーの年収ランキング</Link>で比べることもできます。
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
          <li><Link href="/knowledge/mikeiken-eigyo-yametoke/" className={link}>未経験で営業はやめとけ？</Link></li>
          <li><Link href="/knowledge/shorai-sei-shigoto-ranking/" className={link}>将来性のある仕事ランキング</Link></li>
          <li><Link href="/knowledge/mitsubishi-estate-dai2-shinsotsu/" className={link}>三菱地所に第二新卒で入れるか</Link></li>
          <li><Link href="/company/kensetsu-salary/" className={link}>建設ゼネコンの年収ランキング</Link></li>
          <li><Link href="/company/fudosan-salary/" className={link}>不動産デベロッパーの年収ランキング</Link></li>
          <li><Link href="/knowledge/houmon-eigyo-kotsu/" className={link}>訪問営業のコツ</Link></li>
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
