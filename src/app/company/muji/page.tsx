import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  alternates: { canonical: "/company/muji/" },
  title: "良品計画（無印良品）への転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "良品計画（無印良品／証券コード7453）への転職を有価証券報告書などの一次データで解説します。平均年間給与は約734万円（2026年8月期・有価証券報告書／提出会社）。中途採用の状況、求められる人材、選考フロー、年収の考え方をまとめました。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "良品計画（無印良品）への転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description:
      "良品計画（7453）の平均年収・中途採用・選考フローを有価証券報告書ベースで解説します。",
  },
};

const faqData = [
  {
    q: "良品計画（無印良品）の平均年収はいくらですか？",
    a: "有価証券報告書によると、提出会社（単体）の平均年間給与は約734万円（2026年8月期）です（有価証券報告書の原本、2026年12月19日確認）。前期の2025年8月期は約670万円、2024年8月期は約643万円で、2期続けて上昇しています。これは全社員の平均であり、職種・年齢・役職・店舗／本部の別によって実際の水準は異なります。",
  },
  {
    q: "良品計画は中途採用を行っていますか？",
    a: "はい、良品計画は中途採用（キャリア採用）を行っています。店舗運営・エリアマネジメントのほか、商品開発、MD、生産、EC・デジタル、経営企画、海外事業など本部系の職種でも募集があります。最新の募集職種は公式採用サイトでご確認ください。",
  },
  {
    q: "良品計画（無印良品）の転職難易度は高いですか？",
    a: "無印良品ブランドの人気が高く応募が集まりやすい一方で、事業拡大に伴い店舗・本部ともに採用ニーズがあります。職種によって求められる経験が異なり、商品開発や海外事業などの専門ポジションでは相応の経験が求められます。ブランド哲学への共感度も重視される傾向にあります。",
  },
  {
    q: "良品計画の事業内容は何ですか？",
    a: "「無印良品」「MUJI」ブランドで、衣料品・生活雑貨・食品などの企画・開発・製造・小売を国内外で展開しています。近年は地域・コミュニティとの連携やまちづくり、EC強化にも取り組んでいます。",
  },
  {
    q: "良品計画の選考ではどのような点が見られますか？",
    a: "職種にもよりますが、応募職種での実務経験に加え、無印良品の思想・価値観（感じ良いくらしと社会の実現など）への共感、生活者視点、チームでの協働姿勢などが評価される傾向にあります。なぜ良品計画なのかを自分の言葉で語れることが重要です。",
  },
  {
    q: "良品計画の勤務地はどこですか？",
    a: "本社は東京都文京区（後楽・住友不動産飯田橋ファーストビル）にあります。全国・海外の店舗網を持つため、職種によって勤務地や異動の可能性が異なります。応募時にご確認ください。",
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

export default function MujiCareer() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Breadcrumb
        items={[
          { name: "企業別転職ガイド", href: "/company/" },
          { name: "良品計画（無印良品）" },
        ]}
      />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        {/* Header */}
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            良品計画（無印良品）への転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/muji.jpg" alt="良品計画（無印良品）の公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">良品計画（無印良品） 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            良品計画（証券コード7453）は「無印良品」「MUJI」ブランドを国内外で展開する小売・製造小売（SPA）企業です。
            本記事では、有価証券報告書などの公開一次データをもとに、良品計画の平均年収・中途採用の状況・選考フロー・求められる人材を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">良品計画転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">良品計画の基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">良品計画の中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">良品計画で求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">良品計画の選考フロー（公式記載・店舗キャリア採用）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">良品計画の年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">良品計画転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">良品計画転職 よくある質問</a></li>
          </ol>
        </nav>

        {/* 結論 */}
        <h2 id="s1">良品計画転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>提出会社（単体）の平均年間給与は<strong className="text-navy">約734万円（2026年8月期・有価証券報告書）</strong>で、前期比+9.6%です。前期（2025年8月期）は約670万円、前々期（2024年8月期）は約643万円でした。</li>
            <li>無印良品ブランドの人気により応募は集まりやすいものの、店舗・本部ともに採用ニーズがあり、中途採用の門戸は広く開かれています。</li>
            <li>商品開発・EC・海外事業などの専門ポジションでは相応の経験が必要です。ブランド哲学への共感も重視されます。</li>
            <li>年収は全社平均であり、店舗／本部・職種・年代・役職によって実際の水準は異なる点にご留意ください。</li>
          </ul>
        </div>

        {/* 基本データ（有価証券報告書） */}
        <h2 id="s2">良品計画の基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "株式会社良品計画（RYOHIN KEIKAKU CO., LTD.）" },
                { label: "証券コード", value: "7453（東証プライム）" },
                { label: "本社", value: "東京都文京区後楽2-5-1 住友不動産飯田橋ファーストビル" },
                { label: "事業内容", value: "「無印良品」「MUJI」ブランドの衣料品・生活雑貨・食品などの企画・開発・製造・小売（国内外）" },
                { label: "平均年間給与", value: "約734万円（2026年8月期・有価証券報告書／提出会社）※前期・2025年8月期は約670万円" },
                { label: "平均年齢", value: "37.13歳（2026年8月期・提出会社）" },
                { label: "平均勤続年数", value: "8.03年（同・提出会社）" },
                { label: "従業員数", value: "4,164名（同・提出会社単体）／臨時従業員11,763名（年間平均・外数）" },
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
          ※数値は有価証券報告書（提出会社）に基づく全社平均です（出典：<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100ZIZT.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">良品計画 有価証券報告書 第48期（EDINET）</a>、2026年12月19日確認）。良品計画は8月決算です。店舗／本部・職種・年代・役職により実際の年収は異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        {/* 中途採用の状況 */}
        <h2 id="s3">良品計画の中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">
            良品計画は<a href="https://careers.muji.com/jp/career/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">公式採用サイトの「キャリア採用」セクション</a>を常設し、<a href="https://careers.muji.com/jp/career/store/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">店舗キャリア採用</a>と<a href="https://careers.muji.com/jp/career/office/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">本部キャリア採用</a>の2区分で通年掲載しています。募集職種の一覧は公式案内先の<a href="https://hrmos.co/pages/muji" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">HRMOSページ</a>に掲載されます（2026年7月31日確認時点）。
          </p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>店舗キャリア採用：接客・販売・売場づくり、地域コミュニティづくりを担当します。キャリアパスとして「店長 → ブロックマネージャー → エリアマネージャー（コミュニティマネージャー・地域事業部長）→ 本部スタッフ」が公式に明示されています。</li>
            <li>本部キャリア採用の領域（公式表記）：出店、商品開発、素材開発、資源循環、ロジスティクス、事業開発、IoT・テクノロジー 等です。HRMOS掲載の部門例は生活雑貨部、衣服雑貨部、食品部、売場開発部、店舗開発部、マーケティング部、ITサービス部、監査室、人事部、生産部、産地開発部、流通推進部、商品計画部 等です（2026年7月31日確認時点）。</li>
            <li>応募経路は2系統あります。HRMOSの「募集職種から応募」と、登録内容にマッチするポジションを企業側が提案する「キャリア登録」です。</li>
            <li>店舗職の勤務地は全国の無印良品店舗です。具体的な勤務地は各求人ページで確認する形式です（キャリア採用トップに一括の記載はありません）。本部キャリア採用では、「第二創業」の変革をリードする人材を募集していると記載されています。</li>
          </ul>
          <p className="text-xs text-text-muted mt-4">※2026年7月31日に公式採用サイトで確認しました。募集状況は変動するため、最新情報は公式サイトでご確認ください。</p>
          <p className="text-sm text-text-secondary mt-4">20代・第二新卒で良品計画（無印良品）のような大手企業を目指す場合は、<FelmatTextLink slug="agent-navi" text="転職AGENT Navi(PR)" />などの若手特化エージェントで、求人の紹介と応募書類の添削を受ける方法があります。</p>
        </div>

        {/* 求められる人材 */}
        <h2 id="s4">良品計画で求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            {
              title: "ブランド哲学への共感",
              desc: "「感じ良いくらし」を目指す無印良品の思想・価値観に共感し、それを自分の仕事にどう反映するかを語れることが重視されます。",
            },
            {
              title: "生活者・現場視点",
              desc: "商品もサービスも生活者の視点が起点になります。顧客・現場を起点に考え、改善を積み重ねられる姿勢が評価されます。",
            },
            {
              title: "応募職種での実務経験",
              desc: "商品開発・EC・海外事業・コーポレートなど、応募職種に直結する経験・スキルが求められます。小売・SPA・メーカーでの経験は強みになります。",
            },
            {
              title: "変化に対応する柔軟性",
              desc: "国内外での事業拡大や新しい取り組みが多く、変化を前向きに捉えて動ける柔軟性・主体性が求められます。",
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

        <h2 id="s5">良品計画の選考フロー（公式記載・店舗キャリア採用）</h2>
        <p className="text-sm text-text-muted mb-4">
          ※公式採用サイトの店舗キャリア採用ページに記載の選考フローです（2026年7月31日確認時点）。本部キャリア採用など他の職種の選考ステップは各求人ページでご確認ください。
        </p>
        <div className="space-y-5 mb-8">
          {[
            { step: 1, title: "エントリー", desc: "応募経路は2系統あります。HRMOSの「募集職種から応募」するか、「キャリア登録」でマッチするポジションの提案を受けます。" },
            { step: 2, title: "書類選考", desc: "公式記載では、書類選考の結果は10日以内に通知されます。" },
            { step: 3, title: "面接（最大3回・全てオンライン）", desc: "公式記載では、面接は最大3回で全てオンラインで実施されます。" },
            { step: 4, title: "内定・入社", desc: "内定後、入社時期は個別調整のうえ入社となります。" },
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
        <h2 id="s6">良品計画の年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-3">
            有価証券報告書における提出会社の平均年間給与は約734万円（2026年8月期）です。ただしこれは<strong className="text-navy">店舗・本部を含む全社員の平均</strong>であり、次の点に注意が必要です。
          </p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>店舗系と本部系、職種・役職によって年収レンジは異なります。</li>
            <li>平均年齢は37.13歳（2026年8月期）です。年齢・役職により水準は異なります。</li>
            <li>前期（2025年8月期・約670万円）から+9.6%上昇しています。</li>
            <li>中途入社時の提示額は、これまでの経験・スキル・応募ポジションによって決まります。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-3">
            正確な想定年収は、転職エージェントを通じてポジションごとのレンジをご確認ください。
          </p>
        </div>

        {/* おすすめ転職エージェント */}
        <h2 id="s7">良品計画転職で活用したい転職エージェント</h2>
        <p className="text-sm text-text-muted mb-4">
          小売・SPA・消費財の求人は非公開で扱われることも多いため、複数のエージェントに登録して情報を広く集めるのが有効です。
        </p>
        <div className="space-y-4 mb-8">
          {[
            { name: "リクルートエージェント", href: "/review/recruit-agent/", desc: "求人数業界最大級で、小売・消費財・本部系の求人も幅広く扱います。非公開求人の紹介も期待できます。" },
            { name: "doda", href: "/review/doda/", desc: "エージェントと求人サイトの両方を利用でき、小売・EC・商品開発など幅広い求人を比較できます。" },
            { name: "マイナビ転職エージェント", href: "/review/mynavi/", desc: "20代〜30代の転職に強みがあります。小売・サービス業の求人も多く、初めての業界転職でも相談しやすい体制です。" },
            { name: "ビズリーチ", href: "/review/bizreach/", desc: "ハイクラス向けのスカウト型サービスです。本部の専門職・管理職ポジションの情報収集に向いています。" },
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
        <h2 id="s8">良品計画転職 よくある質問</h2>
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
            良品計画転職を成功させるために
          </h2>
          <p className="text-white/70 text-sm mb-6">
            人気企業だからこそ、転職エージェントを活用して非公開求人の情報や選考のポイントを事前に把握しておくことをおすすめします。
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
            <Link href="/company/capcom/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              カプコン転職ガイド
            </Link>
            <Link href="/company/hoya/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              HOYA転職ガイド
            </Link>
            <Link href="/company/mercari/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              メルカリ転職ガイド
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
