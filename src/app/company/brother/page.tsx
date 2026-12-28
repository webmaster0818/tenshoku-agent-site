import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  alternates: { canonical: "/company/brother/" },
  title: "ブラザー工業への転職は難しい？中途採用・平均年収805万円・選考を解説【2026年】",
  description:
    "ブラザー工業（証券コード6448）への転職を有価証券報告書などの一次データで解説します。平均年間給与は約805万円（2026年3月期・有価証券報告書／提出会社）。中途採用の状況、求められる人材、選考フロー、年収の考え方をまとめています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ブラザー工業への転職は難しい？中途採用・平均年収805万円・選考を解説【2026年】",
    description: "ブラザー工業（6448）の平均年収・中途採用・選考フローを有価証券報告書ベースで解説します。",
  },
};

const faqData = [
  {
    "q": "ブラザー工業の平均年収はいくらですか？",
    "a": "有価証券報告書によると平均年間給与は約805万円（2026年3月期・提出会社）です。対前事業年度増減率は+0.2%、平均年齢は43.6歳、平均勤続年数は13.9年です。職種・役職により実際のレンジは異なります。"
  },
  {
    "q": "ブラザー工業は中途採用を行っていますか？",
    "a": "はい。設計開発・生産技術・品質保証・営業などの職種でキャリア採用が行われることがあります。募集状況は時期により変動するため、公式採用サイトでご確認ください。"
  },
  {
    "q": "ブラザー工業の転職難易度は高いですか？",
    "a": "プリンター・工作機械などで知られる東証プライム上場の大手メーカーで、応募が集まりやすい企業です。機械・電気・ソフトウェアなど製造業での専門経験を持つ方が有利です。"
  },
  {
    "q": "ブラザー工業ではどんな職種の募集がありますか？",
    "a": "設計開発（機構・電気・ソフトウェア）・生産技術・品質保証・営業などメーカー定番職種の募集が中心です。募集の有無は時期により変動するため、公式採用サイトでご確認ください。"
  },
  {
    "q": "勤務地はどこですか？",
    "a": "本社は名古屋市瑞穂区苗代町15-1です。工場・拠点勤務の職種もあり、勤務地は応募ポジションにより異なります。"
  },
  {
    "q": "定着率は高いですか？",
    "a": "有価証券報告書の平均勤続年数は約13.9年（2026年3月期・提出会社）と、上場企業の中でも長い部類です。長く働く社員が多い企業文化がうかがえます。"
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "ブラザー工業" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ブラザー工業への転職は難しい？中途採用・平均年収805万円・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/brother.jpg" alt="ブラザー工業の公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">ブラザー工業 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            ブラザー工業（証券コード6448）はプリンター・複合機で知られる名古屋の大手メーカーです。プリンティング事業を軸に、産業用プリンティング、工作機械（マシナリー）、ギア・減速機、家庭用ミシンの5事業を展開しています。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">ブラザー工業転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">ブラザー工業の基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">ブラザー工業の中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">ブラザー工業で求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">ブラザー工業の選考フロー（一般的な流れ）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">ブラザー工業の年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">ブラザー工業転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">ブラザー工業転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">ブラザー工業転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約805万円（2026年3月期・有価証券報告書／提出会社）で、対前事業年度増減率は+0.2%です。</li>
            <li>平均勤続約13.9年・平均年齢約43.6歳と、定着率の高さがうかがえます。</li>
            <li>プリンター・複合機に加え、産業用プリンティング・工作機械・ギア・家庭用ミシンと事業が多岐にわたります。</li>
            <li>設計開発・生産技術・品質保証・営業などメーカー系職種の採用が中心です。</li>
          </ul>
        </div>

        <h2 id="s2">ブラザー工業の基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "ブラザー工業" },
                { label: "証券コード", value: "6448（東証プライム）" },
                { label: "本社", value: "名古屋市瑞穂区苗代町15-1" },
                { label: "事業内容", value: "プリンター・複合機（プリンティング）、産業用プリンティング、工作機械（マシナリー）、ギア・減速機、家庭用ミシンの5事業" },
                { label: "平均年間給与", value: "約805万円（2026年3月期・有価証券報告書／提出会社）" },
                { label: "平均年齢", value: "約43.6歳（同・提出会社）" },
                { label: "平均勤続年数", value: "約13.9年（同・提出会社）" },
                { label: "従業員数", value: "3,997名（同・提出会社単体）／連結の人数は公式サイトをご確認ください" },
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

        <h2 id="s3">ブラザー工業の中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">ブラザー工業は採用ポータルに「CAREER RECRUITING 経験者採用」セクションを常設しており、<a href="https://www.brother.co.jp/corporate/bil/recruit/portal/career/index.aspx" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">公式の経験者採用ページ</a>と<a href="https://brother-recruit.snar.jp/index.aspx" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">募集職種一覧・エントリーサイト</a>から応募できます。2026年7月31日確認時点では、工作機械（マシナリー）関連の掲載が中心でした。</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>募集職種（募集職種一覧の公式表記）：工作機械の国内営業 / 工作機械の加工技術エンジニア / 工作機械の据付・調整および操作説明業務 / NC工作機械のハードウェア設計技術者 / NC工作機械及びその周辺装置のソフトウェア開発者などがあります（2026年7月31日確認時点）。</li>
            <li>応募方法：(1)経験者採用ページの募集職種一覧（JOB TYPE）から応募する方法と、(2)外部採用サイト（brother-recruit.snar.jp）のエントリーボタンから応募する方法の2通りがあります。</li>
            <li>公式サイトには経験者採用社員のインタビューが9名分掲載されています（入社年度・部門・職種・入社の決め手・仕事内容・ブラザーの魅力）。</li>
            <li>ブラザー販売株式会社（別法人）にも独自のキャリア採用ページがあります。</li>
          </ul>
          <p className="text-xs text-text-muted mt-3">※2026年7月31日に公式採用サイトで確認した内容です。募集状況は変動するため、最新情報は公式サイトでご確認ください。</p>
          <p className="text-sm text-text-secondary mt-4">20代・第二新卒でブラザー工業のような大手企業を目指す場合は、<FelmatTextLink slug="agent-navi" text="転職AGENT Navi(PR)" />などの若手特化エージェントで、求人の紹介と応募書類の添削を受ける方法があります。</p>
        </div>

        <h2 id="s4">ブラザー工業で求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "製造業での実務経験", desc: "設計開発・品質保証・生産技術など、機械・電気・精密機器または近接する製造業での経験が最も評価されます。" },
            { title: "製品品質・安全への意識", desc: "世界中で使われるプリンターや工作機械を扱うため、品質・安全に対する誠実な姿勢が全職種で重視されます。" },
            { title: "部門をまたぐ調整力", desc: "5つの事業と工場・営業・開発が連携する体制のため、部門をまたぐコミュニケーション力が求められます。" },
            { title: "腰を据えて働く姿勢", desc: "平均勤続13.9年という数字が示すように、腰を据えて長く働く文化との相性が問われます。" }
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="agent-navi" heading="20代・第二新卒の転職サポート(無料)" />

        <h2 id="s5">ブラザー工業の選考フロー（一般的な流れ）</h2>
        <p className="text-sm text-text-muted mb-4">※以下は中途採用における一般的な選考の流れの一例です。職種・時期により異なります。</p>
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

        <h2 id="s6">ブラザー工業の年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約805万円（2026年3月期）は提出会社全社員の平均です。職種（本社・工場・営業）により水準は異なります。</li>
            <li>平均勤続13.9年・平均年齢43.6歳と、安定雇用型の構成です。</li>
            <li>中途入社時の提示額はポジション・経験により異なるため、転職エージェントを通じた確認をおすすめします。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-3">正確な想定年収は、転職エージェントを通じてポジションごとのレンジを確認することをおすすめします。</p>
        </div>

        <h2 id="s7">ブラザー工業転職で活用したい転職エージェント</h2>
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

        <h2 id="s8">ブラザー工業転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">ブラザー工業転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、転職エージェントを通じてご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/maker-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">メーカー年収ランキング</Link>
            <Link href="/company/casio/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">カシオ計算機転職ガイド</Link>
            <Link href="/company/denso/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">デンソー転職ガイド</Link>
            <Link href="/company/murata/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">村田製作所転職ガイド</Link>
            <Link href="/company/nidec/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ニデック転職ガイド</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
