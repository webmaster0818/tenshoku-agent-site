import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  alternates: { canonical: "/company/casio/" },
  title: "カシオ計算機への転職は難しい？中途採用・平均年収838万円・選考を解説【2026年】",
  description:
    "カシオ計算機（証券コード6952）への転職を有価証券報告書などの一次データで解説します。平均年間給与は約838万円（2026年3月期・有価証券報告書／提出会社）。中途採用の状況、求められる人材、選考フロー、年収の考え方をまとめました。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "カシオ計算機への転職は難しい？中途採用・平均年収838万円・選考を解説【2026年】",
    description: "カシオ計算機（6952）の平均年収・中途採用・選考フローを有価証券報告書ベースで解説します。",
  },
};

const faqData = [
  {
    "q": "カシオ計算機の平均年収はいくらですか？",
    "a": "有価証券報告書によると平均年間給与は約838万円（2026年3月期・提出会社）で、前期の約814万円から増加しています。平均年齢は44.6歳、平均勤続年数は15.7年です。職種・役職により実際のレンジは異なります。"
  },
  {
    "q": "カシオ計算機は中途採用を行っていますか？",
    "a": "はい。商品企画・設計開発・品質保証・営業などの職種でキャリア採用が行われることがあります。募集状況は時期により変動するため、公式採用サイトでご確認ください。"
  },
  {
    "q": "カシオ計算機の転職難易度は高いですか？",
    "a": "G-SHOCKをはじめ知名度の高い東証プライム上場メーカーで、応募が集まりやすい企業です。電機・精密機器など製造業での専門経験を持つ方が有利です。"
  },
  {
    "q": "カシオではどんな職種の募集がありますか？",
    "a": "商品企画・設計開発（機構・電気・ソフトウェア）・品質保証・営業などメーカー定番職種の募集が中心です。募集の有無は時期により変動するため、公式採用サイトでご確認ください。"
  },
  {
    "q": "勤務地はどこですか？",
    "a": "本社は東京都渋谷区本町1-6-2にあります。拠点勤務の職種もあり、勤務地は応募ポジションにより異なります。"
  },
  {
    "q": "定着率は高いですか？",
    "a": "有価証券報告書の平均勤続年数は約15.7年（2026年3月期・提出会社）と、上場企業の中でも長い部類です。長く働く社員が多い企業文化がうかがえます。"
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "カシオ計算機" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            カシオ計算機への転職は難しい？中途採用・平均年収838万円・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/casio.jpg" alt="カシオ計算機の公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">カシオ計算機 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            カシオ計算機（証券コード6952）はG-SHOCKなどの時計で知られる東京の大手メーカーです。時計のほか、電卓・電子辞書・電子文具・電子楽器の製造販売を展開しています。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">カシオ計算機転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">カシオ計算機の基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">カシオ計算機の中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">カシオ計算機で求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">カシオ計算機の選考フロー（一般的な流れ）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">カシオ計算機の年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">カシオ計算機転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">カシオ計算機転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">カシオ計算機転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約838万円（2026年3月期・有価証券報告書／提出会社）。前期の約814万円から増加しています（対前事業年度増減率は+2.9%）。</li>
            <li>平均勤続約15.7年・平均年齢約44.6歳と、定着率の高さがうかがえる点が特徴です。</li>
            <li>G-SHOCKをはじめとする時計事業に加え、電卓・電子辞書・電子文具・電子楽器と、幅広い製品群を展開しています。</li>
            <li>商品企画・設計開発・品質保証・営業などメーカー系職種の採用が中心です。</li>
          </ul>
        </div>

        <h2 id="s2">カシオ計算機の基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "カシオ計算機" },
                { label: "証券コード", value: "6952（東証プライム）" },
                { label: "本社", value: "東京都渋谷区本町1-6-2" },
                { label: "事業内容", value: "時計（G-SHOCK等）・電卓・電子辞書・電子文具・電子楽器の製造販売" },
                { label: "平均年間給与", value: "約838万円（2026年3月期・有価証券報告書／提出会社）" },
                { label: "平均年齢", value: "約44.6歳（同・提出会社）" },
                { label: "平均勤続年数", value: "約15.7年（同・提出会社）" },
                { label: "従業員数", value: "2,053名（同・提出会社単体）／連結の人数は公式サイトをご確認ください" },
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

        <h2 id="s3">カシオ計算機の中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">カシオ計算機は<a href="https://www.casio.co.jp/saiyou/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">公式採用ページ</a>から<a href="https://hrmos.co/pages/casio" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">公式キャリア採用ページ（HRMOS）</a>にリンクしており、「様々な分野で活躍する経験豊富な方を積極的に募集」と公式に記載されています。2026年7月31日確認時点の掲載求人は20件でした。</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>募集職種（求人一覧の公式表記例）：企業法務 / グローバルマーケティングスペシャリスト / プロジェクトマーケティングプランナー / マーケティングテクノロジーエンジニア / 営業職 / 海外管理責任者 / 海外ビジネスプロセス改革業務担当 / 社内システムエンジニア／セキュリティー担当者 / 決算/税務担当者(リーダークラス)などです（2026年7月31日確認時点）。カテゴリは営業職（海外／国内）・コーポレート職・IT職（DX／社内SE）に区分されています。</li>
            <li>勤務地：初台本社（東京）が大多数です。営業職では仙台オフィス・福岡支店、海外赴任ポジション（シンガポール、中国・上海、メキシコシティ、米ニュージャージー、インド・ニューデリー）の掲載もあります（2026年7月31日確認時点）。</li>
            <li>応募方法：HRMOSの各求人ページから応募する形式です。選考プロセスを一覧で示した公式の記載は、確認したページでは見当たりませんでした。</li>
          </ul>
          <p className="text-xs text-text-muted mt-3">※2026年7月31日に公式採用サイトで確認しました。募集状況は変動するため、最新情報は公式サイトでご確認ください。</p>
          <p className="text-sm text-text-secondary mt-4">20代・第二新卒でカシオ計算機のような大手企業を目指す場合は、<FelmatTextLink slug="agent-navi" text="転職AGENT Navi(PR)" />などの若手特化エージェントで、求人の紹介と応募書類の添削を受ける方法があります。</p>
        </div>

        <h2 id="s4">カシオ計算機で求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "電機・精密機器での実務経験", desc: "設計開発・品質保証・商品企画など、電機・精密機器または近接する製造業での経験が最も評価されます。" },
            { title: "製品品質・ブランドへの意識", desc: "G-SHOCKなど世界的に知られるブランドを扱うため、品質やブランド価値に対する誠実な姿勢が全職種で重視されます。" },
            { title: "部門を跨ぐ調整力", desc: "企画・開発・営業が連携して製品を生み出す体制のため、部門を跨ぐコミュニケーション力が求められます。" },
            { title: "腰を据えて働く姿勢", desc: "平均勤続15.7年という数字が示すように、腰を据えて長く働く文化との相性が問われます。" }
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="agent-navi" heading="20代・第二新卒の転職サポート(無料)" />

        <h2 id="s5">カシオ計算機の選考フロー（一般的な流れ）</h2>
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

        <h2 id="s6">カシオ計算機の年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約838万円（2026年3月期）は提出会社全社員の平均です。前期の約814万円から増加しています。職種（本社・拠点・営業）により水準は異なります。</li>
            <li>平均勤続15.7年・平均年齢44.6歳と、長期にわたり安定して働く社員が多い企業です。</li>
            <li>中途入社時の提示額はポジション・経験により異なるため、転職エージェントを通じた確認をおすすめします。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-3">正確な想定年収は、転職エージェントを通じてポジションごとのレンジをご確認ください。</p>
        </div>

        <h2 id="s7">カシオ計算機転職で活用したい転職エージェント</h2>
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

        <h2 id="s8">カシオ計算機転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">カシオ計算機転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、転職エージェントを通じてご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/maker-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">メーカー年収ランキング</Link>
            <Link href="/company/citizen/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">シチズン時計転職ガイド</Link>
            <Link href="/company/brother/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ブラザー工業転職ガイド</Link>
            <Link href="/company/yamaha/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ヤマハ転職ガイド</Link>
            <Link href="/company/sony/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ソニーグループ転職ガイド</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
