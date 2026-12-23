import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta from "@/components/FelmatCta";

export const metadata: Metadata = {
  title: "SaaSfieldの口コミ・評判は？SaaS業界特化の転職エージェントを解説【2026年12月】",
  description: "SaaSfield（サーズフィールド）の口コミ・評判を整理しています。公式サイトに載る利用者の声5件の内訳、第三者の口コミの有無、公式に記載がなく面談で確認したい点、運営会社と許可番号、向いている人を公式情報にもとづいて解説します。",
  alternates: { canonical: "/review/saasfield/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "SaaSfieldの口コミ・評判は？SaaS業界特化の転職エージェントを解説【2026年12月】",
    description: "SaaSfield（サーズフィールド）の口コミ・評判を整理しています。公式サイトに載る利用者の声5件の内訳、第三者の口コミの有無、公式に記載がなく面談で確認したい点、運営会社と許可番号、向いている人を公式情報にもとづいて解説します。",
  },
};

const faqData = [
  {
    "q": "SaaSfieldの口コミ・評判はどうですか？",
    "a": "公式サイトに利用者の声が5件あり、4件が担当者の親身さ・親切な対応、2件が書類や面接の対策、2件が対応の速さに触れています(2026年12月23日確認)。運営会社が載せている声のため、参考としてご覧ください。第三者の口コミサイトの評判ページは、当サイトで調べた範囲では確認できませんでした。"
  },
  {
    "q": "SaaSfieldの運営会社はどこですか？",
    "a": "株式会社AMIキャリアです。2024年10月設立で、所在地は東京都中央区銀座、有料職業紹介事業の許可番号は13-ユ-317207です(2026年12月23日確認)。"
  },
  {
    "q": "SaaSfieldの利用に費用はかかりますか？",
    "a": "求職者の利用は無料です。公式サイトに「完全無料でご利用いただけます」と記載されています(2026年12月23日確認)。"
  },
  {
    "q": "IS・FS・CSとは何ですか？",
    "a": "SaaS営業の代表的な3職種で、IS(インサイドセールス)は見込み顧客の育成、FS(フィールドセールス)は商談・受注、CS(カスタマーサクセス)は導入後の活用支援を担います。SaaSfieldはこの職種ごとの適性の違いを踏まえた転職支援を掲げています。"
  },
  {
    "q": "営業未経験でもSaaS業界に転職できますか？",
    "a": "公式サイトは「SaaS業界へ未経験から転職」と掲げ、SaaS業界の営業職は未経験からの挑戦も多いと説明しています(2026年12月23日確認)。ただしポジションにより求められる素養が異なるため、まずは面談で適性と戦略を確認することをおすすめします。"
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
          { name: "SaaSfieldの口コミ・評判" },
        ]}
      />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            SaaSfieldの口コミ・評判は？SaaS業界特化の転職エージェントを解説【2026年12月】
          </h1>
          <p className="text-text-secondary leading-relaxed">SaaSfield（公式の表記は「SaaS field」、読みはサーズ フィールド）の口コミは、公式サイトに載っている利用者の声が5件あり、うち4件が担当者の親身さや親切な対応に触れています。一方、第三者の口コミサイトには、当サイトで調べた範囲で評判のページを確認できませんでした。このページでは、5件の内訳と、公式サイトに記載がなく面談で確認したい点を整理しています。</p>
        </div>

        <div className="bg-teal/5 rounded-2xl p-5 sm:p-6 mb-10 border border-teal/15">
          <p className="font-bold text-teal mb-2 text-lg">この記事の要点</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li className="flex items-start gap-2"><span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span><span><strong>公式サイトの利用者の声は5件です</strong>。4件が担当者の親身さ・親切な対応、2件が書類や面接の対策、2件が対応の速さに触れています。</span></li>
            <li className="flex items-start gap-2"><span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span><span><strong>SaaS業界の営業職（IS・FS・CS）への転職支援</strong>を掲げるサービスです。未経験からの転職も想定しています。</span></li>
            <li className="flex items-start gap-2"><span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span><span><strong>有料職業紹介事業許可番号(13-ユ-317207)を確認しています</strong>。利用は無料です。求人件数・紹介先の企業・勤務地は公式サイトに記載がありません。</span></li>
          </ul>
        </div>

        <h2>SaaSfieldの口コミ・評判</h2>
        <p>口コミは、公式サイトに載っている利用者の声と、第三者のサイトに分けて確認しました。</p>
        <h3>公式サイトの利用者の声5件の内訳</h3>
        <p>公式サイトの「ご利用いただいた求職者様からのお声」には、20代3名（26歳2名・28歳1名、いずれも女性）、30歳の男性1名、40歳の男性1名の声が載っています。当サイトで内容を分類した結果は次のとおりです（1件が複数の項目に触れている場合は、それぞれに数えています）。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">触れている内容</th><th className="bg-gray-50 text-left px-3 py-2 border-b whitespace-nowrap">件数</th><th className="bg-gray-50 text-left px-3 py-2 border-b">声の要約</th></tr>
            </thead>
            <tbody>
              <tr><td className="px-3 py-2 border-b">担当者の親身さ・親切な対応</td><td className="px-3 py-2 border-b whitespace-nowrap">4件</td><td className="px-3 py-2 border-b">紹介先以外のことも相談でき、客観的な意見をもらえたという声があります</td></tr>
              <tr><td className="px-3 py-2 border-b">書類の添削・面接対策</td><td className="px-3 py-2 border-b whitespace-nowrap">2件</td><td className="px-3 py-2 border-b">レジュメの助言や、履歴書の添削と面接の練習を受けたという声です</td></tr>
              <tr><td className="px-3 py-2 border-b">対応の速さ</td><td className="px-3 py-2 border-b whitespace-nowrap">2件</td><td className="px-3 py-2 border-b">書類選考から内定の承諾までを2週間以内に終えたという声があります</td></tr>
              <tr><td className="px-3 py-2 border-b">不要な求人を送らないこと</td><td className="px-3 py-2 border-b whitespace-nowrap">1件</td><td className="px-3 py-2 border-b">必要な情報だけを共有してもらえたという声です</td></tr>
            </tbody>
          </table>
        </div>
        <p>5件はいずれも好意的な内容で、不満の声は載っていません。運営会社が選んで載せているものであり、投稿の時期や、転職先がSaaS企業だったかどうかは書かれていません。サービス全体の評価ではなく、参考としてご覧ください。</p>
        <h3>第三者の口コミサイトでの評判</h3>
        <p>口コミサイトの「みん評」と「コエテコキャリア」には、SaaSfieldのページを確認できませんでした（2026年11月16日調査）。2026年12月23日に「SaaSfield 口コミ」などで検索した際も、1ページ目に見つかったのは個人のブログや紹介記事で、口コミサイトの評判ページはありませんでした。紹介記事に書かれた口コミは、投稿した人を確認できないため、当ページでは引用していません。</p>
        <p className="text-xs text-text-muted mb-8">出典：SaaSfield公式サイト（amic.capoo.jp/lp/saasfield）、2026年12月23日確認。分類と件数は当サイトによるものです。</p>

        <h2>SaaSfieldの基本データ【2026年12月23日確認】</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">サービス名</th><td className="px-3 py-2 border-b">SaaSfield（公式の表記は「SaaS field」・サーズ フィールド）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">運営会社</th><td className="px-3 py-2 border-b">株式会社AMIキャリア(2024年10月設立・資本金1,000万円・代表者 土田貴之)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">所在地</th><td className="px-3 py-2 border-b">東京都中央区銀座1-22-11-2F</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">特化領域</th><td className="px-3 py-2 border-b">SaaS業界の転職(IS/FS/CSなどの営業職種を中心に)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">有料職業紹介事業許可番号</th><td className="px-3 py-2 border-b">13-ユ-317207</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">支援方針</th><td className="px-3 py-2 border-b">可能性を見つけて引き出し、最適なSaaS企業を紹介(公式サイト記載)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">料金</th><td className="px-3 py-2 border-b">求職者は無料(公式サイトの表記は「完全無料」)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">求人件数</th><td className="px-3 py-2 border-b">公式サイトに記載なし（紹介先の企業名・勤務地も記載なし）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">公式サイト</th><td className="px-3 py-2 border-b">amic.capoo.jp/lp/saasfield</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">出典：SaaSfield公式サイト（amic.capoo.jp/lp/saasfield）、2026年12月23日確認。</p>

        <FelmatCta slug="saasfield" heading="SaaSfieldの無料相談はこちら" note="SaaS業界への転職相談は無料です（公式サイトの表記）。" />

        <h2>SaaSfieldの特徴(公式公表ベース)</h2>
        <div className="space-y-4 mb-8">
          <div className="card-hover p-5"><h3 className="font-bold text-navy mb-1 text-sm">SaaS営業のポジション別適性を前提にした支援</h3><p className="text-sm text-text-secondary leading-relaxed">IS・FS・CSはポジションごと、プロダクトごとに求められるスキルや適性が異なるという前提を明示し、準備を整えてから挑戦する支援設計です。</p></div>
          <div className="card-hover p-5"><h3 className="font-bold text-navy mb-1 text-sm">未経験からの挑戦を想定した支援</h3><p className="text-sm text-text-secondary leading-relaxed">「SaaSが流行ってそう」という浅い理解での大量エントリーがお見送りにつながる実態を指摘し、準備をしてから挑戦することの必要性を説明しています。</p></div>
          <div className="card-hover p-5"><h3 className="font-bold text-navy mb-1 text-sm">じっくり型の転職支援</h3><p className="text-sm text-text-secondary leading-relaxed">「じっくりと、根気よく、芽が出るまで、あなたのペースで」という支援方針を明記しています。「大量の求人票」を送りつけることはしないとも説明しています。</p></div>
          <div className="card-hover p-5"><h3 className="font-bold text-navy mb-1 text-sm">担当者の経歴と担当業界</h3><p className="text-sm text-text-secondary leading-relaxed">コンサル歴10年以上のメンバーが担当すると説明しています。紹介されているキャリアアドバイザーは4名で、担当・得意業界は人材、IT・コンサル、製造・不動産、Web広告、通信キャリアなどです。SaaS企業の支援実績や紹介先の企業名は記載されていないため、面談で確認することをおすすめします。</p></div>
        </div>

        <h2>面談で確認したい点</h2>
        <p>公式サイトだけでは分からない点があります。登録後の面談で、次の3点を確認することをおすすめします。</p>
        <ul className="list-disc pl-5 space-y-2 mb-8">
          <li><strong>SaaS企業の求人の数と勤務地</strong>：求人件数、紹介先の企業名、勤務地は公式サイトに記載がありません。希望する地域の求人があるかを先に確認してください。</li>
          <li><strong>担当者のSaaS業界での支援実績</strong>：紹介されている4名は全員が人材業界を担当業界に挙げており、SaaSを挙げている担当者はいません。運営会社のサイトも「あらゆる人材業界への転職」を掲げています。</li>
          <li><strong>面談の方法と時間帯</strong>：公式サイトには、オンライン面談の可否や受付時間の説明が見当たりません。</li>
        </ul>
        <p className="text-xs text-text-muted mb-8">出典：SaaSfield公式サイト、株式会社AMIキャリア公式サイト（ami.bz）、いずれも2026年12月23日確認。</p>

        <h2>SaaSfieldが向いている人・向いていない人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">向いている人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>未経験からSaaS業界の営業職(IS/FS/CS)に挑戦したい人</li>
              <li>SaaS業界の構造・職種の違いから理解したい人</li>
              <li>自分のペースでじっくり転職活動を進めたい人</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">他サービスの方が合う人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>SaaSエンジニア志望の人 →IT特化型の転職エージェントをおすすめします</li>
              <li>今すぐ大量の求人を比較したい人 →総合型との併用をおすすめします</li>
            </ul>
          </div>
        </div>

        <h2>SaaSfield よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <h2>まとめ</h2>
        <p>SaaSfieldは、SaaS業界の営業職への転職を支援するサービスで、利用は無料です。公式サイトの利用者の声5件は好意的な内容ですが、第三者の口コミはまだ確認できません。求人の数や勤務地は公式サイトに記載がないため、面談で確認してから応募先を決めることをおすすめします。SaaS転職では営業特化のhape Agentや総合型と併用し、選択肢を広げることをおすすめします。</p>

        <FelmatCta slug="saasfield" heading="SaaSfieldの公式サイトで相談する" />

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <Link href="/review/hape-agent/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              hape Agent(営業特化)の詳細
            </Link>
            <Link href="/type/inexperienced/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              未経験向けエージェントまとめ
            </Link>
            <Link href="/knowledge/how-to-choose/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              エージェントの選び方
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
