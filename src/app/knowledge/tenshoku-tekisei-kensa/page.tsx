import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/tenshoku-tekisei-kensa/" },
  title: "転職の適性検査の対策｜中途採用向けSPI３-G・玉手箱・GAB・CAB・TG-WEBの内容と所要時間を公式情報で比較【2026年】",
  description:
    "転職（中途採用）で使われる適性検査の内容と所要時間を、各社の公式サイトで確認しました。SPIは年間16,500社が利用し、中途向けのSPI３-Gは65分です。玉手箱・GAB・CAB・TG-WEBの違いと対策の進め方も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "転職の適性検査の対策｜SPI３-G・玉手箱・GAB・CAB・TG-WEBを公式情報で比較",
    description: "中途採用で使われる適性検査の内容と所要時間を、提供会社の公式サイトで比較しています。",
  },
};

const CHECKED = "2026年11月30日";
const link = "text-teal font-bold hover:underline";

// 各社公式サイトの記載（2026年11月30日確認）
const TESTS = [
  {
    name: "SPI３-G",
    vendor: "リクルートマネジメントソリューションズ",
    content: "性格検査＋基礎能力検査（中途採用向け）",
    time: "テストセンター・インハウスCBT・WEBテスティング 65分／ペーパー 110分",
    form: "テストセンター・インハウスCBT・WEBテスティング・ペーパー",
    url: "https://www.spi.recruit.co.jp/spi3/charge/charge.html",
  },
  {
    name: "玉手箱Ⅲ",
    vendor: "日本エス・エイチ・エル",
    content: "言語（大意把握）・計数（四則逆算）・英語・パーソナリティ（OPQ）",
    time: "合計49分（言語・計数・英語は各約10分）",
    form: "Web",
    url: "https://www.shl.co.jp/service/assessment/tamatebako3/",
  },
  {
    name: "GAB",
    vendor: "日本エス・エイチ・エル",
    content: "言語（400〜800字程度の文章）・計数（図表理解）・英語（テストセンターのみ）・パーソナリティ（OPQ）",
    time: "合計80〜90分",
    form: "紙・Web・テストセンター",
    url: "https://www.shl.co.jp/service/assessment/gab/",
  },
  {
    name: "CAB",
    vendor: "日本エス・エイチ・エル",
    content: "四則逆算・法則性・命令表・暗号・パーソナリティ（OPQ）。ITエンジニア・デジタル人材向け",
    time: "合計72〜95分",
    form: "紙・Web・テストセンター",
    url: "https://www.shl.co.jp/service/assessment/cab/",
  },
  {
    name: "TG-WEB",
    vendor: "ヒューマネージ",
    content: "新卒採用向け・キャリア採用向け・従業員向けの3つの専用検査",
    time: "公式サイトに検査全体の所要時間の記載なし",
    form: "Web（AI監視型のTG-WEB eyeあり）",
    url: "https://tg-web.humanage.co.jp/",
  },
];

const faq = [
  {
    q: "転職でも適性検査はありますか？",
    a: "中途採用でも適性検査を行う企業があります。SPIには中途採用向けの「SPI３-G」があり、公式サイトでは中途採用での導入実績を約5,800社以上（2017年度・Gシリーズの利用実績法人数）と案内しています。日本エス・エイチ・エルのGABは「新卒・中途採用を問わず使われて」いると記載されています。",
  },
  {
    q: "中途採用のSPIは何分かかりますか？",
    a: "リクルートマネジメントソリューションズの料金表では、SPI３-G（性格＋基礎能力）の所要時間はテストセンター・インハウスCBT・WEBテスティングが65分、ペーパーテスティングが110分です。英語能力を加えたSPI３-GEはテストセンターで85分です。",
  },
  {
    q: "どの適性検査が出るか事前にわかりますか？",
    a: "企業がどの検査を使うかは公表されないことが多く、案内メールの受検URLや受検方法（テストセンター・Webなど）から推測することになります。転職エージェント経由で応募する場合は、担当者に過去の選考で使われた検査を確認できる場合があります。",
  },
  {
    q: "性格検査の対策は必要ですか？",
    a: "SPIの公式サイトでは、性格検査はどのような業務内容や職場の雰囲気に適応しやすいかを数値化するものと説明しています。日本エス・エイチ・エルの各検査もパーソナリティ検査（OPQ）を含みます。回答を取り繕うより、自分の働き方に合う職場かを確認する材料と考えて、正直に回答することが大切です。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "リクルートマネジメントソリューションズ SPI 公式サイト（利用社数・受検者数）", url: "https://www.spi.recruit.co.jp/" },
  { label: "SPI 公式サイト「中途採用向け適性検査 SPI３-G」", url: "https://www.spi.recruit.co.jp/spi3/service/spi3_g.html" },
  { label: "SPI 公式サイト 料金表（テストごとの所要時間）", url: "https://www.spi.recruit.co.jp/spi3/charge/charge.html" },
  { label: "SPI 公式サイト よくある質問（実施方法）", url: "https://www.spi.recruit.co.jp/spi3/faq/" },
  { label: "日本エス・エイチ・エル 玉手箱Ⅲ", url: "https://www.shl.co.jp/service/assessment/tamatebako3/" },
  { label: "日本エス・エイチ・エル GAB", url: "https://www.shl.co.jp/service/assessment/gab/" },
  { label: "日本エス・エイチ・エル CAB", url: "https://www.shl.co.jp/service/assessment/cab/" },
  { label: "ヒューマネージ TG-WEB 公式サイト", url: "https://tg-web.humanage.co.jp/" },
  { label: "厚生労働省「公正な採用選考の基本」", url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/newpage_56780.html" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "転職の適性検査の種類と対策" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            転職の適性検査の対策｜中途採用で使われる5つの検査の内容と所要時間
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "16,500社", l: "SPIの年間利用社数（2026年3月期実績・提供会社発表）" },
              { v: "65分", l: "中途採用向けSPI３-Gの所要時間（テストセンター等）" },
              { v: "49分", l: "玉手箱Ⅲの所要時間の合計" },
              { v: "3,200社以上", l: "TG-WEBの導入社数（提供会社発表）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            転職（中途採用）の選考で使われる主な適性検査は、<strong>SPI３-G（リクルートマネジメントソリューションズ）、玉手箱・GAB・CAB（日本エス・エイチ・エル）、TG-WEB（ヒューマネージ）</strong>です。
            いずれも能力検査と性格（パーソナリティ）検査を組み合わせた形式が中心で、所要時間は検査によって約50分から90分程度まで異なります。
            対策は、まず応募先で使われる検査の種類と受検方法を確認し、その検査の出題形式に絞って問題に慣れておくのが効率的です。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に各提供会社の公式サイトで確認しています。利用社数などは提供会社自身の発表値です。どの検査を使うかは企業ごとに異なります。
          </p>
        </div>

        <h2>中途採用で使われる主な適性検査の比較</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">検査</th>
                <th className="p-3 text-left">提供会社</th>
                <th className="p-3 text-left">内容</th>
                <th className="p-3 text-left">所要時間</th>
                <th className="p-3 text-left rounded-tr-lg">受検方法</th>
              </tr>
            </thead>
            <tbody>
              {TESTS.map((x) => (
                <tr key={x.name} className="border-b border-gray-100 align-top">
                  <td className="p-3 font-bold text-navy"><a href={x.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{x.name}</a></td>
                  <td className="p-3">{x.vendor}</td>
                  <td className="p-3">{x.content}</td>
                  <td className="p-3">{x.time}</td>
                  <td className="p-3">{x.form}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          ※出典：各検査の公式ページ（表の検査名から開けます）。所要時間は公式ページの記載で、案内や説明の時間を含むかは検査ごとに異なります。{CHECKED}確認。
        </p>

        <h2>SPI３-G（中途採用向けSPI）の特徴</h2>
        <p className="mb-4">
          SPIは1974年に誕生した適性検査で、公式サイトでは年間16,500社・276.6万人が受検していると案内しています（2026年3月期実績）。
          能力検査は職種の違いを越えて共通して求められる知的能力を、性格検査はどのような業務内容や職場の雰囲気に適応しやすいかを測定するものと説明されています。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">中途採用向けのテスト</th>
                <th className="p-3 text-left">内容</th>
                <th className="p-3 text-left rounded-tr-lg">所要時間</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">SPI３-G</td><td className="p-3">性格＋基礎能力</td><td className="p-3">65分（ペーパーは110分）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">SPI３-GE</td><td className="p-3">性格＋基礎能力＋英語能力</td><td className="p-3">85分（テストセンターのみ）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">GAT-G</td><td className="p-3">基礎能力のみ</td><td className="p-3">35分（ペーパーは70分）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">SPI３-P</td><td className="p-3">性格のみ</td><td className="p-3">30分（ペーパーは40分）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※出典：<a href="https://www.spi.recruit.co.jp/spi3/charge/charge.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">SPI 公式サイト 料金表</a>。{CHECKED}確認。
        </p>
        <p className="mb-10">
          公式のよくある質問では、テストセンターでは性格検査のみ・能力検査のみのテストは用意されておらず、WEBテスティングでは能力検査のみのテストは用意されていないと案内しています。
          SPI３-Gは「1日でSPI３の実施と面接を行える」来社方式のほか、来社不要のWeb方式もあります。
        </p>

        <h2>玉手箱・GAB・CAB（日本エス・エイチ・エル）の違い</h2>
        <p className="mb-4">
          日本エス・エイチ・エルは日本で1987年から適性検査を提供しており、公式サイトでは「年間9000社の企業にソリューションを提供」と案内しています。3つの検査はいずれも性格検査にOPQを使い、能力検査の内容が異なります。
        </p>
        <ul className="mb-10">
          <li><strong>玉手箱Ⅲ</strong>：言語・計数・英語が各約10分で、合計49分のWeb検査です。計数は四則逆算、言語は1,000文字程度の文章の大意把握です。</li>
          <li><strong>GAB</strong>：新卒・中途採用を問わず使われている検査で、言語は400〜800字程度の文章、計数は図表の読み取りです。合計80〜90分です。</li>
          <li><strong>CAB</strong>：ITエンジニアやデジタル人材の適性を測る検査で、四則逆算・法則性・命令表・暗号の4種類の能力検査があります。エンジニア未経験者にも使えると案内されています。</li>
        </ul>

        <h2>転職の適性検査の対策の進め方</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "1. 検査の種類と受検方法を確認する", d: "受検案内のメールに記載された受検方法（テストセンター・Web・会場）と所要時間から、どの検査かを確認します。転職エージェント経由の応募では、担当者に確認できる場合があります。" },
            { t: "2. 出題形式に絞って問題に慣れる", d: "玉手箱の四則逆算、GABの図表読み取り、CABの暗号・命令表など、検査ごとに出題形式が大きく異なります。受ける検査の形式に絞って練習すると効率的です。" },
            { t: "3. 時間配分を決めておく", d: "玉手箱は言語・計数・英語が各約10分と短く、1問にかけられる時間が限られます。受検前に1問あたりの目安時間を決めておくと、時間切れを防げます。" },
            { t: "4. 性格検査は正直に回答する", d: "性格検査は職場への適応のしやすさを確認するものです。取り繕った回答は面接での受け答えとの食い違いにつながるため、正直に回答することが大切です。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mb-10">
          厚生労働省「公正な採用選考の基本」では、採用選考は応募者の適性・能力に基づいた基準で行うことを基本としています。
          ITエンジニア職でCABが使われる場合は<Link href="/industry/it-engineer/" className={link}>ITエンジニアにおすすめの転職エージェント</Link>、転職する時期の目安は<Link href="/knowledge/tenshoku-nanenme/" className={link}>転職は何年目が多いか</Link>もあわせてご覧ください。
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
          <li><Link href="/knowledge/tenshoku-nanenme/" className={link}>転職は何年目が多いか</Link></li>
          <li><Link href="/knowledge/freelance-engineer-yametoke/" className={link}>フリーランスエンジニアはやめとけと言われる理由</Link></li>
          <li><Link href="/knowledge/boki1-tenshoku/" className={link}>簿記1級は転職に有利か</Link></li>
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
