import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  title: "レーザーテックへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "レーザーテック（証券コード6920）への転職を有価証券報告書などの一次データで解説します。平均年間給与は約1,881万円（2026年6月期・有価証券報告書／提出会社）。中途採用の状況、求められる人材、選考フロー、年収の考え方をまとめました。",
  alternates: { canonical: "/company/lasertec/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "レーザーテックへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "レーザーテック（6920）の平均年収・中途採用・選考フローを有価証券報告書ベースで解説します。",
  },
};

const faqData = [
  {
    "q": "レーザーテックの平均年収はいくらですか？",
    "a": "2026年9月24日に提出された有価証券報告書（2026年6月期）によると、平均年間給与は18,811,567円（約1,881万円・提出会社単体）で、前事業年度の16,808,225円から11.9%増えています。有価証券報告書の注記のとおり賞与及び時間外手当等の基準外賃金を含む数値で、単体534名の全従業員平均です。"
  },
  {
    "q": "レーザーテックは中途採用を行っていますか？",
    "a": "2026年8月1日時点で、公式サイトの採用情報は新卒採用サイト（2027年卒・2028年卒対象）へのリンクとなっており、中途採用（キャリア採用）の窓口は公式サイト上では確認できませんでした。英語版Careersページにも確認時点で「There are currently no vacancies available」と記載されています。中途で入社するルートは転職エージェント経由の求人などが中心になるとみられます。最新の募集状況は公式サイトでご確認ください。"
  },
  {
    "q": "レーザーテックの転職難易度は高いですか？",
    "a": "単体従業員は534名と少数で、公式サイトに中途採用の常設窓口が確認できないこともあり、募集枠は多くないとみられます。光学・検査装置や半導体関連での専門経験を持つ方が有利です。"
  },
  {
    "q": "レーザーテックの平均勤続年数・平均年齢はどのくらいですか？",
    "a": "有価証券報告書によると平均勤続年数は8.7年、平均年齢は40.1歳（2026年6月期・提出会社）です。"
  },
  {
    "q": "レーザーテックの従業員数はどのくらいですか？",
    "a": "有価証券報告書によると提出会社単体534名（出向者含まず）、連結1,335名（2026年6月30日現在）です。有価証券報告書には従業員増加の主な理由として「研究開発、装置立上げ及びサービス体制を強化するための採用による」と記載されています。"
  },
  {
    "q": "レーザーテックの本社はどこですか？",
    "a": "本社は神奈川県横浜市港北区新横浜二丁目10番地1です。応募ポジションにより勤務地は異なります。"
  }
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "レーザーテックへの転職は難しい？中途採用・平均年収・選考【有価証券報告書準拠】",
  dateModified: "2026-12-13",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/lasertec/" },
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "レーザーテック" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            レーザーテックへの転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/lasertec.jpg" alt="レーザーテックの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">レーザーテック 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            レーザーテック（証券コード6920）は、光応用技術による半導体関連検査・測定装置（EUVマスク欠陥検査装置等）の設計・製造・販売を手がける横浜本社のメーカーです。単体534名という少数の陣容で、有価証券報告書ベースの平均年間給与は上場メーカーの中でも高い水準にあります。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">レーザーテック転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">レーザーテックの基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">レーザーテックの中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">レーザーテックで求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">レーザーテックの選考フロー（一般的な流れ）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">レーザーテックの年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">レーザーテック転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">レーザーテック転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">レーザーテック転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は18,811,567円・約1,881万円（2026年6月期・有価証券報告書）で、前事業年度比11.9%増です。提出会社単体534名の全従業員平均で、賞与及び時間外手当等の基準外賃金を含みます。</li>
            <li>同社は6月末決算です。2026年6月期の有価証券報告書は2026年9月24日に提出されており、本記事の数値はこの最新の有価証券報告書にもとづいています（2026年10月17日確認）。</li>
            <li>2026年8月1日時点で、公式サイトの採用情報は新卒採用サイト（27卒・28卒対象）が中心で、中途採用（キャリア採用）の窓口は公式サイト上では確認できませんでした。</li>
            <li>平均年齢は40.1歳、平均勤続年数は8.7年です。EUVマスク欠陥検査装置等を手がける単一セグメントの事業会社です。</li>
          </ul>
        </div>

        <h2 id="s2">レーザーテックの基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "レーザーテック株式会社" },
                { label: "証券コード", value: "6920" },
                { label: "本社", value: "神奈川県横浜市港北区新横浜二丁目10番地1" },
                { label: "事業内容", value: "光応用技術による半導体関連検査・測定装置（EUVマスク欠陥検査装置等）の設計・製造・販売（単一セグメントの事業会社）" },
                { label: "平均年間給与", value: "18,811,567円（2026年6月期・有価証券報告書／提出会社。賞与及び時間外手当等の基準外賃金を含む。前事業年度比11.9%増）" },
                { label: "決算期", value: "6月末決算（最新の有価証券報告書は第64期・2026年6月期、2026年9月24日提出）" },
                { label: "平均年齢", value: "40.1歳（同・提出会社）" },
                { label: "平均勤続年数", value: "8.7年（同・提出会社）" },
                { label: "従業員数", value: "534名（提出会社単体・出向者含まず）／連結1,335名（2026年6月30日現在）" },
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
          ※数値は有価証券報告書（提出会社）に基づく単体・全従業員の平均です。出典は<a href="https://www.lasertec.co.jp/ir/data/securities.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">レーザーテック公式「有価証券報告書等」</a>掲載の2026年6月期 有価証券報告書です（2026年10月17日確認）。EDINETの<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100Z32V.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">有価証券報告書</a>（2026年9月24日提出）でも同じ値であることを確認しています（2026年10月23日）。2025年6月期以前の推移は、2025年6月期が<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100WQ7F.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第63期の有価証券報告書</a>（2025年9月25日提出・PDF 7ページ・16,808,225円・516名・40.1歳・8.3年）、2024年6月期が<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100UFKD.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第62期</a>（2024年9月27日提出・PDF 7ページ・16,384,248円・479名・39.9歳・8.3年）、2023年6月期が<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100RWZQ.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第61期</a>（2023年9月28日提出・PDF 7ページ・15,812,877円・425名・40.3歳・8.6年）、2022年6月期が<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100P96S.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第60期</a>（2022年9月29日提出・PDF 6ページ・14,482,519円・374名・40.9歳・9.2年）、2021年6月期が<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100MI7Y.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第59期</a>（2021年9月29日提出・PDF 6ページ・13,790,501円・328名・41.5歳・9.8年）の「提出会社の状況」の原本（EDINETで2026年12月13日確認）によります。万円表示は万円未満を切り捨てています。職種・年代・役職により実際の年収は異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">レーザーテックの中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">2026年8月1日時点で、レーザーテックの<a href="https://www.lasertec.co.jp/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">公式サイト</a>の採用情報は<a href="https://lasertec-saiyo.jp/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">新卒採用サイト</a>（2027年卒・2028年卒対象）へのリンクとなっており、中途採用（キャリア採用）の窓口は公式サイト上では確認できませんでした。</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>新卒採用サイトの掲載内容は27卒・28卒向けのエントリー案内が中心で、中途向けの職種・選考プロセスの記載は確認できませんでした。</li>
            <li>英語版Careersページにも確認時点で「There are currently no vacancies available」（現在募集中の求人はありません）と記載されています。</li>
            <li>一方、有価証券報告書には従業員増加の主な理由として「研究開発、装置立上げ及びサービス体制を強化するための採用による」と記載があり、人員は増加局面にあります。</li>
            <li>公式サイト以外の求人サイトや転職エージェントでの中途募集の有無は、当サイトでは確認できていません。</li>
            <li>※2026年8月1日に公式サイト・新卒採用サイト・英語版Careersページで確認した情報です。募集状況は変動するため、最新の情報は公式サイトでご確認ください。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-4">20代・第二新卒でレーザーテックのような大手企業を目指す場合は、<FelmatTextLink slug="agent-navi" text="転職AGENT Navi(PR)" />などの若手特化エージェントで、求人の紹介と応募書類の添削を受ける方法があります。</p>
        </div>

        <h2 id="s4">レーザーテックで求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "光学・検査計測分野の専門性", desc: "光応用技術による検査・測定装置を扱うため、光学、画像処理、精密機器、半導体関連での専門経験が評価されます。" },
            { title: "最先端領域への探究心", desc: "EUVマスク欠陥検査装置など半導体の最先端プロセスを支える製品を手がけるため、未踏領域に挑む姿勢が求められます。" },
            { title: "少人数の組織で広く動ける力", desc: "単体534名の陣容で装置の設計から立上げ・サービスまで担うため、担当範囲を限定せず動ける人材が活きます。" },
            { title: "顧客の現場に向き合う姿勢", desc: "有価証券報告書にも装置立上げ・サービス体制強化の採用方針が記載されており、顧客現場での対応力・責任感が重視されます。" }
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="agent-navi" heading="20代・第二新卒の転職サポート(無料)" />

        <h2 id="s5">レーザーテックの選考フロー（一般的な流れ）</h2>
        <p className="text-sm text-text-muted mb-4">※中途採用の選考フローは公式サイトで確認できなかったため、以下は中途採用における一般的な選考の流れの一例です。職種・時期により異なります。</p>
        <div className="space-y-5 mb-8">
          {[
            { step: 1, title: "書類選考", desc: "履歴書・職務経歴書（開発職はポートフォリオ等）を提出します。応募職種で求められる経験・スキルとの適合性が確認されます。" },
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

        <h2 id="s6">レーザーテックの年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約1,881万円（2026年6月期）は提出会社単体・全従業員534名の平均です。有価証券報告書の注記のとおり、賞与及び時間外手当等の基準外賃金を含みます。</li>
            <li>6月末決算のため、この数値は2026年6月30日現在のものです。次の確定値は2027年6月期の有価証券報告書で公表されます。</li>
            <li>各期の有価証券報告書の原本では2021年6月期1,379万円→2022年6月期1,448万円→2023年6月期1,581万円→2024年6月期1,638万円→2025年6月期1,680万円と推移しており、2026年6月期は有価証券報告書で1,881万円です。</li>
            <li>中途入社時の提示額はポジション・経験により異なるため、転職エージェント経由での確認が有効です。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-3">正確な想定年収は、転職エージェントを通じてポジションごとのレンジを確認することをおすすめします。</p>
        </div>

        <h2 id="s7">レーザーテック転職で活用したい転職エージェント</h2>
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

        <h2 id="s8">レーザーテック転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">レーザーテック転職を成功させるために</h2>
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
            <Link href="/company/advantest/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">アドバンテスト転職ガイド</Link>
            <Link href="/company/keyence/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">キーエンス転職ガイド</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
