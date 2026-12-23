import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  title: "アドバンテストへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "アドバンテスト（証券コード6857）への転職について、有価証券報告書などの一次データにもとづいて解説します。平均年間給与は約1,097万円（2026年3月期・有価証券報告書／提出会社）です。中途採用の状況、求められる人材、選考フロー、年収の考え方をまとめました。",
  alternates: { canonical: "/company/advantest/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "アドバンテストへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "アドバンテスト（6857）の平均年収・中途採用・選考フローを有価証券報告書ベースで解説します。",
  },
};

const faqData = [
  {
    "q": "アドバンテストの平均年収はいくらですか？",
    "a": "有価証券報告書によると平均年間給与は10,977,033円（約1,097万円・2026年3月期・提出会社単体）です。対前事業年度増減率は+4.6%でした。有価証券報告書の注記のとおり税込み支給額で基準外給与及び賞与を含む数値であり、単体2,033名の全従業員平均です。職種・年代・役職により実際のレンジは異なります。"
  },
  {
    "q": "アドバンテストは中途採用を行っていますか？",
    "a": "はい。公式サイトにキャリア採用の案内ページがあり、応募は専用のキャリア採用サイト（HRMOS）で受け付けています。2026年8月1日の確認時点では正社員求人46件（技術系30・生産系14・営業系1・人事1）が掲載されていました。募集状況は変動するため、最新の情報は公式サイトにてご確認ください。"
  },
  {
    "q": "アドバンテストの転職難易度は高いですか？",
    "a": "半導体テストシステムで世界的に知られる企業で、専門性を持つ経験者採用が中心です。電気・電子、メカ、ソフトウェアなど募集職種に近い実務経験を持つ方が有利です。"
  },
  {
    "q": "アドバンテストの平均勤続年数はどのくらいですか？",
    "a": "有価証券報告書の平均勤続年数は20.16年、平均年齢は45.68歳（2026年3月期・提出会社）で、長期就業の傾向が読み取れます。"
  },
  {
    "q": "単体の平均年収はグループ全体の水準と同じですか？",
    "a": "異なります。有価証券報告書では連結従業員7,241名に対し提出会社単体は2,033名で、単体はグループの約3割弱にあたる国内中核部分です。平均年間給与約1,097万円はこの単体・全従業員の平均であり、グループ全体の水準を示すものではありません。"
  },
  {
    "q": "アドバンテストの本社はどこですか？",
    "a": "本社は東京都千代田区丸の内1丁目6番2号です。応募ポジションにより勤務地は異なります。"
  }
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "アドバンテストへの転職は難しい？中途採用・平均年収・選考【有価証券報告書準拠】",
  dateModified: "2026-08-01",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/advantest/" },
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "アドバンテスト" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            アドバンテストへの転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/advantest.jpg" alt="アドバンテストの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">アドバンテスト 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            アドバンテスト（証券コード6857）は、半導体テストシステム（SoC・メモリ試験装置）およびメカトロニクス関連製品の製造・販売を手がけるメーカーです。半導体の品質を最終工程で支えるテスタ分野の代表的企業として知られています。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">アドバンテスト転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">アドバンテストの基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">アドバンテストの中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">アドバンテストで求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">アドバンテストの選考フロー（一般的な流れ）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">アドバンテストの年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">アドバンテスト転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">アドバンテスト転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">アドバンテスト転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は10,977,033円・約1,097万円です（2026年3月期・有価証券報告書）。提出会社単体2,033名の全従業員平均であり、対前事業年度増減率は+4.6%です。</li>
            <li>単体はグループの約3割弱（連結7,241名に対し2,033名）にあたる国内中核部分です。単体の平均はグループ全体の水準とは異なる点にご留意ください。</li>
            <li>平均勤続20.16年・平均年齢45.68歳と、長期就業型の構成です。アドバンテスト労働組合（電機連合加盟）があります。</li>
            <li>キャリア採用の求人は専用サイト（HRMOS）に通年で掲載されています。確認時点では正社員求人46件（技術系30・生産系14・営業系1・人事1）が掲載されていました。</li>
          </ul>
        </div>

        <h2 id="s2">アドバンテストの基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "株式会社アドバンテスト" },
                { label: "証券コード", value: "6857" },
                { label: "本社", value: "東京都千代田区丸の内1丁目6番2号" },
                { label: "事業内容", value: "半導体テストシステム（SoC・メモリ試験装置）およびメカトロニクス関連製品の製造・販売（事業会社）" },
                { label: "平均年間給与", value: "10,977,033円（2026年3月期・有価証券報告書／提出会社。税込み支給額で基準外給与及び賞与を含む）" },
                { label: "決算期", value: "3月末決算（最新の有価証券報告書は第84期・2026年3月期、2026年6月26日提出）" },
                { label: "平均年齢", value: "45.68歳（同・提出会社）" },
                { label: "平均勤続年数", value: "20.16年（同・提出会社）" },
                { label: "従業員数", value: "2,033名（提出会社単体・臨時雇用者 年平均290名を外数）／連結7,241名" },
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
          ※2026年3月期の数値は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YKTA.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">有価証券報告書</a>（2026年6月26日提出、EDINETで2026年10月23日確認）に基づく提出会社単体・全従業員の平均です。2025年3月期以前の推移は、2025年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100W4E8.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第83期の有価証券報告書</a>（2025年6月25日提出・PDF 7ページ・10,491,797円・1,988人・45.83歳・20.15年）、2024年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100TTJ3.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第82期の有価証券報告書</a>（2024年6月26日提出・PDF 9ページ・10,053,648円・2,011人・46.05歳・20.44年）、2023年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100R218.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第81期の有価証券報告書</a>（2023年6月23日提出・PDF 9ページ・10,100,010円・1,988人・46.07歳・20.74年）、2022年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100OCWZ.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第80期の有価証券報告書</a>（2022年6月22日提出・PDF 9ページ・10,192,826円・1,986人・46.11歳・20.95年）の「提出会社の状況」の原本（EDINETで2026年12月4日確認）に基づく提出会社単体・全従業員の平均です。万円表示は万円未満を切り捨てています。職種・年代・役職により実際の年収は異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">アドバンテストの中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">アドバンテストは公式サイトに<a href="https://www.advantest.com/ja/about/career-jp/career/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">キャリア採用の案内ページ</a>を設けており、応募は専用の<a href="https://hrmos.co/pages/advantest?recruitment_country=jp" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">キャリア採用サイト（HRMOS）</a>で受け付けています。確認時点では正社員求人46件が「技術系（30）・生産系（14）・営業系（1）・人事（1）」に分類されて掲載されていました。</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>募集職種（公式表記の例）：電気/電子ハードウェア開発／メカ設計・開発／ソフトウェア開発／フィールドサービスエンジニア（FSE）／ITエンジニアなどがあります。</li>
            <li>生産系ほか：製造技術／生産DX／生産管理／開発購買・グローバル調達・サプライチェーンなどがあります。</li>
            <li>コーポレート系：販売支援／人事などがあります。</li>
            <li>※2026年8月1日に公式採用サイトで確認しました。募集状況は変動するため、最新の情報は公式サイトにてご確認ください。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-4">20代・第二新卒でアドバンテストのような大手企業を目指す場合は、<FelmatTextLink slug="agent-navi" text="転職AGENT Navi(PR)" />などの若手特化エージェントで、求人の紹介と応募書類の添削を受ける方法があります。</p>
        </div>

        <h2 id="s4">アドバンテストで求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "半導体・計測分野の専門性", desc: "テストシステムを支える電気・電子、メカ、ソフトウェア、計測など関連分野での実務経験が中核職種で評価されます。" },
            { title: "ハード×ソフトの横断力", desc: "試験装置はハードウェアとソフトウェアの複合システムのため、領域を跨いで課題を解決できる人材が活躍できます。" },
            { title: "グローバル対応力", desc: "連結7,241名のうち単体は2,033名で、海外拠点・海外顧客との協働機会が多く、英語や異文化協働の力が求められます。" },
            { title: "腰を据えて取り組む姿勢", desc: "平均勤続20.16年という数字が示すように、長期で専門性を深める働き方との相性が問われます。" }
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="agent-navi" heading="20代・第二新卒の転職サポート(無料)" />

        <h2 id="s5">アドバンテストの選考フロー（一般的な流れ）</h2>
        <p className="text-sm text-text-muted mb-4">※以下は中途採用における一般的な選考の流れの一例です。職種・時期により異なります。詳細は公式キャリア採用サイトでご確認ください。</p>
        <div className="space-y-5 mb-8">
          {[
            { step: 1, title: "書類選考", desc: "履歴書・職務経歴書（開発職はポートフォリオ等）を提出します。応募職種で求められる経験・スキルとの適合性が確認されます。" },
            { step: 2, title: "一次面接", desc: "現場のマネージャー等による面接が行われます。主に実務経験・専門スキル・応募動機が確認されます。" },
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

        <h2 id="s6">アドバンテストの年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約1,097万円（2026年3月期）は提出会社単体・全従業員2,033名の平均です。有価証券報告書の注記のとおり、税込み支給額で基準外給与及び賞与を含みます。</li>
            <li>単体は連結7,241名の約3割弱にあたる国内中核部分であり、グループ全体の水準を示す数値ではありません。</li>
            <li>各期の有価証券報告書では、2022年3月期1,019万円→2023年3月期1,010万円→2024年3月期1,005万円→2025年3月期1,049万円→2026年3月期1,097万円と推移しています。</li>
            <li>中途入社時の提示額はポジション・経験により異なるため、転職エージェント経由での確認が有効です。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-3">正確な想定年収は、転職エージェントを通じてポジションごとのレンジをご確認いただくことをおすすめします。</p>
        </div>

        <h2 id="s7">アドバンテスト転職で活用したい転職エージェント</h2>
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

        <h2 id="s8">アドバンテスト転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">アドバンテスト転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、転職エージェントを通じてご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/maker-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">メーカー年収ランキング</Link>
            <Link href="/company/semiconductor-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">半導体年収ランキング</Link>
            <Link href="/company/tokyo-electron/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">東京エレクトロン転職ガイド</Link>
            <Link href="/company/disco/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ディスコ転職ガイド</Link>
            <Link href="/company/lasertec/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">レーザーテック転職ガイド</Link>
            <Link href="/company/murata/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">村田製作所転職ガイド</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
