import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { AGENTS } from "@/data/agents";
import AgentHero from "@/components/AgentHero";

export const metadata: Metadata = {
  alternates: { canonical: "/review/mynavi/" },
  title: "マイナビ転職エージェントの評判・口コミは？20代・第二新卒に強い理由とデメリット",
  description:
    "マイナビ転職エージェントの評判・口コミを調査しました。20代・第二新卒に強い手厚いサポートが特徴です。何歳まで利用できるかなどの年齢層、口コミの実態、メリット・デメリット、向いている人、FAQをまとめています。登録は無料です。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "マイナビ転職エージェントの評判・口コミは？20代・第二新卒に強い理由とデメリット",
    description: "20代・第二新卒に強いマイナビ転職エージェントの評判・口コミ・年齢層・メリット・デメリットを解説します。",
  },
};

const faqData = [
  { q: "マイナビ転職エージェントの評判と口コミの傾向を教えてください。", a: "「親身で丁寧」「書類添削・面接対策が手厚い」という良い評判が、特に20代・第二新卒の利用者から多く見られます。一方で「ハイクラス・高年収の求人は少なめ」「担当者の質・相性にばらつきがある」という声もあります。評価は担当アドバイザーとの相性に左右されやすく、合わない場合は担当変更を申し出ることができます。" },
  { q: "マイナビ転職エージェントは何歳まで使える？年齢層は？", a: "年齢制限の明記はなく、30代以降も利用できます。ただし利用者ボリュームは20代〜30代前半が中心で、第二新卒・初めての転職への強さが特徴です。35歳以降やハイクラス（年収800万円超）の求人は相対的に少なくなる傾向があるため、その場合はリクルートエージェントやdoda、ハイクラス特化のビズリーチ・JACとの併用をおすすめします。" },
  { q: "マイナビ転職エージェントの登録に費用はかかりますか？", a: "いいえ、求職者は無料で利用できます（公式明記）。登録から内定まで、費用は一切かかりません。サービスは採用企業からの報酬で運営されています。" },
  { q: "第二新卒でも利用できますか？", a: "はい、マイナビ転職エージェントは第二新卒の転職支援に特に力を入れています。社会人経験が浅くても、丁寧にキャリア相談に乗ってもらえます。20代向けの求人が豊富で、初めての転職者向けのサポート体制があります。" },
  { q: "マイナビ転職エージェントとマイナビ転職の違いは何ですか？", a: "マイナビ転職は自分で求人を検索して応募する転職サイトです。マイナビ転職エージェントは専任のキャリアアドバイザーがつき、求人紹介から書類添削・面接対策・年収交渉まで一貫してサポートする転職エージェントサービスです。両者は別サービスで、併用も可能です。" },
  { q: "マイナビ転職エージェントは20代に向いていますか？", a: "はい、20代・第二新卒の転職支援に最も力を入れているエージェントの一つです。ポテンシャル採用の求人が豊富で、丁寧なカウンセリングと手厚い書類・面接サポートが受けられるため、初めての転職で不安が大きい20代に向いています。" },
  { q: "30代以降でも利用できますか？", a: "はい、30代の方も利用可能です。ただし、マイナビ転職エージェントは20代〜30代前半の求人に特に強みがあります。30代後半以降のハイクラス転職には、ビズリーチやJACリクルートメントとの併用をおすすめします。" },
  { q: "面談はオンラインでも受けられますか？", a: "はい、電話面談・オンライン面談に対応しています。平日夜や土曜日の面談にも対応しているため、在職中でも利用しやすい環境が整っています。" },
  { q: "マイナビ転職エージェントの非公開求人とは何ですか？", a: "マイナビ転職エージェントが独自に保有している、一般には公開されていない求人です。企業が非公開で募集する理由は、競合に知られたくないケースや、重要ポジションの採用などがあります。登録することで紹介を受けられます。" },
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

export default function MynaviReview() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <Breadcrumb
        items={[
          { name: "エージェント一覧", href: "/review/" },
          { name: "マイナビ転職エージェント" },
        ]}
      />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        {/* Header */}
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <div className="flex items-center gap-3 mb-3">
            <span className="rank-badge rank-badge--3">3</span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight">
              マイナビ転職エージェントの評判・特徴
            </h1>
          </div>
          <p className="text-text-secondary leading-relaxed">
            マイナビ転職エージェントは、株式会社マイナビが運営する転職エージェントです。
            20代・第二新卒の転職支援に特に強く、手厚いサポート体制が最大の特徴です。
            非公開求人は、面談で経験や希望条件を伺った後、応募可能な場合に案内すると公式サイトに記載されています（2026年12月22日確認）。
          </p>
        </div>

        <AgentHero slug="mynavi" />


        {/* 結論ボックス（結論先出し） */}
        <div className="bg-teal/5 rounded-2xl p-5 sm:p-6 mb-10 border border-teal/15">
          <p className="font-bold text-teal mb-2 text-lg">この記事の要点</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>20代・第二新卒の転職に最も強いエージェントの一つ</strong>です。丁寧なカウンセリングと手厚い書類添削・面接対策が好評で、初めての転職でも安心して進められます。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>気になる評判は「ハイクラス求人が少なめ」「求人総数は大手に劣る」という点</strong>です。35歳以降や高年収を目指す場合は、求人網羅性の高い大手との併用で補えます。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>登録・利用は無料</strong>です。年齢制限の明記はなく、20代〜30代前半が中心ですが30代以降も利用できます。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span>総合型の<Link href="/review/recruit-agent/" className="text-teal underline">リクルートエージェント</Link>や一体型の<Link href="/review/doda/" className="text-teal underline">doda</Link>と<strong>併用</strong>すると、求人の取りこぼしを減らせます。</span>
            </li>
          </ul>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          {[
            { label: "非公開求人", value: "あり" },
            { label: "得意年代", value: "20代〜30代" },
            { label: "対応エリア", value: "全国" },
            { label: "サポート", value: "手厚い" },
          ].map((s) => (
            <div key={s.label} className="glass-card p-4 text-center">
              <p className="text-xl font-extrabold text-teal">{s.value}</p>
              <p className="text-xs text-text-muted mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* 基本データ */}
        <h2>マイナビ転職エージェントの基本データ【2026年11月時点】</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">運営会社</th><td className="px-3 py-2 border-b">株式会社マイナビ（1973年設立）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">料金</th><td className="px-3 py-2 border-b">求職者は無料（公式FAQに、求人企業から支払われる紹介手数料で運営している旨を記載）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">対応年代</th><td className="px-3 py-2 border-b">公式サイトに「はじめての転職」「20代の転職」「30代の転職」「第二新卒の転職」の案内があります</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">IT・エンジニア</th><td className="px-3 py-2 border-b">専門部門「マイナビ転職ITエージェント」あり。SE職の求人総数32,883件（2026年10月17日時点の公式表示）、IT・Webエンジニアの3か月以内の入社決定率84.6%（公式。2023年10月1日〜2024年9月30日の実績）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">面談・エリア</th><td className="px-3 py-2 border-b">面談は来社・Web・電話に対応（公式）。関西・東海・九州エリアの専門サイトがあります</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">出典：マイナビ転職エージェント公式（mynavi-agent.jp）、マイナビ会社概要（mynavi.jp/company/overview/。設立1973年8月15日）、2026年11月20日確認。SE職の求人総数は2026年10月17日時点の表示です。求人数は時期により変動します。</p>

        {/* 年齢層（検索意図対応） */}
        <h2>マイナビ転職エージェントの年齢層は？何歳まで使える？</h2>
        <p>
          マイナビ転職エージェントの利用者ボリュームは<strong>20代〜30代前半が中心</strong>です。第二新卒・初めての転職・ポテンシャル採用への強さが最大の特徴で、書類添削や面接対策の手厚さが評価されています。
          一方で<strong>35歳以降やハイクラス（年収800万円超）の求人は相対的に少なくなる傾向</strong>があり、その場合はリクルートエージェントやdoda、ハイクラス特化（ビズリーチ・JAC）との併用をおすすめします。年齢制限の明記はありません。
        </p>

        {/* 口コミ傾向（出典付き） */}
        <h2>マイナビ転職エージェントの評判・口コミの傾向</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div className="glass-card p-5">
            <p className="font-bold text-teal mb-2">良い評判の傾向</p>
            <ul className="text-sm space-y-1 list-disc pl-4 text-text-muted">
              <li>親身で丁寧なカウンセリング</li>
              <li>手厚い書類添削・面接対策</li>
              <li>20代・第二新卒向けの豊富な求人と少ないミスマッチ</li>
            </ul>
          </div>
          <div className="glass-card p-5">
            <p className="font-bold text-teal-dark mb-2">気になる評判の傾向</p>
            <ul className="text-sm space-y-1 list-disc pl-4 text-text-muted">
              <li>ハイクラス・高年収の求人は相対的に少なめ</li>
              <li>リクルート・dodaより少ない求人総数</li>
              <li>担当者の質・相性のばらつき／連絡の多さ</li>
            </ul>
          </div>
        </div>
        <p className="text-xs text-text-muted mb-8">出典：上の傾向は、2026年6月21日に当サイトがみん評・各比較メディアの口コミを要約したものです。2026年11月17日に再確認したところ、みん評は次の節に掲載した件数・評価のとおりでした。比較メディアの記載は、媒体名を特定できないため再確認できていません。評価は個人の体験に基づくもので、当サイトでは口コミの創作は行っていません。</p>

        <h2>第三者の口コミサイトでのマイナビ転職エージェントの件数と評価</h2>
        <div className="glass-card p-6 mb-4">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>みん評の「マイナビエージェント」のページには口コミが99件あり、同ページに表示されている評価は5点満点中2.84です。当サイトで評点別に数えると、5点が4件、4点が4件、3点が4件、2点が11件、1点が65件、評点なしが11件でした。投稿は2018年から2026年までにわたります。</li>
            <li>みん評では、希望と合わない求人を勧められた、応募や内定承諾を急かされた、面談後に連絡が途絶えたという趣旨の投稿が多く見られます。担当者によって対応が異なるという内容も複数あります。4点以上の投稿では、親身な対応で納得のいく転職ができたという評価があります。同ページにはマイナビジョブ20'sの利用に関する投稿も一部含まれています。</li>
            <li>コエテコキャリアの「マイナビ転職 AGENT」のページでは、口コミは8件、総合評価は5点満点中4.0です(★5が1件、★4が4件、★3が3件)。スタッフの対応の丁寧さや求人の幅を評価する内容が多く、スキルに合わない求人の紹介や書類提出の催促電話の多さを挙げる投稿もあります。</li>
            <li>2つのサイトで評価の水準は大きく異なります。みん評は、同サイトの性質上厳しい声が多くなり、低評価が多いことが必ずしも問題を示すものではないと注記しています。コエテコキャリアは、無料登録・面談後の口コミ投稿にAmazonギフトカードを進呈するキャンペーンを案内しています。いずれも個人の体験にもとづく投稿です。</li>
          </ul>
        </div>
        <p className="text-xs text-text-muted mb-8">出典：<a href="https://minhyo.jp/mynavi-agent" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">みん評「マイナビエージェントの口コミ・評判」</a>(株式会社マイスタースタジオ運営)、<a href="https://coeteco.jp/career/job_change/mynavi-agent" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">コエテコキャリア「マイナビ転職 AGENTの評判・口コミ」</a>(GMOメディア株式会社運営)、いずれも2026年11月11日に取得し、2026年11月17日に再確認しました（口コミ件数・表示評価は11月11日と同じでした）。みん評のページにマイナビが提供する転職エージェントとして、コエテコキャリアのページに運営会社が株式会社マイナビ、URLがmynavi-agent.jpと記載されていることを確認しています。件数・評価は取得日時点の値です。評点別の件数は、当サイトがみん評の全件を数えたものです。口コミ本文は転載せず、当サイトで傾向を要約しています。</p>

        {/* マイナビ転職エージェントの強み */}
        <h2>マイナビ転職エージェントが20代に選ばれる理由</h2>
        <p>
          マイナビ転職エージェントが20代・第二新卒の転職者に高い支持を受けている理由は、
          キャリアアドバイザーの丁寧なサポート体制にあります。
          転職活動が初めての方に向けて、一人ひとりに寄り添った対応を行っています。
        </p>
        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          {[
            { title: "丁寧なカウンセリング", desc: "あなたの強み・適性を丁寧に分析し、最適なキャリアプランを一緒に考えてくれます。" },
            { title: "充実した書類添削", desc: "履歴書・職務経歴書の添削を何度でもサポートし、書類選考の通過率向上を図ります。" },
            { title: "手厚い面接対策", desc: "企業ごとの面接傾向を踏まえた対策を行います。模擬面接も実施し、本番に備えます。" },
          ].map((f) => (
            <div key={f.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{f.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* 利用の流れ */}
        <h2>マイナビ転職エージェント 利用の流れ</h2>
        <div className="space-y-5 mb-8">
          {[
            { step: 1, title: "無料登録", desc: "公式サイトから約3分で登録が完了します。入力するのは基本情報と簡単な職務経歴です。" },
            { step: 2, title: "キャリアアドバイザーとの面談", desc: "専任のアドバイザーが、あなたの経歴・希望・キャリアプランを丁寧にヒアリングします。電話・オンラインにも対応しています。" },
            { step: 3, title: "求人紹介・書類準備", desc: "ヒアリング内容をもとに、マッチする求人を紹介します。非公開求人も含めた幅広い候補の中から選べます。書類添削にも対応しています。" },
            { step: 4, title: "面接・内定・入社", desc: "面接日程の調整や面接対策を行います。内定後の年収交渉や入社日の調整もアドバイザーが代行します。" },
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

        {/* メリット・デメリット */}
        <h2>メリット・デメリット</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-teal/5 rounded-2xl p-5 border border-teal/10">
            <h3 className="font-bold text-teal mb-3">メリット</h3>
            <ul className="space-y-2">
              {[
                "20代・第二新卒向けの求人が豊富",
                "キャリアアドバイザーの対応が丁寧",
                "書類添削・面接対策のサポートが充実",
                "IT・メーカー・営業職に強み",
                "マイナビグループのネットワークを活かした独自求人",
                "初めての転職でも安心のサポート体制",
              ].map((m, i) => (
                <li key={i} className="text-sm text-text-secondary flex items-start gap-2">
                  <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>{m}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-warm-gray rounded-2xl p-5 border border-border">
            <h3 className="font-bold text-navy-light mb-3">デメリット</h3>
            <ul className="space-y-2">
              {[
                "30代後半以降の求人は大手に比べると少なめ",
                "リクルートエージェントやdodaより少ない求人総数",
                "ハイクラス・管理職向けの求人は少なめ",
                "地方の求人は都市部と比べると限定的",
              ].map((d, i) => (
                <li key={i} className="text-sm text-text-secondary flex items-start gap-2">
                  <span className="text-text-muted mt-0.5 flex-shrink-0">&#9651;</span>{d}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 向いている人・向いていない人 */}
        <h2>マイナビ転職エージェントが向いている人・向いていない人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">向いている人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>20代で初めての転職を考えている人</li>
              <li>第二新卒として転職活動をしたい人</li>
              <li>手厚いサポート・丁寧な伴走を受けたい人</li>
              <li>IT・メーカー・営業職への転職を考えている人</li>
              <li>書類作成や面接に不安がある人</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">他サービスの方が合う人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>求人数の網羅性を最優先する人 →<Link href="/review/recruit-agent/" className="text-teal underline">リクルートエージェント</Link></li>
              <li>サイト・スカウトも併用したい人 →<Link href="/review/doda/" className="text-teal underline">doda</Link></li>
              <li>年収800万円以上のハイクラス転職を狙う人 →<Link href="/review/bizreach/" className="text-teal underline">ビズリーチ</Link>等</li>
              <li>35歳以降で管理職・専門職を狙う人</li>
            </ul>
          </div>
        </div>
        <p className="text-sm text-text-secondary mb-8">
          転職エージェントは1社に絞る必要はなく、<strong>2〜3社の併用が一般的</strong>です。
          20代・第二新卒ならマイナビ転職エージェントを軸に、求人網羅性の高い大手を組み合わせると、求人の取りこぼしとミスマッチの両方を減らせます。
        </p>

        {/* FAQ */}
        <h2>マイナビ転職エージェント よくある質問</h2>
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
            マイナビ転職エージェントの利用について
          </h2>
          <p className="text-white/70 text-sm mb-6">
            20代・第二新卒に強い手厚いサポートで、転職活動を支援しています。登録は無料です。
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={AGENTS["mynavi"].official}
              className="btn-accent px-8 py-3"
              rel="noopener noreferrer nofollow"
              target="_blank"
            >
              無料で登録する（公式サイト）
            </a>
          </div>
        </div>

        {/* Internal Links */}
        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">他のエージェントも比較する</h3>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/review/recruit-agent/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              リクルートエージェントの詳細
            </Link>
            <Link href="/review/doda/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              doda（デューダ）の詳細
            </Link>
            <Link href="/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              ランキングTOPへ
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
