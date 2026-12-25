import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AgentHero from "@/components/AgentHero";
import AgentClients from "@/components/AgentClients";

export const metadata: Metadata = {
  title: "ランスタッドの障がい者転職支援とは？世界最大級人材サービスの専門サポートを解説【2026年】",
  description: "ランスタッドは、世界39の国と地域に拠点を置く人材サービス企業です。障がい者(チャレンジド)向けの転職支援では、専門コンサルタントによる求人紹介・就業サポートを提供しています。特徴・向いている人を公式情報にもとづいて解説します。利用は無料です。",
  alternates: { canonical: "/review/randstad-challenged/" },
};

const faqData = [
  {
    "q": "ランスタッドの障がい者転職支援は無料ですか？",
    "a": "求職者の利用は無料です。採用企業側が報酬を負担する人材紹介の標準モデルです。"
  },
  {
    "q": "どんな障がいが対象ですか？",
    "a": "公式サイトでは、身体障がい・精神障がい・知的障がいの方それぞれに向けた案内を掲載しています。精神障害者保健福祉手帳をお持ちの方への専門的な就労支援サービスは、宮城・茨城・栃木・群馬・埼玉・千葉・東京・神奈川・愛知・京都・大阪・兵庫・広島・福岡にお住まいの方が対象です。知的障がいの方は、就労支援担当者から電話するよう案内しています（2026年12月25日確認）。"
  },
  {
    "q": "在宅勤務の求人もありますか？",
    "a": "公式の求人検索には「フルリモート（完全在宅）」の区分があります（2026年12月25日確認）。求人内容は時期により変動するため、希望する配慮の条件は登録後の面談でご確認ください。"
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

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <Breadcrumb
        items={[
          { name: "エージェント一覧", href: "/review/" },
          { name: "ランスタッド(障がい者転職)の特徴" },
        ]}
      />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ランスタッドの障がい者転職支援とは？世界最大級人材サービスの専門サポートを解説【2026年】
          </h1>
          <p className="text-text-secondary leading-relaxed">ランスタッドは1960年にオランダで設立された人材サービス企業です。公式サイトでは「世界39の国と地域に拠点を置く、世界最大級の人材サービス企業」と説明しています（2026年12月25日確認）。日本では人材派遣・人材紹介を幅広く展開しており、障がいのある方向けの転職支援サービスも提供しています。同社の障がい者転職支援について、公式サイトで確認できる情報をもとに整理します。</p>
        </div>

        <AgentHero slug="randstad-challenged" />


        <div className="bg-teal/5 rounded-2xl p-5 sm:p-6 mb-10 border border-teal/15">
          <p className="font-bold text-teal mb-2 text-lg">この記事の要点</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li className="flex items-start gap-2"><span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span><span><strong>世界39の国と地域に拠点を置く人材サービス企業（公式表記）の障がい者向け転職支援です</strong>。面談から職場への定着フォローまで、専任コンサルタントが担当します。</span></li>
            <li className="flex items-start gap-2"><span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span><span><strong>大手企業求人・社名公開求人などの特集</strong>があり、フルリモート（完全在宅）の区分からも求人を探せます。</span></li>
            <li className="flex items-start gap-2"><span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span><span><strong>エントリーは無料です</strong>。公式サイトでは、入力は3分で完了すると案内しています。</span></li>
          </ul>
        </div>

        <h2>ランスタッド(障がい者転職)の基本データ【2026年12月25日確認】</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">サービス名</th><td className="px-3 py-2 border-b">ランスタッド チャレンジド(障がい者向け転職支援)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">運営会社</th><td className="px-3 py-2 border-b">ランスタッド株式会社（1960年にオランダで設立されたランスタッドの日本法人）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">特化領域</th><td className="px-3 py-2 border-b">障がいのある方の転職・就職支援</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">事業</th><td className="px-3 py-2 border-b">人材派遣・人材紹介・アウトソーシング等を全国展開</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">料金</th><td className="px-3 py-2 border-b">求職者は無料</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">公式サイト</th><td className="px-3 py-2 border-b">randstad.co.jp</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">出典：ランスタッド公式サイト(randstad.co.jp/about/、randstad.co.jp/challenged/)、2026年12月25日確認。当サイトでは口コミ・数値の創作は行っていません。障がい者採用専門ページの最新内容は公式サイトでご確認ください。</p>

        <h2>ランスタッド(障がい者転職)の特徴(公式の公表情報より)</h2>
        <div className="space-y-4 mb-8">
          <div className="card-hover p-5"><h3 className="font-bold text-navy mb-1 text-sm">大手企業・社名公開の求人特集</h3><p className="text-sm text-text-secondary leading-relaxed">障がい者向けの求人ページには、大手企業求人・年収アップ・社名公開求人の特集があります。勤務地・職種・フリーワードでも検索できます。</p></div>
          <div className="card-hover p-5"><h3 className="font-bold text-navy mb-1 text-sm">障がい者雇用専門の支援体制</h3><p className="text-sm text-text-secondary leading-relaxed">専任コンサルタントが、障がいの内容や希望条件のヒアリング、求人の紹介、応募書類の添削、面談トレーニング、職場への定着フォローまでを担当します。</p></div>
          <div className="card-hover p-5"><h3 className="font-bold text-navy mb-1 text-sm">雇用形態の選択肢</h3><p className="text-sm text-text-secondary leading-relaxed">人材紹介(正社員)と派遣の両方を展開する会社のため、働き方の選択肢を比較しながら相談できます。</p></div>
        </div>

        <h2>ランスタッド(障がい者転職)が向いている人・向いていない人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">向いている人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>障がい者雇用枠で正社員転職を目指す人</li>
              <li>大手・グローバル企業の障がい者求人を探したい人</li>
              <li>配慮事項を丁寧にすり合わせてほしい人</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">他サービスの方が合う人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>一般雇用枠での転職を考えている人 →総合型エージェントの利用をおすすめします</li>
              <li>地域密着の小規模求人を探す人 →地域の支援機関との併用をおすすめします</li>
            </ul>
          </div>
        </div>

        <h2>ランスタッド(障がい者転職) よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <h2>まとめ</h2>
        <p>ランスタッドの障がい者転職支援は、専任コンサルタントが面談から職場への定着フォローまで担当するのが特徴です。利用は無料です。障がい者雇用の転職では、専門エージェントを2社程度併用し、求人の質と配慮のすり合わせ力を比較することをおすすめします。</p>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <Link href="/review/recruit-agent/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              リクルートエージェントの詳細
            </Link>
            <Link href="/review/doda/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              dodaの詳細
            </Link>
            <Link href="/knowledge/how-to-choose/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              エージェントの選び方
            </Link>
            <Link href="/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              ランキングTOPへ
            </Link>
          </div>
        </div>
        <AgentClients slug="randstad-challenged" agentName="ランスタッド" />

      </article>
    </>
  );
}
