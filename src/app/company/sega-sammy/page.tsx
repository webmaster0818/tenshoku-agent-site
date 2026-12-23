import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  alternates: { canonical: "/company/sega-sammy/" },
  title: "セガサミーへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "セガサミー（証券コード6460）への転職を有価証券報告書などの一次データで解説します。平均年間給与は約884万円（2026年3月期・有価証券報告書／提出会社）。中途採用の状況、求められる人材、選考フロー、年収の考え方をまとめました。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "セガサミーへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "セガサミー（6460）の平均年収・中途採用・選考フローを有価証券報告書ベースで解説します。",
  },
};

const faqData = [
  {
    "q": "セガサミーの平均年収はいくらですか？",
    "a": "有価証券報告書によると、提出会社（持株会社単体）の平均年間給与は約884万円（2026年3月期）です。ただし本社機能スタッフ408名の平均であり、セガやサミー等の事業会社の給与水準とは異なります。"
  },
  {
    "q": "平均勤続年数が約4.9年と短いのはなぜですか？",
    "a": "持株会社の設立経緯や事業会社からの出向・転籍の構造によるものです。グループとしての定着率の低さを示すものではありません。"
  },
  {
    "q": "セガサミーは中途採用を行っていますか？",
    "a": "はい。セガ（ゲーム開発）・サミー（遊技機）等の事業会社単位でキャリア採用を継続的に実施しています。"
  },
  {
    "q": "セガの転職難易度は高いですか？",
    "a": "龍が如く・ペルソナ等の人気IPを持つ大手開発会社のため、開発職は相応の競争があります。ポートフォリオと実務経験の質が問われます。"
  },
  {
    "q": "勤務地はどこですか？",
    "a": "セガ・HDは東京（品川区大崎周辺）が中心です。職種・事業会社により異なるため募集要項でご確認ください。"
  },
  {
    "q": "遊技機業界の経験がなくてもサミーに応募できますか？",
    "a": "機構設計・組み込みソフト・映像制作など、近接するメーカー系・エンタメ系の経験は評価される余地があります。募集要項の要件をご確認ください。"
  }
];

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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "セガサミー" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            セガサミーへの転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/sega-sammy.jpg" alt="セガサミーHDの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">セガサミーHD 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            セガサミーホールディングス（証券コード6460）は「ソニック」「龍が如く」「ペルソナ」等を持つセガと、遊技機のサミーを中核とする総合エンタテインメント企業です。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">セガサミー転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">セガサミーの基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">セガサミーの中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">セガサミーで求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">セガサミーの選考フロー（一般的な流れ）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">セガサミーの年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">セガサミー転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">セガサミー転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">セガサミー転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>提出会社（単体）の平均年間給与は約884万円（2026年3月期・有価証券報告書）です。持株会社単体408名の数値であり、セガ・サミー等の事業会社の水準とは異なります。</li>
            <li>平均勤続約4.9年はHDの設立経緯・出向構造によるもので、ネガティブな指標ではない点にご留意ください。</li>
            <li>セガのゲーム開発職（コンシューマ・モバイル）を中心に、事業会社単位でキャリア採用が活発に行われています。</li>
            <li>「龍が如く」「ペルソナ」等の看板IPの海外展開が加速しており、グローバル志向の人材へのニーズもあります。</li>
          </ul>
        </div>

        <h2 id="s2">セガサミーの基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "セガサミーホールディングス" },
                { label: "証券コード", value: "6460（東証プライム）" },
                { label: "本社", value: "東京都品川区" },
                { label: "事業内容", value: "ゲーム（セガ）・遊技機（サミー）等を展開する持株会社（「ソニック」「龍が如く」「ペルソナ」等のIPを保有）" },
                { label: "平均年間給与", value: "約884万円（2026年3月期・有価証券報告書／提出会社）" },
                { label: "平均年齢", value: "約43.1歳（同・提出会社）" },
                { label: "平均勤続年数", value: "約4.9年（同・提出会社）" },
                { label: "従業員数", value: "408名（同・提出会社単体）／連結の人数は公式サイトをご確認ください" },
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
          ※数値は有価証券報告書（提出会社）に基づく全社平均です。職種・年代・役職により実際の年収は異なります。セガサミーホールディングスは持株会社であり、有価証券報告書の数値は提出会社（単体・408名）＝本社機能スタッフの平均です。平均勤続約4.9年と短いのは、HD設立の経緯や事業会社からの出向・転籍構造によるもので、定着率の低さを意味するものではありません。ゲーム開発はセガ、遊技機はサミー等の事業会社が担います。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">セガサミーの中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">採用主体はセガサミーホールディングスではなく事業会社側です。ゲーム開発のキャリア採用は「株式会社セガ・株式会社セガ フェイブ アミューズメントコンテンツカンパニー・株式会社セガ札幌スタジオは合同で採用活動をしています」と公式に記載されており、セガの<a href="https://www.sega.co.jp/recruit/career/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">キャリア採用ページ</a>から<a href="https://hrmos.co/pages/sega" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">HRMOS上の求人一覧</a>（確認時点で約92件）へ案内され、各求人ページから応募する形式です。</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>応募窓口は持株会社（セガサミーHD）ではなく事業会社（株式会社セガ等の合同採用グループ）です。</li>
            <li>募集職種のカテゴリ（公式求人一覧の表記）: ゲーム開発職（プランナー、プログラマ・エンジニア（CS）、デザイナー（CS）、サウンド、TAなど）／ビジネス職（マーケティング・宣伝、営業（CS）、経営企画・事業企画など）／事業支援・バックオフィス／グループ会社の区分です。</li>
            <li>キャリア採用ページでは、確認時点でテクニカルアーティストとプログラマの募集がピックアップ掲載されていました。雇用形態は正社員・契約社員・アルバイトが掲載されています。</li>
            <li>勤務地（求人一覧の公式記載）: 東京都品川区西品川（大崎本社）、北海道札幌市北区（セガ札幌スタジオ）です。</li>
          </ul>
          <p className="text-xs text-text-muted mt-4">
            ※2026年7月31日に公式採用サイトで確認しました。募集状況は変動するため、最新情報は公式サイトでご確認ください。
          </p>
          <p className="text-sm text-text-secondary mt-4">IT・Web系の求人を非公開求人も含めて比較する場合は、IT特化の<FelmatTextLink slug="unison-ex" text="ユニゾンキャリア(PR)" />などの転職エージェントの利用も選択肢となります。</p>
        </div>

        <h2 id="s4">セガサミーで求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "ゲーム開発の実務経験", desc: "コンシューマタイトルの開発経験や、モバイル運営タイトルの経験など、応募職種に直結する実績が評価されます。" },
            { title: "IP・ブランドへの理解", desc: "ソニック・龍が如く・ペルソナ等の看板IPへの理解と敬意は、志望動機の説得力を高めます。" },
            { title: "グローバル展開への適応", desc: "海外売上の比重が高まっており、海外スタジオ・海外市場と関わる場面が増えています。" },
            { title: "事業会社を跨ぐ協働力", desc: "HD体制のもとグループ横断のプロジェクトもあり、調整力・協働力が求められます。" }
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="unison-ex" heading="IT・Web職種の転職サポート(無料)" />

        <h2 id="s5">セガサミーの選考フロー（一般的な流れ）</h2>
        <p className="text-sm text-text-muted mb-4">※以下は中途採用における一般的な選考の流れの一例です。職種・時期により異なります。</p>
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

        <h2 id="s6">セガサミーの年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約884万円（2026年3月期）は持株会社単体（408名）の平均で、セガ・サミー等の事業会社の水準を直接示すものではありません。</li>
            <li>平均勤続4.9年はHD構造に由来するものであり、待遇や定着率の判断材料にはなりません。</li>
            <li>事業会社・職種ごとの想定年収は、求人票や転職エージェントを通じて必ずご確認ください。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-3">正確な想定年収は、転職エージェントを通じてポジションごとのレンジをご確認ください。</p>
        </div>

        <h2 id="s7">セガサミー転職で活用したい転職エージェント</h2>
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

        <h2 id="s8">セガサミー転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">セガサミー転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、転職エージェントを通じてご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/game-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ゲーム会社 年収ランキング</Link>
            <Link href="/company/nintendo/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">任天堂転職ガイド</Link>
            <Link href="/company/capcom/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">カプコン転職ガイド</Link>
            <Link href="/company/koei-tecmo/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">コーエーテクモ転職ガイド</Link>
            <Link href="/company/konami/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">コナミ転職ガイド</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
