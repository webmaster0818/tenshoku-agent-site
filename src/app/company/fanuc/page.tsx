import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  alternates: { canonical: "/company/fanuc/" },
  title: "ファナックへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "ファナック（証券コード6954）への転職について、有価証券報告書などの一次データをもとに解説します。平均年間給与は約1,144万円です（2026年3月期・有価証券報告書／提出会社）。中途採用の状況、求められる人材、選考フロー、年収の考え方をまとめています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ファナックへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "ファナック（6954）の平均年収・中途採用・選考フローを有価証券報告書にもとづいて解説します。",
  },
};

const faqData = [
  {
    "q": "ファナックの平均年収はいくらですか？",
    "a": "有価証券報告書によると平均年間給与は約1,144万円（2026年3月期・提出会社単体）です。前期（2025年3月期）は約1,163万円でした。FA・産業用ロボット分野の企業として高めの水準ですが、職種・年代・役職により実際のレンジは異なります。"
  },
  {
    "q": "ファナックは中途採用を行っていますか？",
    "a": "はい。技術系を中心にキャリア採用が行われることがあります。募集状況は時期により変動するため、公式採用サイトでご確認ください。"
  },
  {
    "q": "ファナックの転職難易度は高いですか？",
    "a": "知名度の高い企業で、専門性を持つ経験者採用が中心です。FA・産業用ロボットや近接領域での実務経験を持つ方が有利です。"
  },
  {
    "q": "ファナックの平均勤続年数はどのくらいですか？",
    "a": "有価証券報告書の平均勤続年数は約15.3年（2026年3月期・提出会社）です。平均年齢は約40.0歳です。"
  },
  {
    "q": "ファナックの本社はどこですか？",
    "a": "本社は山梨県南都留郡忍野村です。事業所・工場勤務の職種もあり、応募ポジションにより勤務地は異なります。"
  }
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "ファナックへの転職は難しい？中途採用・平均年収・選考【有価証券報告書準拠】",
  dateModified: "2026-07-22",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/fanuc/" },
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "ファナック" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ファナックへの転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/fanuc.jpg" alt="ファナックの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">ファナック 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            ファナック（証券コード6954）は、工作機械用CNC（数値制御装置）や産業用ロボット、ロボマシンを手がける、FA・ロボットで世界トップクラスのメーカーです。山梨県忍野村の広大な拠点と高収益体質で知られます。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">ファナック転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">ファナックの基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">ファナックの中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">ファナックで求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">ファナックの選考フロー（公式記載）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">ファナックの年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">ファナック転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">ファナック転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">ファナック転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約1,144万円です（2026年3月期・有価証券報告書・単体）。製造業として高い水準です。</li>
            <li>CNC・産業用ロボットで世界トップクラスのメーカーです。高収益体質で知られています。</li>
            <li>平均年齢は40.0歳、平均勤続年数は15.3年です。忍野村の拠点を軸にした独自の企業文化があります。</li>
            <li>制御・ソフト・機械設計・サービスエンジニアなどの技術職が中心です。</li>
          </ul>
        </div>

        <h2 id="s2">ファナックの基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "ファナック" },
                { label: "証券コード", value: "6954（東証プライム）" },
                { label: "本社", value: "山梨県南都留郡忍野村" },
                { label: "事業内容", value: "FA（工作機械用CNC等）・産業用ロボット・ロボマシンの開発・製造・販売" },
                { label: "平均年間給与", value: "約1,144万円（2026年3月期・有価証券報告書／提出会社）" },
                { label: "平均年齢", value: "約40.0歳（同・提出会社）" },
                { label: "平均勤続年数", value: "約15.3年（同・提出会社）" },
                { label: "従業員数", value: "4,842名（提出会社単体）" },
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
          ※数値は有価証券報告書（提出会社）に基づく全社平均です。職種・年代・役職により実際の年収は異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">ファナックの中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">ファナックは公式に「経験者採用」を行っており、<a href="https://www.fanuc.co.jp/ja/employ/career.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">経験者採用ページ</a>と<a href="https://www.fanuc.co.jp/ja/employ/infomation/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">募集職種一覧</a>が公開されています。募集は「研究開発」「セールス・サービス」「製造」「コーポレート・その他」の4カテゴリで、応募は当社メールアドレス（recruit@fanuc.co.jp）宛に履歴書・職務経歴書を送付するエントリー方式です。</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>研究開発：サーボアンプ・パルスコーダ開発業務／ハードウェア開発業務／機械設計業務／ソフトウェア開発業務／ロボカット加工技術開発業務／品質管理業務などがあります。</li>
            <li>セールス・サービス：ロボットセールス業務／ロボット技術サポート業務／FAセールス推進業務／フィールドサービスエンジニア。</li>
            <li>製造：ロボットの組立工程改善業務／ロボットの試験工程改善業務／機械加工部技術業務などがあります。コーポレート・その他：アプリケーション開発業務／Web開発業務／人事制度企画・運用業務／購買・調達業務などがあります。</li>
            <li>※2026年7月31日に公式採用サイトで確認しました。募集状況は変動するため、最新情報は公式サイトでご確認ください。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-4">20代・第二新卒でファナックのような大手企業を目指す場合は、<FelmatTextLink slug="agent-navi" text="転職AGENT Navi(PR)" />などの若手特化型の転職エージェントで、求人の紹介と応募書類の添削を受ける方法があります。</p>
        </div>

        <h2 id="s4">ファナックで求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "制御・自動化の技術力", desc: "CNC・サーボ・ロボット制御など、応募領域に沿った制御／ソフトの技術力が重視されます。" },
            { title: "信頼性を追う姿勢", desc: "顧客の生産ラインを止めない高信頼な製品づくりへのこだわりが評価されます。" },
            { title: "現場・拠点への適応", desc: "忍野村を中心とした拠点環境で腰を据えて働ける適応力が問われます。" },
            { title: "グローバル保守の視点", desc: "世界中で稼働する装置を支えるため、サービス・保守の視点が活きます。" },
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="agent-navi" heading="20代・第二新卒の転職サポート(無料)" />

        <h2 id="s5">ファナックの選考フロー（公式記載）</h2>
        <p className="text-sm text-text-muted mb-4">※公式採用ページに記載された流れです（2026年7月31日確認）。詳細・最新情報は公式採用サイトでご確認ください。</p>
        <div className="space-y-5 mb-8">
          {[
            { step: 1, title: "エントリー", desc: "当社メールアドレス（recruit@fanuc.co.jp）宛に履歴書・職務経歴書を送付します。" },
            { step: 2, title: "書類選考", desc: "送付した履歴書・職務経歴書をもとに選考が行われます。" },
            { step: 3, title: "適性検査（Web）", desc: "Web形式の適性検査を受検します。" },
            { step: 4, title: "面接", desc: "複数回実施されます（回数は部署により異なります）。基本はオンラインでの実施です。" },
            { step: 5, title: "最終面接", desc: "原則、本社（山梨県忍野村）にて対面面接となります。" },
            { step: 6, title: "内定", desc: "選考通過後、内定となります。" },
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

        <h2 id="s6">ファナックの年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約1,144万円（2026年3月期）は単体全社員の平均です。職種・役職により水準は異なります。</li>
            <li>設備投資サイクルで業績が変動し、処遇に反映されやすい傾向があります。</li>
            <li>中途入社時の提示額はポジション・経験により異なるため、転職エージェントを通じた確認をおすすめします。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-3">正確な想定年収は、転職エージェントを通じてポジションごとのレンジを確認することをおすすめします。</p>
        </div>

        <h2 id="s7">ファナック転職で活用したい転職エージェント</h2>
        <p className="text-sm text-text-muted mb-4">公式採用ページの確認に加えて、複数の転職エージェントに登録すると、求人情報を広く集めて比較検討しやすくなります。</p>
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

        <h2 id="s8">ファナック転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">ファナック転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、転職エージェントを通じてご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/maker-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">メーカー年収ランキング</Link>
            <Link href="/company/keyence/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">キーエンス転職ガイド</Link>
            <Link href="/company/toyota/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">トヨタ自動車転職ガイド</Link>
            <Link href="/company/sony/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ソニー転職ガイド</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
