import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  alternates: { canonical: "/company/daifuku/" },
  title: "ダイフクへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "ダイフク（証券コード6383）への転職について、有価証券報告書などの一次データをもとに解説します。平均年間給与は約917万円です（2025年12月期・有価証券報告書／提出会社）。マテハンメーカーである同社の中途採用の状況、求められる人材、選考フロー、年収の考え方をまとめています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ダイフクへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description:
      "ダイフク（6383）の平均年収・中途採用・選考フローを有価証券報告書にもとづいて解説します。",
  },
};

const faqData = [
  {
    q: "ダイフクの平均年収はいくらですか？",
    a: "有価証券報告書によると、提出会社（単体）の平均年間給与は約917万円（2025年12月期）です。これは総合職・技術職・一般職など全社員の平均であり、職種・年齢・役職によって実際の水準は異なります。ダイフクは2024年12月期より決算期を3月末から12月末へ変更している点にもご留意ください。",
  },
  {
    q: "ダイフクは中途採用を行っていますか？",
    a: "はい、ダイフクはキャリア採用を行っています。2026年12月29日に当サイトが数えたところ、公式エントリーサイトには57件の求人が掲載されており、うち31件が工事・サービス（アフターサービス、フィールドエンジニア、施工管理など）です。正規雇用労働者の中途採用比率は2025年度で62%です（公式採用サイト）。最新の募集職種は公式採用サイトでご確認ください。",
  },
  {
    q: "ダイフクの転職難易度は高いですか？",
    a: "BtoB・産業機械分野の企業のため一般的な知名度は高くないものの、マテハン分野を専門とするメーカーであり、専門性の高いポジションでは相応の経験・スキルが求められます。一方で事業拡大に伴い技術系の採用ニーズは幅広く、業界未経験でも近接領域の経験があれば挑戦の余地があります。",
  },
  {
    q: "ダイフクの事業内容は何ですか？",
    a: "工場・倉庫・空港などの物流を自動化するマテリアルハンドリングシステム（搬送・保管・仕分け・ピッキング機器やソフトウェア）の開発・製造・販売・保守を手がけています。半導体・自動車・EC物流・空港向けなど幅広い分野に展開しています。",
  },
  {
    q: "ダイフクの選考ではどのような点が見られますか？",
    a: "職種にもよりますが、これまでの実務経験・専門スキルに加え、グローバルに展開する事業への適応力、顧客課題を解決する提案姿勢、チームでの協働経験などが評価される傾向にあります。応募職種の要件に沿って経験を整理しておくことが重要です。",
  },
  {
    q: "ダイフクの勤務地はどこですか？",
    a: "本社は大阪市にあり、滋賀県（滋賀事業所）に大規模な生産・開発拠点があります。国内外に事業拠点を持ち、公式FAQでは、配属後の転勤の可能性があり、頻度は業務によって異なると案内されています。勤務地は求人ごとにご確認ください。",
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

export default function DaifukuCareer() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Breadcrumb
        items={[
          { name: "企業別転職ガイド", href: "/company/" },
          { name: "ダイフク" },
        ]}
      />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        {/* Header */}
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ダイフクへの転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/daifuku.jpg" alt="ダイフクの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">ダイフク 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            ダイフク（証券コード6383）は、工場・倉庫・空港などの物流を自動化するマテリアルハンドリング（マテハン）システムのメーカーです。
            本記事では、有価証券報告書などの公開一次データをもとに、ダイフクの平均年収・中途採用の状況・選考フロー・求められる人材を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">ダイフク転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">ダイフクの基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">ダイフクの中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">ダイフクで求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">ダイフクの選考フロー（公式記載）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">ダイフクの年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">ダイフク転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">ダイフク転職 よくある質問</a></li>
          </ol>
        </nav>

        {/* 結論 */}
        <h2 id="s1">ダイフク転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>提出会社（単体）の平均年間給与は<strong className="text-navy">約917万円（2025年12月期・有価証券報告書）</strong>です。平均年齢は41.6歳、平均勤続年数は14.7年です。</li>
            <li>マテハン分野を専門とするメーカーです。BtoB企業のため一般的な知名度は高くないものの、専門性の高い技術・エンジニアリング職の採用ニーズが続いています。</li>
            <li>2025年12月期の業種別売上高は、エレクトロニクス38.0%、商業・小売業20.2%、自動車・自動車部品13.0%、空港11.6%の順です（有価証券報告書・連結、2026年12月28日確認）。近接領域の経験があれば中途採用で挑戦する余地があります。</li>
            <li>年収は全社平均であり、職種・年代・役職によって実際の水準は大きく異なる点にご留意ください。</li>
          </ul>
        </div>

        {/* 基本データ（有価証券報告書） */}
        <h2 id="s2">ダイフクの基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "株式会社ダイフク（DAIFUKU CO., LTD.）" },
                { label: "証券コード", value: "6383（東証プライム）" },
                { label: "本社", value: "大阪府大阪市西淀川区御幣島3-2-11" },
                { label: "事業内容", value: "マテリアルハンドリングシステム（搬送・保管・仕分け・ピッキング等）の開発・製造・販売・保守" },
                { label: "平均年間給与", value: "約917万円（2025年12月期・有価証券報告書／提出会社）" },
                { label: "平均年齢", value: "約41.6歳（同・提出会社）" },
                { label: "平均勤続年数", value: "約14.7年（同・提出会社）" },
                { label: "従業員数", value: "約3,858名（同・提出会社単体）／連結の人数は公式サイトをご確認ください" },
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
          ※数値は有価証券報告書（提出会社）に基づく全社平均です。職種・年代・役職により実際の年収は異なります。ダイフクは2024年12月期より決算期を3月末から12月末に変更しています。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        {/* 中途採用の状況 */}
        <h2 id="s3">ダイフクの中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">
            ダイフクは<a href="https://www.daifuku.com/jp/career/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">公式キャリア採用サイト</a>を常設し、キャリア採用を継続的に実施しています。応募はキャリア採用サイト内の「募集中のポジション・ご応募」（エントリーサイト）から、履歴書・職務経歴書を添えてエントリーする形式です。
          </p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>エントリーサイトの掲載求人は57件です（2026年12月29日・当サイト集計）。内訳は、工事・サービス31件、設計（ソフト）4件、設計（機械）3件、営業・EG・製造が各2件、設計（制御）・生産管理が各1件、経理・法務・ITなどのその他が11件です。</li>
            <li>正規雇用労働者の中途採用比率は、2023年度56%、2024年度56%、2025年度62%です（公式採用サイト・2026年6月1日公表）。勤務時間や休日などの条件は<a href="https://www.daifuku.com/jp/career/recruit/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">公式キャリア採用サイトの募集要項</a>に記載されており、年間休日は125日（2026年度）です。</li>
            <li>公式FAQによると、入社日は相談の上で調整され（内定受諾から概ね1〜3カ月後）、試用期間は3カ月です。独身寮・社宅は、入社時は原則として利用できず、入社後の転勤で自宅からの通勤が困難になった場合に基本的に利用できます。住宅費用の補助制度があり、試用期間の終了後に申請すると支給されます。</li>
            <li>キャリア採用サイトには中途入社者インタビューや「データでみるダイフクのキャリア採用」コンテンツも掲載されています。</li>
            <li>勤務地は求人ごとに記載されています。掲載求人には、滋賀・小牧・大阪・東京のほか、札幌・仙台・北陸・神戸などの拠点の求人があります。</li>
          </ul>
          <p className="text-xs text-text-muted mt-4">
            ※2026年12月29日に公式採用サイトで確認しました。募集状況は変動するため、最新情報は公式サイトでご確認ください。
          </p>
          <p className="text-sm text-text-secondary mt-4">20代・第二新卒でダイフクのような大手企業を目指す場合は、<FelmatTextLink slug="agent-navi" text="転職AGENT Navi(PR)" />などの若手特化型の転職エージェントで、求人の紹介と応募書類の添削を受ける方法があります。</p>
        </div>

        {/* 求められる人材 */}
        <h2 id="s4">ダイフクで求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            {
              title: "専門領域での実務経験",
              desc: "機械・電気・制御・ソフトウェアなど、応募職種に直結する設計・開発・エンジニアリングの経験が評価されます。マテハン未経験でも、産業機械・FA・物流システムなど近接領域の経験は強みになります。",
            },
            {
              title: "顧客課題を解決する提案力",
              desc: "顧客の生産・物流現場の課題をヒアリングし、最適なシステムを提案・構築する仕事が多いため、課題解決志向とコミュニケーション力が重視されます。",
            },
            {
              title: "グローバル対応力",
              desc: "2025年12月期の売上高の72.5%が海外向けで（有価証券報告書・仕向地別・連結）、海外拠点や海外顧客と関わる機会があります。語学力や異文化環境での協働経験は歓迎される傾向にあります。",
            },
            {
              title: "長期的にものづくりに向き合う姿勢",
              desc: "大規模な設備・システムを扱うため、プロジェクトが長期にわたることも多く、腰を据えて技術と向き合える人材が求められます。",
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

        <h2 id="s5">ダイフクの選考フロー（公式記載）</h2>
        <p className="text-sm text-text-muted mb-4">
          ※公式採用ページに記載された流れです（2026年12月29日確認）。選考プロセスは求人により変更される場合があります（公式注記）。
        </p>
        <div className="space-y-5 mb-8">
          {[
            { step: 1, title: "エントリー", desc: "キャリア採用サイトからエントリーし、履歴書・職務経歴書を提出します。" },
            { step: 2, title: "書類選考", desc: "提出書類をもとに、応募職種で求められる経験・スキルとの適合性が確認されます。" },
            { step: 3, title: "適性検査・一次面接", desc: "適性検査の受検と一次面接が行われます。" },
            { step: 4, title: "最終面接・内定", desc: "最終面接を経て内定となります。書類選考から内定までの期間は概ね1〜2カ月です（公式記載）。" },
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
        <h2 id="s6">ダイフクの年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-3">
            有価証券報告書における提出会社の平均年間給与は約917万円（2025年12月期）です。ただしこれは<strong className="text-navy">総合職・技術職・一般職などを含む全社平均</strong>であり、次の点に注意が必要です。
          </p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>職種（技術・営業・管理部門等）や役職によって年収レンジは大きく異なります。</li>
            <li>年齢・勤続年数が上がるほど平均は上振れする傾向があります（平均年齢約41.6歳・平均勤続約14.7年）。</li>
            <li>中途入社時の提示額は、これまでの経験・スキル・応募ポジションによって決まります。</li>
            <li>賞与は業績に連動するため、決算状況により変動します。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-3">
            正確な想定年収は、転職エージェントを通じてポジションごとのレンジを確認することをおすすめします。
          </p>
        </div>

        {/* おすすめ転職エージェント */}
        <h2 id="s7">ダイフク転職で活用したい転職エージェント</h2>
        <p className="text-sm text-text-muted mb-4">
          公式採用ページの確認に加えて、複数の転職エージェントに登録すると、求人情報を広く集めて比較検討しやすくなります。
        </p>
        <div className="space-y-4 mb-8">
          {[
            { name: "リクルートエージェント", href: "/review/recruit-agent/", desc: "総合型のエージェントで、メーカー・産業機械系の求人も幅広く扱います。非公開求人の紹介を受けられる可能性があります。" },
            { name: "JACリクルートメント", href: "/review/jac/", desc: "ミドル・ハイクラスや技術系専門職に強みがあります。公式サイトでは「ハイクラス・エグゼクティブに特化した転職エージェント」と案内しています。" },
            { name: "doda", href: "/review/doda/", desc: "エージェントと求人サイトの両方を利用でき、メーカー・エンジニア求人が充実しています。ダイフク以外の同業も含めて比較できます。" },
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
        <h2 id="s8">ダイフク転職 よくある質問</h2>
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
            ダイフク転職を成功させるために
          </h2>
          <p className="text-white/70 text-sm mb-6">
            公式採用ページの確認とあわせて、転職エージェントを活用する方法があります。まずは情報収集から始めることをおすすめします。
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
            <Link href="/company/hoya/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              HOYA転職ガイド
            </Link>
            <Link href="/company/nidec/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              ニデック転職ガイド
            </Link>
            <Link href="/company/sony/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              ソニー転職ガイド
            </Link>
            <Link href="/knowledge/resume/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              職務経歴書の書き方
            </Link>
            <Link href="/review/recruit-agent/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              エージェントの口コミを見る
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
