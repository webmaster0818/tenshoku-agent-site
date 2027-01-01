import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/fudosan-fund-tenshoku/" },
  title: "不動産ファンドへの転職｜証券化資産73.4兆円の市場・運用会社の求人の年収600万〜1,800万円・歓迎資格を公式情報で確認【2026年】",
  description:
    "不動産ファンド（J-REIT・私募REIT・私募ファンドの運用会社）への転職について、国土交通省・不動産証券化協会の市場データ、投信法などの規制、運用会社の公式求人の応募条件と年収、関連上場企業の平均年間給与を一次情報で整理しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "不動産ファンドへの転職【2026年】",
    description: "市場規模・運用会社に求められる体制・公式求人の応募条件と年収を一次情報で整理しています。",
  },
};

const CHECKED = "2026年12月11日";
const link = "text-teal font-bold hover:underline";
const th = "p-3 text-right";

const MARKET = [
  { k: "不動産証券化の対象資産の総額（推計）", v: "約73.4兆円", t: "令和7年度末", s: "国土交通省 令和7年度 不動産証券化の実態調査" },
  { k: "うちリート等", v: "約33.9兆円", t: "令和7年度末", s: "同上" },
  { k: "J-REIT 上場銘柄数・時価総額", v: "58銘柄・14.16兆円", t: "2026年11月末", s: "不動産証券化協会（J-REIT.jp マーケット概況）" },
  { k: "J-REIT 保有不動産の取得価格総額", v: "24.77兆円（4,998物件）", t: "2026年11月末", s: "同上" },
  { k: "私募REIT 投資法人数・資産総額", v: "60投資法人・8兆2,125億円", t: "2026年9月末", s: "不動産証券化協会 私募リート・クォータリー" },
];

const JOBS = [
  { co: "ヒューリック不動産投資顧問", job: "オープンポジション（アセットマネジメント・アクイジション）", must: "Excel・大卒以上など", want: "不動産証券化協会認定マスター・不動産鑑定士・宅地建物取引士・ビル経営管理士", pay: "年収600万〜1,800万円", url: "https://hrmos.co/pages/hulicia/jobs/HIA000-01" },
  { co: "ヒューリック不動産投資顧問", job: "アクイジション（私募REIT・私募ファンド）", must: "Excel・大卒以上など", want: "同上", pay: "年収800万〜1,800万円", url: "https://hrmos.co/pages/hulicia/jobs/HIA003-01" },
];

const LISTED = [
  { name: "霞ヶ関キャピタル", term: "第15期（2026年8月期）", doc: "S100ZJUL", n: "453人", age: "37.9歳", years: "2.3年", pay: "1,729.6万円", rel: "霞ヶ関ホテルリートのスポンサー" },
  { name: "平和不動産", term: "第106期（2026年3月期）", doc: "S100YJ5I", n: "107人", age: "42.1歳", years: "14.7年", pay: "1,225.3万円", rel: "子会社が平和不動産リートを運用" },
  { name: "いちご", term: "第26期（2026年2月期）", doc: "S100Y50H", n: "116人", age: "43.6歳", years: "7.0年", pay: "1,165.1万円", rel: "子会社がいちごオフィスリート等を運用" },
  { name: "トーセイ", term: "第76期（2025年11月期）", doc: "S100XMC1", n: "302人", age: "35.7歳", years: "5.6年", pay: "944.3万円", rel: "子会社がトーセイ・リートを運用" },
];

const faq = [
  {
    q: "不動産ファンドに転職するには資格が必要ですか？",
    a: "当サイトが確認した運用会社の公式求人では、不動産証券化協会認定マスター・不動産鑑定士・宅地建物取引士などは「歓迎」の扱いで、必須にしている求人はありませんでした。一方、J-REITの資産運用会社は宅地建物取引業の免許を受ける必要があり、事務所には専任の宅地建物取引士を置く義務があります（宅地建物取引業法 第31条の3）。",
  },
  {
    q: "不動産ファンドの年収はどのくらいですか？",
    a: "ヒューリック不動産投資顧問の公式求人では、アセットマネジメント・アクイジションの年収を600万〜1,800万円（アクイジションは800万〜1,800万円）と記載しています。運用会社の多くは給与を公表しておらず、親会社が上場している場合も、有価証券報告書の平均年間給与は親会社の値です。",
  },
  {
    q: "不動産ファンドの市場はどのくらいの規模ですか？",
    a: "国土交通省の調査では、不動産証券化の対象となった資産の総額は令和7年度末で約73.4兆円（推計）で、うちリート等が約33.9兆円です。J-REITは2026年11月末で58銘柄、保有不動産の取得価格総額は24.77兆円です。",
  },
  {
    q: "未経験でも不動産ファンドに転職できますか？",
    a: "当サイトが確認した公式求人は、アセットマネジメントや不動産実務の経験を前提とするものが中心でした。三井不動産投資顧問やJR東日本不動産投資顧問のように、採用ページに募集要項を載せていない会社や、人材紹介会社を通じて採用すると記載している会社もあります。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "国土交通省 令和7年度 不動産証券化の実態調査（2026年9月11日公表）", url: "https://www.mlit.go.jp/totikensangyo/content/002021950.pdf" },
  { label: "不動産証券化協会 J-REIT.jp マーケット概況ページ掲載図表（2026年11月末版）", url: "https://www.ares.or.jp/news/uploads/J-REITjp_marketoverview_list_20261130.pdf" },
  { label: "不動産証券化協会 私募リート・クォータリー（2026年9月末）", url: "https://www.ares.or.jp/action/private/pdf/shibo_202609.pdf" },
  { label: "e-Gov法令検索 投資信託及び投資法人に関する法律 第199条", url: "https://laws.e-gov.go.jp/law/326AC0100000198" },
  { label: "e-Gov法令検索 宅地建物取引業法施行規則 第19条の2の2（取引一任代理等の認可の基準）", url: "https://laws.e-gov.go.jp/law/332M50004000012" },
  { label: "金融庁 金融商品取引業者等の登録手続ガイドブック", url: "https://www.fsa.go.jp/policy/marketentry/guidebook/01.pdf" },
  { label: "不動産証券化協会認定マスター 公式サイト", url: "https://aresmaster.com/" },
  ...JOBS.map((j) => ({ label: `${j.co} 採用情報（${j.job}）`, url: j.url })),
  { label: "三井不動産投資顧問 数字で見るMFIA", url: "https://www.mfia.co.jp/recruit/stats.html" },
  { label: "JR東日本不動産投資顧問 採用情報", url: "https://www.jre-am.co.jp/recruit/" },
  ...LISTED.map((x) => ({ label: `${x.name} 有価証券報告書 ${x.term}（EDINET ${x.doc}）`, url: `https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/${x.doc}.pdf` })),
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "不動産ファンドへの転職" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            不動産ファンドへの転職｜市場規模・求められる体制・公式求人の条件と年収
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "約73.4兆円", l: "不動産証券化の対象資産（令和7年度末・推計）" },
              { v: "58銘柄", l: "J-REIT（2026年11月末）" },
              { v: "600万〜1,800万円", l: "運用会社の公式求人の年収レンジ（1社）" },
              { v: "必須0件", l: "確認した求人で資格を必須とするもの" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            不動産ファンドへの転職先は、主にJ-REIT・私募REIT・私募ファンドの<strong>資産運用会社</strong>です。職種はアクイジション（物件取得）、アセットマネジメント（運用）、ディスポジション（売却）、財務・IR・管理部門などに分かれます。
            当サイトが確認した運用会社の公式求人では、不動産証券化協会認定マスター・不動産鑑定士・宅地建物取引士は<strong>「歓迎」条件で、必須ではありませんでした</strong>。一方で、アセットマネジメントや不動産実務の経験を求める求人が中心です。
            給与を公表している運用会社は少なく、確認できた1社（ヒューリック不動産投資顧問）は年収600万〜1,800万円と記載しています。
          </p>
          <p className="text-xs text-text-muted mt-3">{CHECKED}に国土交通省・不動産証券化協会・金融庁・各社の公式サイトとEDINETで確認しています。</p>
        </div>

        <h2>不動産ファンドの市場規模</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className={th}>値</th>
                <th className={th}>時点</th>
                <th className="p-3 text-left rounded-tr-lg">出典</th>
              </tr>
            </thead>
            <tbody>
              {MARKET.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap font-bold text-navy">{x.v}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.t}</td>
                  <td className="p-3 text-xs">{x.s}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          国土交通省の「令和7年度 不動産証券化の実態調査」によると、証券化の対象となった不動産の資産総額は約73.4兆円（推計）で、前年度の約66.6兆円から増えています。
          令和7年度にリートと不動産特定共同事業が取得した資産は約2.8兆円でした。市場が大きくなるほど運用会社の人員も必要になりますが、運用会社ごとの採用人数を示す公的な統計はありません。
        </p>

        <h2>運用会社に求められる登録・体制</h2>
        <p className="mb-4">転職先となる運用会社は、法律で次のような登録・免許・人員体制を求められています。応募する会社がどの業務を行っているかを知る手がかりになります。</p>
        <div className="space-y-4 mb-4">
          {[
            { t: "J-REITの資産運用会社", d: "投資信託及び投資法人に関する法律 第199条により、金融商品取引業（投資運用業）の登録に加えて、宅地建物取引業の免許が必要です。主として不動産に投資する場合は、宅地建物取引業法 第50条の2の取引一任代理等の認可も必要です。" },
            { t: "取引一任代理等の認可の人員基準", d: "宅地建物取引業法施行規則 第19条の2の2は、重要な使用人のうちに「大規模な投資判断又は宅地若しくは建物の売買、交換、貸借及び管理に係る各判断に関する業務を的確に遂行することができる知識及び経験を有する者」がいることを求めています。経験者の採用が多い理由の一つと考えられます。" },
            { t: "宅地建物取引士の設置", d: "宅地建物取引業の免許を受けた会社は、事務所ごとに業務に従事する人の5分の1以上の割合で専任の宅地建物取引士を置く必要があります（宅地建物取引業法 第31条の3）。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mb-10">
          業界団体の資格としては、不動産証券化協会認定マスターがあります。公式サイトによると、2025年4月時点で約12,000名が認定されており、Course1とCourse2のモデル受講料は合計171,600円（税込）です。
        </p>

        <h2>運用会社の公式求人の応募条件と年収</h2>
        <p className="mb-4">運用会社が自社の採用ページで公開している求人のうち、年収を記載しているものを並べました。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">会社・職種</th>
                <th className="p-3 text-left">歓迎する資格</th>
                <th className="p-3 text-right rounded-tr-lg">年収（求人の記載）</th>
              </tr>
            </thead>
            <tbody>
              {JOBS.map((j) => (
                <tr key={j.url} className="border-b border-gray-100">
                  <td className="p-3">{j.co}<br /><span className="text-xs text-text-muted">{j.job}</span></td>
                  <td className="p-3 text-xs">{j.want}</td>
                  <td className="p-3 text-right whitespace-nowrap font-bold text-navy">{j.pay}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※{CHECKED}に各求人ページで確認。賞与は年2回（6月・12月）と記載されています。募集は終了することがあります。</p>
        <p className="mb-10">
          三井不動産投資顧問は採用ページに募集要項を掲載していませんが、「数字で見るMFIA」で社員101名（2026年10月時点・出向者含む）、平均年齢39.8歳、平均勤続年数7.6年、総合職の月平均残業時間33.6時間（2026年3月時点）を公表しています。
          JR東日本不動産投資顧問は「キャリア採用の募集につきましては、人材紹介会社を通じて適宜実施しております」と記載しています。このように、公式サイトに求人を出さずに人材紹介会社経由で採用する運用会社もあります。
        </p>

        <h2>REITを運用する子会社を持つ上場企業の平均年間給与</h2>
        <p className="mb-4">資産運用会社を子会社に持つ上場企業の、有価証券報告書の平均年間給与です。いずれも親会社（提出会社）の値で、運用会社の給与ではありません。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">会社（提出期）</th>
                <th className={th}>従業員数</th>
                <th className={th}>平均年齢</th>
                <th className={th}>平均勤続</th>
                <th className="p-3 text-right rounded-tr-lg">平均年間給与</th>
              </tr>
            </thead>
            <tbody>
              {LISTED.map((x) => (
                <tr key={x.name} className="border-b border-gray-100">
                  <td className="p-3">{x.name}<br /><span className="text-xs text-text-muted">{x.term}・{x.rel}</span></td>
                  <td className="p-3 text-right whitespace-nowrap">{x.n}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.age}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.years}</td>
                  <td className="p-3 text-right whitespace-nowrap font-bold text-navy">{x.pay}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">※各社の有価証券報告書「従業員の状況」（提出会社）。万円への換算は当サイト。</p>

        <h2>転職前に確認したいこと</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "運用対象（J-REIT・私募REIT・私募ファンド）", d: "上場REITは開示やIRの業務が多く、私募ファンドは投資家ごとの対応が中心になります。運用会社のサイトで運用している投資法人・ファンドを確認できます。" },
            { t: "求められる経験", d: "確認した求人はアセットマネジメント・プロパティマネジメント・不動産売買などの実務経験を前提とするものが中心でした。資格は歓迎条件として扱われています。" },
            { t: "給与の公表の有無", d: "給与を公表している運用会社は少数です。上場している親会社の平均年間給与は、運用会社の給与とは異なる点にご注意ください。" },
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
          <li><Link href="/knowledge/senryaku-consul-tenshoku/" className={link}>戦略コンサルへの転職</Link></li>
          <li><Link href="/knowledge/pe-fund-agent/" className={link}>PEファンドの転職エージェント（バイアウトファンドの求人228件の集計）</Link></li>
          <li><Link href="/knowledge/kouninkaikeishi-nenshu-3000man/" className={link}>公認会計士で年収3000万円は可能か</Link></li>
          <li><Link href="/type/high-class/" className={link}>ハイクラス向けの転職エージェント</Link></li>
          <li><Link href="/review/remedy/" className={link}>リメディの口コミ・評判（不動産ファンド・PEファンドの転職支援）</Link></li>
          <li><Link href="/knowledge/nenshu-400man-shokugyo/" className={link}>年収400万円台の職業</Link></li>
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
