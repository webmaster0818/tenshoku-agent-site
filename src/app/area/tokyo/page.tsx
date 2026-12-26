import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  alternates: { canonical: "/area/tokyo/" },
  title: "東京でおすすめの転職エージェント5選｜都内の求人事情と活用法",
  description:
    "東京で転職を考えている方におすすめの転職エージェントを紹介します。東京の求人市場の特徴、エリア別の求人傾向、エージェント活用のコツを解説します。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "東京でおすすめの転職エージェント5選｜都内の求人事情と活用法",
    description: "東京での転職に強いエージェントを厳選して紹介します。",
  },
};

const faqData = [
  { q: "東京で転職エージェントを利用するメリットは？", a: "厚生労働省「一般職業紹介状況（令和8年11月分）」（2026年12月25日公表）では、受理地別の有効求人倍率（季節調整値）は東京都が1.69倍で、都道府県別で最も高い値でした（2026年12月26日確認）。求職者1人あたりの求人が多い地域のため、エージェントを通じて複数の求人を比較しやすい点が利点です。" },
  { q: "東京にはどのくらいの求人がありますか？", a: "大手エージェントでは、東京都の求人が全体の3〜4割を占めることが一般的です。業界・職種を問わず、求人数が多くあります。" },
  { q: "地方から東京への転職は可能ですか？", a: "はい、可能です。多くのエージェントがオンライン面談に対応しており、地方在住でも東京の求人に応募できます。面接もオンライン対応の企業が増えています。" },
  { q: "東京で年収アップは期待できますか？", a: "東京は生活コストが高い分、年収水準も全国平均より高い傾向にあります。ただし、職種や業界によって差があるため、エージェントに相場を確認することをおすすめします。" },
  { q: "東京のどのエリアに求人が多いですか？", a: "丸の内・大手町（金融・コンサル）、渋谷・六本木（IT・スタートアップ）、新宿（多業種）、品川・田町（メーカー・商社）など、エリアによって集まる業界が異なります。" },
  { q: "東京での転職活動で注意すべきことは？", a: "求人が多い分、自分の軸を明確にしないと迷いやすくなります。通勤時間や勤務地も含めて条件を整理し、転職エージェントに伝えることをおすすめします。" },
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

export default function TokyoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Breadcrumb
        items={[
          { name: "エリア別", href: "/" },
          { name: "東京" },
        ]}
      />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            東京でおすすめの転職エージェント5選
          </h1>
          <p className="text-text-secondary leading-relaxed">
            <a href="https://www.mhlw.go.jp/stf/newpage_78177.html" target="_blank" rel="noopener noreferrer">厚生労働省「一般職業紹介状況（令和8年11月分）」（2026年12月25日公表）</a>では、受理地別の有効求人倍率（季節調整値）は東京都が1.69倍で、都道府県別で最も高い値でした（2026年12月26日確認）。
            東京での転職を成功させるためのエージェント選びと活用法を解説します。
          </p>
        </div>

        <h2>東京の転職に強いエージェントランキング</h2>
        <div className="space-y-4 mb-10">
          {[
            { rank: 1, name: "リクルートエージェント", href: "/review/recruit-agent/", desc: "公式サイトで、東京都内の求人を職種や年収などの条件で検索できます。丸の内・大手町に拠点があり、金融、コンサル、メーカーなど幅広い業界の求人を保有しています。" },
            { rank: 2, name: "doda", href: "/review/doda/", desc: "東京都内の求人も豊富で、IT・Web業界を中心に充実しています。丸の内に拠点があり、対面面談も可能です。" },
            { rank: 3, name: "マイナビ転職エージェント", href: "/review/mynavi/", desc: "東京に本社を構え、都内の中小企業から大手企業まで幅広い求人を取り扱っています。特に20代・30代向けの求人が充実しています。" },
            { rank: 4, name: "ビズリーチ", href: "/review/bizreach/", desc: "東京のハイクラス求人が特に充実しています。外資系企業やスタートアップのエグゼクティブポジションも多く掲載されています。" },
            { rank: 5, name: "JACリクルートメント", href: "/review/jac/", desc: "東京に本社があり、都内の外資系企業や日系グローバル企業の求人を豊富に保有しています。管理職・専門職の転職に強みがあります。" },
          ].map((agent) => (
            <div key={agent.rank} className="card-hover p-5">
              <div className="flex items-center gap-3 mb-2">
                <span className={`rank-badge rank-badge--${agent.rank}`}>{agent.rank}</span>
                <h3 className="font-bold text-navy text-lg">{agent.name}</h3>
              </div>
              <p className="text-sm text-text-secondary mb-3">{agent.desc}</p>
              <Link href={agent.href} className="text-teal text-sm font-medium hover:underline">
                詳細を見る →
              </Link>
            </div>
          ))}
        </div>

        <h2>東京の求人市場の特徴</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">求人が多い業界</h3>
            <ul className="space-y-1 text-sm text-text-secondary">
              <li>IT・Web・通信</li>
              <li>金融・保険</li>
              <li>コンサルティング</li>
              <li>広告・メディア</li>
              <li>商社・流通</li>
              <li>外資系企業全般</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">エリア別の傾向</h3>
            <ul className="space-y-1 text-sm text-text-secondary">
              <li>丸の内・大手町: 金融・コンサル・大手企業</li>
              <li>渋谷・六本木: IT・スタートアップ</li>
              <li>新宿: 多業種・営業拠点</li>
              <li>品川・田町: メーカー・商社</li>
              <li>秋葉原・上野: IT・通信</li>
              <li>汐留・新橋: 広告・メディア</li>
            </ul>
          </div>
        </div>

        <h2>東京で企業に直接応募する選択肢</h2>
        <p className="mb-8 text-sm text-text-secondary">
          エージェント経由だけでなく、採用情報を公開している企業への直接応募も併用できます。
          例えば恵比寿の<FelmatTextLink slug="ebisu-fudousan" text="恵比寿不動産" />
          は、都心8区特化の完全反響営業（飛び込みなし）と履歴書不要のカジュアル面談を公式採用ページで公開しています
          （<Link href="/company/ebisu-fudousan/" className="text-teal underline">当サイトの解説記事</Link>）。
          そのほか<Link href="/company/" className="text-teal underline">企業別転職ガイド</Link>では、有価証券報告書ベースで東京本社の大手企業を解説しています。
          <span className="text-xs text-text-muted">（※テキストリンクはプロモーション（PR）を含みます）</span>
        </p>

        <h2>東京の転職エージェント よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">
            東京でのキャリア形成について
          </h2>
          <p className="text-white/70 text-sm mb-6">
            東京の求人から、ご自身に合うポジションを探す際の参考にしてください。
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/review/recruit-agent/" className="btn-accent px-8 py-3">
              リクルートエージェントの詳細
            </Link>
            <Link href="/review/doda/" className="btn-primary px-8 py-3 bg-navy-light">
              dodaの詳細
            </Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">他のエリアも見る</h3>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/area/osaka/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              大阪の転職エージェント
            </Link>
            <Link href="/area/nagoya/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              名古屋の転職エージェント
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
