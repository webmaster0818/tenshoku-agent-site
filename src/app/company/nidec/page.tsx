import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  alternates: { canonical: "/company/nidec/" },
  title: "ニデック（旧日本電産）への転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "ニデック（旧日本電産／証券コード6594）への転職について、有価証券報告書などの一次データにもとづいて解説します。平均年間給与は約822万円（2026年3月期・有価証券報告書／提出会社）です。モーターメーカーであるニデックの中途採用、求められる人材、選考フロー、年収の考え方をまとめました。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ニデック（旧日本電産）への転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description:
      "ニデック（6594）の平均年収・中途採用・選考フローを有価証券報告書ベースで解説します。",
  },
};

const faqData = [
  {
    q: "ニデック（旧日本電産）の平均年収はいくらですか？",
    a: "2026年3月期の有価証券報告書（2026年9月30日提出、EDINETで2026年10月28日確認）によると、提出会社（単体）の平均年間給与は8,225,093円（約822万円）です。対前事業年度増減率は8.2%と記載されています。約720万円（2024年3月期）→約760万円（2025年3月期）→約822万円（2026年3月期）と推移しています。これは提出会社（単体）の従業員1,786人の平均であり、グループ各社や職種・年齢・役職によって実際の水準は異なります。",
  },
  {
    q: "ニデックは中途採用を行っていますか？",
    a: "はい、ニデックはグループ全体で中途採用（キャリア採用）を積極的に行っています。モーター・車載・精密機器などの技術系を中心に、M&Aで拡大したグループ各社でも幅広い職種の募集があります。応募先の会社・職種は公式採用サイトでご確認ください。",
  },
  {
    q: "ニデックの転職難易度は高いですか？",
    a: "精密小型モーターをはじめとするモーター事業を世界で展開する企業で、専門性の高いポジションでは相応の経験・スキルが求められます。一方でグループが大きく事業領域も広いため、技術・研究・営業・管理部門など多様な職種で募集があり、経験を活かせる余地は大きい企業です。",
  },
  {
    q: "ニデックの事業内容は何ですか？",
    a: "HDD用などの精密小型モーターから、車載（EV駆動用モーター等）、家電・商業・産業用モーター、機器装置、電子・光学部品まで、「回るもの・動くもの」を軸に幅広く手がける総合モーターメーカーです。積極的なM&Aで事業を拡大してきたことでも知られます。",
  },
  {
    q: "ニデックの選考ではどのような点が見られますか？",
    a: "職種にもよりますが、応募領域での専門経験・スキルに加え、スピード感を持って成果を出す姿勢、グローバル環境への適応力、変化の激しい環境での実行力などが評価される傾向にあります。応募する会社・事業の特性を事前に理解しておくことをおすすめします。",
  },
  {
    q: "ニデックの勤務地はどこですか？",
    a: "本社は京都市南区にあります。国内外に多数の拠点・グループ会社があり、応募先の会社・職種によって勤務地や転勤の可能性が異なります。応募時にご確認ください。",
  },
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

export default function NidecCareer() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Breadcrumb
        items={[
          { name: "企業別転職ガイド", href: "/company/" },
          { name: "ニデック" },
        ]}
      />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        {/* Header */}
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ニデック（旧日本電産）への転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/nidec.jpg" alt="ニデックの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">ニデック 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            ニデック（証券コード6594、旧・日本電産）は、精密小型モーターをはじめ、車載・産業・家電向けなど幅広くモーター技術を展開するグローバルメーカーです。
            本記事では、有価証券報告書などの公開一次データをもとに、ニデックの平均年収・中途採用の状況・選考フロー・求められる人材を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">ニデック転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">ニデックの基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">ニデックの中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">ニデックで求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">ニデックの選考フロー（一般的な流れ）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">ニデックの年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">ニデック転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">ニデック転職 よくある質問</a></li>
          </ol>
        </nav>

        {/* 結論 */}
        <h2 id="s1">ニデック転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>提出会社（単体）の平均年間給与は<strong className="text-navy">約822万円（8,225,093円、2026年3月期・有価証券報告書、EDINETで2026年10月28日確認）</strong>です。2025年3月期は約760万円、2024年3月期は約720万円でした。</li>
            <li>精密小型モーターから車載・産業用まで、モーターを主力とするメーカーです。M&Aにより事業領域が広く、グループ全体で技術系を中心に多様な採用ニーズがあります。</li>
            <li>専門職では相応の経験・スキルが必要ですが、事業の幅が広く、経験を活かせる余地は大きいといえます。</li>
            <li>年収は提出会社の全社平均であり、グループ会社・職種・年代・役職によって実際の水準は大きく異なる点にご留意ください。</li>
          </ul>
        </div>

        {/* 基本データ（有価証券報告書） */}
        <h2 id="s2">ニデックの基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "ニデック株式会社（NIDEC CORPORATION）※旧・日本電産" },
                { label: "証券コード", value: "6594（東証プライム）" },
                { label: "本社", value: "京都府京都市南区久世殿城町338" },
                { label: "事業内容", value: "精密小型モーター、車載（EV駆動用モーター等）、家電・商業・産業用モーター、機器装置、電子・光学部品等の開発・製造・販売" },
                { label: "平均年間給与", value: "約822万円（8,225,093円、2026年3月期・有価証券報告書／提出会社）※2025年3月期は約760万円、2024年3月期は約720万円" },
                { label: "平均年齢", value: "43.7歳（2026年3月期・提出会社）" },
                { label: "平均勤続年数", value: "14.4年（同・提出会社）" },
                { label: "従業員数", value: "1,786人（同・提出会社単体、臨時雇用者61人は外数）／連結は100,329人（臨時雇用者21,550人は外数）" },
              ].map((row) => (
                <tr key={row.label} className="border-b border-border">
                  <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy w-1/3">
                    {row.label}
                  </th>
                  <td className="py-3 px-4 text-text-secondary">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">
          ※2026年3月期の数値は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100Z5CA.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">有価証券報告書</a>（2026年9月30日提出、EDINETで2026年10月28日確認）、2025年3月期以前の推移は当サイトの従来の掲載値で、いずれも提出会社単体の平均です（2026年3月期の原本記載の対前事業年度増減率8.2%と整合しています）。原本の注記により、従業員数は就業人員で、平均年間給与は基準外賃金及び賞与を含みます。提出会社（単体）の従業員数は連結の約1.8%で、グループ各社では年収・条件が異なります。職種・年代・役職により実際の年収は異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        {/* 中途採用の状況 */}
        <h2 id="s3">ニデックの中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">
            ニデックは<a href="https://www.nidec.com/jp/recruit/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">公式採用情報サイト</a>内にキャリア採用情報を常設しています。公式の<a href="https://www.nidec.com/jp/recruit/career-recruit/requirements/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">キャリア採用募集要項</a>によると、募集職種は「製品開発・設計」「生産技術」「研究」「品質保証・管理」「営業」「企画」「管理部門」など幅広い部署・職種にわたります（公式表記）。
          </p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>応募方法として、公式に次の3ルートが案内されています。（1）エントリー＝各職種の応募フォームから直接応募、（2）キャリア登録＝簡易登録後、合致するポジション募集時に案内（中長期で検討する人向け）、（3）カムバック制度・社員紹介＝元従業員の再入社／社員紹介経由の応募です。</li>
            <li>選考フローは書類選考→面接1〜2回程度（WEB適性検査含む）→内定提示→入社（原則月初）です。書類選考の期間は1〜2週間程度と公式に記載されています。</li>
            <li>勤務地は本社（京都市南区）、中央開発技術研究所（京都府向日市）、新川崎テクノロジーセンター（川崎市）、けいはんなテクノロジーセンター（京都府精華町）、東京オフィス（品川区）などです。全職種において全国・海外勤務の可能性があると公式に記載されています。</li>
            <li>元従業員向けのカムバック制度を公式に明記している点も特徴です。</li>
          </ul>
          <p className="text-xs text-text-muted mt-4">
            ※2026年7月31日に公式採用サイトで確認しました。募集状況は変動するため、最新の情報は公式サイトにてご確認ください。
          </p>
          <p className="text-sm text-text-secondary mt-4">20代・第二新卒でニデックのような大手企業を目指す場合は、<FelmatTextLink slug="agent-navi" text="転職AGENT Navi(PR)" />などの若手特化エージェントで、求人の紹介と応募書類の添削を受ける方法があります。</p>
        </div>

        {/* 求められる人材 */}
        <h2 id="s4">ニデックで求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            {
              title: "応募領域での専門経験",
              desc: "モーター・電気・機械・制御・材料など、応募職種に直結する設計・開発・生産技術の経験が評価されます。自動車部品・電機・精密など近接領域の経験も強みになります。",
            },
            {
              title: "スピードと実行力",
              desc: "スピード経営で知られる企業文化があり、素早く意思決定して成果につなげる実行力が重視される傾向にあります。",
            },
            {
              title: "グローバル対応力",
              desc: "海外売上比率が高く海外拠点も多いため、語学力や異文化環境での協働経験が歓迎されます。",
            },
            {
              title: "変化に適応する柔軟性",
              desc: "M&Aや事業ポートフォリオの変化が多い環境のため、変化を前向きに捉えて適応できる柔軟性・主体性が求められます。",
            },
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        {/* 選考フロー */}
        <FelmatCta slug="agent-navi" heading="20代・第二新卒の転職サポート(無料)" />

        <h2 id="s5">ニデックの選考フロー（一般的な流れ）</h2>
        <p className="text-sm text-text-muted mb-4">
          ※以下は中途採用における一般的な選考の流れの一例です。応募先の会社・職種・時期により異なります。
        </p>
        <div className="space-y-5 mb-8">
          {[
            { step: 1, title: "書類選考", desc: "履歴書・職務経歴書を提出します。応募職種で求められる専門経験・スキルとの適合性が確認されます。公式採用サイトまたは転職エージェント経由で応募します。" },
            { step: 2, title: "一次面接", desc: "現場の技術者・マネージャーとの面接が行われます。これまでの実務経験や専門スキル、応募動機が問われます。" },
            { step: 3, title: "二次面接・最終面接", desc: "部門長・役員クラスとの面接が行われます。カルチャーフィットや長期的なキャリアビジョン、グローバル・変化への適応が確認されます。" },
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

        {/* 年収の考え方 */}
        <h2 id="s6">ニデックの年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-3">
            有価証券報告書における提出会社（単体）の平均年間給与は約822万円（2026年3月期）です。ただしこれは<strong className="text-navy">提出会社の全社員平均</strong>であり、次の点に注意が必要です。
          </p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>提出会社（単体）の従業員はグループ全体（連結100,329人）の一部のため、提出会社の数値はグループ全体を代表するものではなく、応募先のグループ会社によって年収・条件が異なります。</li>
            <li>職種・役職によって年収レンジは大きく異なります。</li>
            <li>平均年齢は43.7歳、平均勤続年数は14.4年です（2026年3月期）。年齢・役職が上がるほど水準は高くなる傾向があります。</li>
            <li>中途入社時の提示額は、これまでの経験・スキル・応募ポジションによって決まります。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-3">
            正確な想定年収は、応募先の会社・ポジションごとに転職エージェントを通じてご確認いただくことをおすすめします。
          </p>
        </div>

        {/* おすすめ転職エージェント */}
        <h2 id="s7">ニデック転職で活用したい転職エージェント</h2>
        <p className="text-sm text-text-muted mb-4">
          メーカーの技術・グローバル求人は非公開で扱われることが多いため、複数のエージェントに登録して情報を広く集めるのが有効です。
        </p>
        <div className="space-y-4 mb-8">
          {[
            { name: "JACリクルートメント", href: "/review/jac/", desc: "外資系・グローバル企業や技術系専門職に強みがあります。ニデックのようなグローバルメーカーの専門ポジションとの相性が良いサービスです。" },
            { name: "リクルートエージェント", href: "/review/recruit-agent/", desc: "公開求人と非公開求人の両方を扱う総合型の転職エージェントです。メーカー・自動車・電機系の求人を幅広く扱い、非公開求人の紹介も期待できます。" },
            { name: "doda", href: "/review/doda/", desc: "エージェントと求人サイトの両方を利用でき、メーカー・エンジニア求人が充実しています。同業他社も含めて比較できます。" },
            { name: "ビズリーチ", href: "/review/bizreach/", desc: "ハイクラス向けのスカウト型サービスです。管理職や専門性の高いポジションの情報収集に向いています。" },
          ].map((agent) => (
            <div key={agent.name} className="card-hover p-5">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-navy">{agent.name}</h3>
                <Link href={agent.href} className="text-teal text-sm hover:underline">
                  詳細を見る →
                </Link>
              </div>
              <p className="text-sm text-text-secondary">{agent.desc}</p>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <h2 id="s8">ニデック転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">
            ニデック転職を成功させるために
          </h2>
          <p className="text-white/70 text-sm mb-6">
            グループの規模が大きく、求人も多様です。転職エージェントを活用し、ご自身に合う会社・ポジションを見極めることをおすすめします。
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">
              転職エージェントおすすめランキングを見る
            </Link>
          </div>
        </div>

        {/* 関連ページ */}
        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/maker-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">メーカー年収ランキング</Link>
            <Link href="/company/daifuku/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              ダイフク転職ガイド
            </Link>
            <Link href="/company/hoya/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              HOYA転職ガイド
            </Link>
            <Link href="/company/toyota/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              トヨタ転職ガイド
            </Link>
            <Link href="/knowledge/resume/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              職務経歴書の書き方
            </Link>
            <Link href="/review/jac/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              エージェントの口コミを見る
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
