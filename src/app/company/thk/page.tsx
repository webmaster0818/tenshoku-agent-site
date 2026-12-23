import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  title: "THKへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "THK（証券コード6481）への転職について、有価証券報告書などの一次データをもとに解説します。平均年間給与は648万円です（2025年12月期・有価証券報告書／提出会社）。中途採用の状況、求められる人材、選考の考え方をまとめています。",
  alternates: { canonical: "/company/thk/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "THKへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "THK（6481）の平均年収・中途採用・選考の考え方を有価証券報告書にもとづいて解説します。",
  },
};

const faqData = [
  {
    "q": "THKの平均年収はいくらですか？",
    "a": "2025年12月期の有価証券報告書（2026年3月18日提出、EDINETで2026年10月22日確認）によると、平均年間給与は6,481,721円（約648万円・提出会社単体）です。単体4,016名の全従業員平均であり、職種・年代・役職により実際の年収は異なります。"
  },
  {
    "q": "THKは中途採用を行っていますか？",
    "a": "行っています。公式サイト（thk.com）の採用情報から入る採用サイトに「キャリア採用」の区分があり、2026年12月20日の確認時点では内部監査・内部統制、制御システム開発（モビリティ）、制御設計・開発（高精度位置決めシステム）、IoTサービス「OMNIedge」関連のプロジェクトマネージャー・アンプ開発エンジニア・データサイエンティスト、機械設計（山梨）の7職種が掲載されていました。募集職種は時期により変わるため、最新の状況は公式の採用サイトでご確認ください。"
  },
  {
    "q": "THKの転職難易度は高いですか？",
    "a": "LMガイド（直動案内機器）を世界に先駆けて開発した機械要素部品の大手メーカーで、機械設計・生産技術・材料など製造業での専門経験を持つ方が親和性の高い事業内容です。公式の採用サイトにはキャリア採用の募集が掲載されています（2026年12月20日確認・7職種）。掲載職種は制御・IoT・機械設計などの技術系と内部監査で、各職種の経験が求められます。"
  },
  {
    "q": "THKの平均勤続年数・平均年齢はどのくらいですか？",
    "a": "2025年12月期の有価証券報告書によると、平均勤続年数は19.2年、平均年齢は41.5歳（提出会社）です。"
  },
  {
    "q": "THKの従業員数はどのくらいですか？",
    "a": "2025年12月期の有価証券報告書によると、提出会社単体4,016名です。公式サイトの会社概要では従業員数3,906名・連結会社合計9,530名（2026年6月1日現在）と記載されています。"
  },
  {
    "q": "THKの本社はどこですか？",
    "a": "本社は東京都港区芝浦2-12-10です（公式サイト会社概要・2026年12月20日確認）。国内には支店・テクノセンターや生産拠点があり、勤務地はポジションにより異なります。"
  }
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "THKへの転職は難しい？中途採用・平均年収・選考【有価証券報告書準拠】",
  dateModified: "2026-12-20",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/thk/" },
  inLanguage: "ja",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function CompanyCareer() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "THK" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            THKへの転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/thk.jpg" alt="THKの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">THK 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            THK（証券コード6481）は、公式サイトの会社概要によると、LMガイド・ボールスプライン・ボールねじ・LMガイドアクチュエータ等の機械要素部品の開発・製造・販売を事業内容とし、メカトロ関連製品やTHK免震システムも手がけるメーカーです（1971年設立・本社は東京都港区芝浦）。
            本記事では、有価証券報告書（EDINETで2026年10月22日確認）などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">THK転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">THKの基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">THKの中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">THKで求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">THKの選考フロー（一般的な流れ）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">THKの年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">THK転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">THK転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">THK転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は648万円です（6,481,721円、2025年12月期・有価証券報告書、EDINETで2026年10月22日確認）。提出会社単体4,016名の全従業員平均です。</li>
            <li>平均年齢は41.5歳、平均勤続年数は19.2年です（同・提出会社）。</li>
            <li>公式の<a href="https://thk-recruit.snar.jp/index.aspx" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">採用サイト</a>に「キャリア採用」の区分があり、2026年12月20日の確認時点で7職種が掲載されていました。</li>
            <li>12月末決算のため、有価証券報告書の最新確定値は2025年12月期のものです。</li>
          </ul>
        </div>

        <h2 id="s2">THKの基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "THK株式会社" },
                { label: "証券コード", value: "6481" },
                { label: "本社", value: "東京都港区芝浦2-12-10" },
                { label: "事業内容", value: "LMガイド、ボールスプライン、ボールねじ、LMガイドアクチュエータ等の機械要素部品の開発・製造・販売。精密XYステージやリニアモータアクチュエータ等のメカトロ関連製品、THK免震システムも展開（公式サイト会社概要より）" },
                { label: "平均年間給与", value: "648万円（6,481,721円、2025年12月期・有価証券報告書／提出会社）" },
                { label: "平均年齢", value: "41.5歳（同・提出会社）" },
                { label: "平均勤続年数", value: "19.2年（同・提出会社）" },
                { label: "従業員数", value: "4,016名（提出会社単体・2025年12月期の有価証券報告書）／公式サイト会社概要では3,906名・連結会社合計9,530名（2026年6月1日現在）" },
                { label: "決算期", value: "12月末決算（最新の有価証券報告書は2025年12月期）" },
              ].map((row) => (
                <tr key={row.label} className="border-b border-border">
                  <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy w-1/3">{row.label}</th>
                  <td className="py-3 px-4 text-text-secondary">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">
          ※2025年12月期の数値は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100XRWN.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">有価証券報告書</a>（2026年3月18日提出、EDINETで2026年10月22日確認）に基づく提出会社単体・全従業員の平均です。有価証券報告書の注記により、従業員数は就業人員（当社から他社への出向者を除き、他社から当社への出向者を含む）で、平均年間給与は賞与及び基準外賃金を含みます。職種・年代・役職により実際の年収は異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">THKの中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">THKの<a href="https://www.thk.com/jp/ja/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">公式サイト</a>のメニューにある「採用情報」から、新卒採用とキャリア採用の応募窓口（<a href="https://thk-recruit.snar.jp/index.aspx" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">採用サイト</a>）に進めます。2026年12月20日の確認時点で、キャリア採用には次の7職種が掲載されていました。</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>内部監査・内部統制</li>
            <li>制御システム開発（モビリティ）、制御設計・開発（高精度位置決めシステム）</li>
            <li>IoTサービス「OMNIedge」関連のプロジェクトマネージャー、アンプ開発エンジニア、データサイエンティスト</li>
            <li>機械設計（山梨・半導体・自動車関連装置）</li>
            <li>新卒採用の募集要項では、卒業後3年以内・入社時30歳未満で職歴のない既卒の方も新卒として応募できると案内されています。</li>
            <li>※募集職種は時期により変わります。最新情報は公式の採用サイトでご確認ください。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-4">20代・第二新卒でTHKのような大手企業を目指す場合は、<FelmatTextLink slug="agent-navi" text="転職AGENT Navi(PR)" />などの若手特化型の転職エージェントで、求人の紹介と応募書類の添削を受ける方法があります。</p>
        </div>

        <h2 id="s4">THKで求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "機械要素部品の専門性", desc: "LMガイド・ボールねじ等の直動システムを扱うため、機械設計、精密加工、トライボロジーなど機械系の専門経験が活きる事業内容です。" },
            { title: "生産技術・品質の実務力", desc: "国内外に生産拠点を持つ量産メーカーであり、生産技術・品質保証・製造管理の実務経験は親和性が高い領域です。" },
            { title: "幅広い産業への応用視点", desc: "工作機械・半導体製造装置からロボット、免震システムまで用途が広く、顧客産業を横断して考えられる視点が役立ちます。" },
            { title: "腰を据えて働く姿勢", desc: "平均勤続19.2年（有価証券報告書・提出会社）と長期就業の傾向が強く、長期でキャリアを築く姿勢が合いやすい環境といえます。" }
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="agent-navi" heading="20代・第二新卒の転職サポート(無料)" />

        <h2 id="s5">THKの選考フロー（一般的な流れ）</h2>
        <p className="text-sm text-text-muted mb-4">※以下は中途採用における一般的な選考の流れの一例です。職種ごとの応募方法は公式の採用サイトでご確認ください。職種・時期により異なります。</p>
        <div className="space-y-5 mb-8">
          {[
            { step: 1, title: "書類選考", desc: "履歴書・職務経歴書を提出します。応募職種で求められる経験・スキルとの適合性が確認されます。" },
            { step: 2, title: "一次面接", desc: "現場のマネージャー等による面接が行われます。実務経験・専門スキル・応募動機が中心です。" },
            { step: 3, title: "二次面接・最終面接", desc: "部門責任者・役員クラスによる面接が行われます。カルチャーフィットや中長期のキャリアビジョンが確認されます。" },
            { step: 4, title: "内定・条件提示", desc: "選考を通過すると内定となります。入社時期や条件面の確認を経て入社となります。" },
          ].map((s) => (
            <div key={s.step} className="flex gap-4 items-start">
              <span className="step-number text-base w-10 h-10">{s.step}</span>
              <div>
                <h3 className="font-bold text-navy">{s.title}</h3>
                <p className="text-sm text-text-secondary mt-1">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <h2 id="s6">THKの年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>648万円（2025年12月期）は提出会社単体・全従業員4,016名の平均であり、職種・年代・役職で実際の水準は異なります。</li>
            <li>出典は2025年12月期の有価証券報告書（2026年3月18日提出、EDINETで2026年10月22日確認）です。</li>
            <li>12月末決算のため、この数値は2025年12月期のものです。次回の有価証券報告書の数値は2026年12月期分で更新されます。</li>
            <li>中途入社時の提示額はポジション・経験により異なるため、転職エージェント経由での確認が有効です。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-3">正確な想定年収は、転職エージェントを通じてポジションごとのレンジを確認することをおすすめします。</p>
        </div>

        <h2 id="s7">THK転職で活用したい転職エージェント</h2>
        <p className="text-sm text-text-muted mb-4">公式の採用サイトへの直接応募に加えて、転職エージェントで同業他社の求人もあわせて集めると比較しやすくなります。</p>
        <div className="space-y-4 mb-8">
          {[
            { name: "リクルートエージェント", href: "/review/recruit-agent/", desc: "公開求人と非公開求人の両方を扱う総合型の転職エージェントです。大手からニッチ企業まで幅広く、非公開求人の紹介を受けられる可能性があります。" },
            { name: "doda", href: "/review/doda/", desc: "エージェントサービスと求人サイトの両方を利用できます。同業他社も含めて比較検討しやすい点が強みです。" },
            { name: "JACリクルートメント", href: "/review/jac/", desc: "ミドル・ハイクラスや専門職に強みがあります。公式サイトでは「ハイクラス・エグゼクティブに特化した転職エージェント」と案内しています。" },
            { name: "ビズリーチ", href: "/review/bizreach/", desc: "スカウト型のサービスです。市場価値の把握や、管理職・専門職の情報収集に適しています。" },
          ].map((agent) => (
            <div key={agent.name} className="card-hover p-5">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-navy">{agent.name}</h3>
                <Link href={agent.href} className="text-teal text-sm hover:underline">詳細を見る →</Link>
              </div>
              <p className="text-sm text-text-secondary">{agent.desc}</p>
            </div>
          ))}
        </div>

        <h2 id="s8">THK転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">THK転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、転職エージェントを通じてご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/maker-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">メーカー年収ランキング</Link>
            <Link href="/company/nabtesco/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ナブテスコ転職ガイド</Link>
            <Link href="/company/fanuc/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ファナック転職ガイド</Link>
            <Link href="/company/daifuku/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ダイフク転職ガイド</Link>
            <Link href="/company/nidec/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ニデック転職ガイド</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
