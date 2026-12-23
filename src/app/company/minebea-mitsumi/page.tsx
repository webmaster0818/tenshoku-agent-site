import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  title: "ミネベアミツミへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "ミネベアミツミ（証券コード6479）への転職を有価証券報告書などの一次データで解説します。平均年間給与は約785万円（2026年3月期・有価証券報告書／提出会社）。中途採用の状況、求められる人材、選考フロー、年収の考え方をまとめました。",
  alternates: { canonical: "/company/minebea-mitsumi/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ミネベアミツミへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "ミネベアミツミ（6479）の平均年収・中途採用・選考フローを有価証券報告書ベースで解説します。",
  },
};

const faqData = [
  {
    "q": "ミネベアミツミの平均年収はいくらですか？",
    "a": "2026年3月期の有価証券報告書（2026年6月24日提出、EDINETで2026年11月23日確認）によると、平均年間給与は7,853千円（約785万円・提出会社単体）です。従業員4,946名（提出会社）の全従業員平均であり、職種・年代・役職により実際の年収は異なります。"
  },
  {
    "q": "ミネベアミツミは中途採用を行っていますか？",
    "a": "はい。2026年12月18日時点で、公式サイトの採用情報ページにキャリア採用（中途採用）の専用ページが設けられており、「職種一覧（キャリア採用）」から外部の採用システム経由で応募できる仕組みになっています。元社員向けの「ジョブ・リターン制度」のエントリー窓口も用意されています。具体的な募集職種はリンク先の職種一覧で公開されているため、最新の募集状況は公式サイトでご確認ください。"
  },
  {
    "q": "ミネベアミツミの転職難易度は高いですか？",
    "a": "キャリア採用の常設窓口があり、応募ルート自体は開かれています。ベアリングなどの機械加工品、電子デバイス・半導体・小型モーターなどの電子機器、自動車部品・産業機械・住宅機器と事業領域が広いため、応募ポジションに対応する専門経験を持つ方が有利とみられます。"
  },
  {
    "q": "ミネベアミツミの平均勤続年数・平均年齢はどのくらいですか？",
    "a": "2026年3月期の有価証券報告書によると、平均勤続年数は15.9年、平均年齢は45.0歳（2026年3月期・提出会社）です。"
  },
  {
    "q": "ミネベアミツミの従業員数はどのくらいですか？",
    "a": "2026年3月期の有価証券報告書によると、提出会社単体で4,946名（2026年3月期）です。"
  },
  {
    "q": "ミネベアミツミの本社はどこですか？",
    "a": "公式サイトの会社概要によると、本社所在地（軽井沢工場）は長野県北佐久郡御代田町大字御代田4106-73、東京本部所在地は東京都港区東新橋1-9-3です。応募ポジションにより勤務地は異なります。"
  }
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "ミネベアミツミへの転職は難しい？中途採用・平均年収・選考【有価証券報告書準拠】",
  dateModified: "2026-11-23",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/minebea-mitsumi/" },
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "ミネベアミツミ" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ミネベアミツミへの転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/minebea-mitsumi.jpg" alt="ミネベアミツミの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">ミネベアミツミ 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            ミネベアミツミ（証券コード6479）は、ベアリングなどの機械加工品事業、電子デバイス・半導体・小型モーターなどの電子機器事業、自動車部品・産業機械・住宅機器事業を手がける精密部品メーカーです。公式サイトにキャリア採用の常設窓口があり、中途からの応募ルートが開かれています。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">ミネベアミツミ転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">ミネベアミツミの基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">ミネベアミツミの中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">ミネベアミツミで求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">ミネベアミツミの選考フロー（一般的な流れ）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">ミネベアミツミの年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">ミネベアミツミ転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">ミネベアミツミ転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">ミネベアミツミ転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約785万円（7,853千円、2026年3月期・有価証券報告書、EDINETで2026年11月23日確認）。提出会社単体4,946名の全従業員平均です。</li>
            <li>公式サイトにキャリア採用（中途採用）の専用ページと応募窓口があり、元社員向けのジョブ・リターン制度も用意されています（2026年12月18日確認）。</li>
            <li>平均年齢は45.0歳、平均勤続年数は15.9年で、長期就業の傾向がうかがえます。</li>
            <li>機械加工品・電子機器・自動車部品等と事業領域が広く、ポジションに合った専門経験が評価されやすい傾向があります。</li>
          </ul>
        </div>

        <h2 id="s2">ミネベアミツミの基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "ミネベアミツミ株式会社" },
                { label: "証券コード", value: "6479" },
                { label: "本社", value: "長野県北佐久郡御代田町大字御代田4106-73（本社・軽井沢工場）／東京本部：東京都港区東新橋1-9-3" },
                { label: "事業内容", value: "ベアリングなどの機械加工品事業、電子デバイス・半導体・小型モーターなどの電子機器事業、自動車部品・産業機械・住宅機器事業" },
                { label: "平均年間給与", value: "約785万円（7,853千円、2026年3月期・有価証券報告書／提出会社）" },
                { label: "平均年齢", value: "45.0歳（同・提出会社）" },
                { label: "平均勤続年数", value: "15.9年（同・提出会社）" },
                { label: "従業員数", value: "4,946名（提出会社単体）" },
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
          ※数値は有価証券報告書の原本（EDINETで2026年11月23日確認）に基づく提出会社単体の平均です。2026年3月期の<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YISS.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第80期の有価証券報告書</a>（2026年6月24日提出）に基づきます。有価証券報告書の注記により、従業員数4,946名は就業人員数です。平均年間給与には賞与及び基準外賃金が含まれます。対前事業年度増減率は3.0%と記載されています。職種・年代・役職により実際の年収は異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">ミネベアミツミの中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">2026年12月18日時点で、ミネベアミツミの<a href="https://www.minebeamitsumi.com/corp/recruit/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">公式採用情報ページ</a>には、新卒採用とは別にキャリア採用（中途採用）の専用ページが設けられています。</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>キャリア採用ページには「職種一覧（キャリア採用）」の案内があり、外部の採用システム経由でエントリーする仕組みになっています。</li>
            <li>元社員向けの「ジョブ・リターン制度」のエントリー窓口も別途用意されています。</li>
            <li>キャリア採用の具体的な募集職種は、公式ページからリンクされた職種一覧で公開されています。</li>
            <li>公式採用サイトには「キャリア入社者の声」のコンテンツもあり、中途入社者の受け入れ実績がうかがえます。</li>
            <li>※2026年12月18日に公式サイトの採用情報ページ・キャリア採用ページで確認しました。募集状況は変動するため、最新の情報は公式サイトでご確認ください。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-4">20代・第二新卒でミネベアミツミのような大手企業を目指す場合は、<FelmatTextLink slug="agent-navi" text="転職AGENT Navi(PR)" />などの若手特化エージェントで、求人の紹介と応募書類の添削を受ける方法があります。</p>
        </div>

        <h2 id="s4">ミネベアミツミで求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "精密部品・量産ものづくりの専門性", desc: "ベアリングをはじめとする機械加工品を主力とするため、精密加工・生産技術・品質管理などの製造業経験が評価されます。" },
            { title: "電子・半導体分野の技術力", desc: "電子デバイス・半導体・小型モーターなどの電子機器事業も柱であり、電気・電子・半導体分野の設計開発経験が活きます。" },
            { title: "幅広い事業領域への適応力", desc: "機械加工品から自動車部品・産業機械・住宅機器まで事業が広く、担当領域を越えて学び続けられる姿勢が求められます。" },
            { title: "ポジションに合った実務経験", desc: "キャリア採用は職種一覧に基づく職種別の応募が基本のため、応募ポジションと自身の経験の適合性が重視されます。" }
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="agent-navi" heading="20代・第二新卒の転職サポート(無料)" />

        <h2 id="s5">ミネベアミツミの選考フロー（一般的な流れ）</h2>
        <p className="text-sm text-text-muted mb-4">※職種ごとの詳細な選考フローは応募先の募集要項で案内されます。以下は中途採用における一般的な選考の流れの一例です。職種・時期により異なります。</p>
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

        <h2 id="s6">ミネベアミツミの年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約785万円（2026年3月期）は提出会社単体・全従業員4,946名の平均であり、職種・年代・役職により実際の水準は異なります。</li>
            <li>平均年齢45.0歳・平均勤続15.9年の構成での平均値である点にご留意ください。</li>
            <li>中途入社時の提示額はポジション・経験により異なるため、エージェント経由での確認が有効です。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-3">正確な想定年収は、転職エージェントを通じてポジションごとのレンジを確認することをおすすめします。</p>
        </div>

        <h2 id="s7">ミネベアミツミ転職で活用したい転職エージェント</h2>
        <p className="text-sm text-text-muted mb-4">公式窓口への直接応募に加えて、エージェント経由で求人情報を広く集めると比較検討がしやすくなります。</p>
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

        <h2 id="s8">ミネベアミツミ転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">ミネベアミツミ転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、公式のキャリア採用ページと転職エージェントの両方でご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/maker-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">メーカー年収ランキング</Link>
            <Link href="/company/nidec/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ニデック転職ガイド</Link>
            <Link href="/company/murata/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">村田製作所転職ガイド</Link>
            <Link href="/company/smc/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">SMC転職ガイド</Link>
            <Link href="/company/yaskawa/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">安川電機転職ガイド</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
