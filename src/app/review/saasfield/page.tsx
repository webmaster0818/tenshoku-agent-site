import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta from "@/components/FelmatCta";

export const metadata: Metadata = {
  title: "SaaSfieldの特徴と公式データ｜SaaS業界特化の転職エージェントを解説【2026年】",
  description: "SaaSfield(サースフィールド)は株式会社AMIキャリアが運営するSaaS業界特化の転職支援サービスです。未経験からのSaaS営業職(IS/FS/CS)転職を、ポジション別の適性を踏まえて支援しています。有料職業紹介事業許可番号は13-ユ-317207です。公式情報にもとづいて解説します。",
  alternates: { canonical: "/review/saasfield/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "SaaSfieldの特徴と公式データ｜SaaS業界特化の転職エージェントを解説【2026年】",
    description: "SaaSfield(サースフィールド)は株式会社AMIキャリアが運営するSaaS業界特化の転職支援サービスです。未経験からのSaaS営業職(IS/FS/CS)転職を、ポジション別の適性を踏まえて支援しています。有料職業紹介事業許可番号は13-ユ-317207です。公式情報にもとづいて解説します。",
  },
};

const faqData = [
  {
    "q": "SaaSfieldの利用に費用はかかりますか？",
    "a": "求職者の利用は無料です。公式サイトに「完全無料でご利用いただけます」と記載されています(2026年12月22日確認)。"
  },
  {
    "q": "IS・FS・CSとは何ですか？",
    "a": "SaaS営業の代表的な3職種で、IS(インサイドセールス)は見込み顧客の育成、FS(フィールドセールス)は商談・受注、CS(カスタマーサクセス)は導入後の活用支援を担います。SaaSfieldはこの職種ごとの適性の違いを踏まえた転職支援を掲げています。"
  },
  {
    "q": "営業未経験でもSaaS業界に転職できますか？",
    "a": "公式サイトは「SaaS業界へ未経験から転職」と掲げ、SaaS業界の営業職は未経験からの挑戦も多いと説明しています(2026年12月22日確認)。ただしポジションにより求められる素養が異なるため、まずは面談で適性と戦略を確認することをおすすめします。"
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
          { name: "SaaSfieldの特徴・公式データ" },
        ]}
      />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            SaaSfieldの特徴と公式データ｜SaaS業界特化の転職エージェントを解説【2026年】
          </h1>
          <p className="text-text-secondary leading-relaxed">SaaSfield(サースフィールド)は、株式会社AMIキャリアが運営するSaaS業界特化の転職支援サービスです。SaaS営業職(インサイドセールス/フィールドセールス/カスタマーサクセス)への未経験転職で起きがちな「準備不足での大量エントリー→お見送り」を課題として掲げ、ポジション・プロダクトごとの適性を踏まえた支援を打ち出しています。公式サイトで確認できる情報をもとに整理します。</p>
        </div>

        <div className="bg-teal/5 rounded-2xl p-5 sm:p-6 mb-10 border border-teal/15">
          <p className="font-bold text-teal mb-2 text-lg">この記事の要点</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li className="flex items-start gap-2"><span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span><span><strong>SaaS業界特化の転職支援サービス</strong>です。特に営業職(IS・FS・CS)への転職を主対象としています。</span></li>
            <li className="flex items-start gap-2"><span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span><span><strong>未経験からのSaaS転職の「準備」を重視しています</strong>。ポジション・プロダクトごとに求められるスキルの違いを踏まえた支援を掲げています。</span></li>
            <li className="flex items-start gap-2"><span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span><span><strong>有料職業紹介事業許可番号(13-ユ-317207)を確認しています</strong>。利用は無料です。</span></li>
          </ul>
        </div>

        <h2>SaaSfieldの基本データ【2026年12月22日確認】</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">サービス名</th><td className="px-3 py-2 border-b">SaaSfield(サースフィールド・SaaS業界特化の転職支援)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">運営会社</th><td className="px-3 py-2 border-b">株式会社AMIキャリア(2024年10月設立・資本金1,000万円・代表者 土田貴之)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">所在地</th><td className="px-3 py-2 border-b">東京都中央区銀座1-22-11-2F</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">特化領域</th><td className="px-3 py-2 border-b">SaaS業界の転職(IS/FS/CSなどの営業職種を中心に)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">有料職業紹介事業許可番号</th><td className="px-3 py-2 border-b">13-ユ-317207</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">支援方針</th><td className="px-3 py-2 border-b">可能性を見つけて引き出し、最適なSaaS企業を紹介(公式サイト記載)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">料金</th><td className="px-3 py-2 border-b">求職者は無料(公式サイトの表記は「完全無料」)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">求人件数</th><td className="px-3 py-2 border-b">公式サイトに記載なし</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">公式サイト</th><td className="px-3 py-2 border-b">amic.capoo.jp/lp/saasfield</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">出典：SaaSfield公式サイト(amic.capoo.jp/lp/saasfield)、2026年12月22日確認。当サイトでは口コミ・数値の創作は行っていません。なお、2026年11月16日に当サイトで調査した範囲では、口コミサイト「みん評」(サイト内検索)(「SaaSfield」「サースフィールド」で検索)と「コエテコキャリア」(サービス一覧全20ページ)のいずれにもSaaSfieldのページを確認できませんでした。サービス名と公式ドメイン名でのWeb検索でも、第三者の口コミサイトに評判のページを確認できませんでした。利用者による第三者の評判を確認できなかったため、当ページでは公式サイトの公表データをもとに特徴を整理しています。</p>

        <FelmatCta slug="saasfield" heading="SaaSfieldの無料相談はこちら" note="SaaS業界への転職相談は無料です（公式サイトの表記）。" />

        <h2>SaaSfieldの特徴(公式公表ベース)</h2>
        <div className="space-y-4 mb-8">
          <div className="card-hover p-5"><h3 className="font-bold text-navy mb-1 text-sm">SaaS営業のポジション別適性を前提にした支援</h3><p className="text-sm text-text-secondary leading-relaxed">IS・FS・CSはポジションごと、プロダクトごとに求められるスキルや適性が異なるという前提を明示し、準備を整えてから挑戦する支援設計です。</p></div>
          <div className="card-hover p-5"><h3 className="font-bold text-navy mb-1 text-sm">未経験からの挑戦を想定した支援</h3><p className="text-sm text-text-secondary leading-relaxed">「SaaSが流行ってそう」という浅い理解での大量エントリーがお見送りにつながる実態を指摘し、準備をしてから挑戦することの必要性を説明しています。</p></div>
          <div className="card-hover p-5"><h3 className="font-bold text-navy mb-1 text-sm">じっくり型の転職支援</h3><p className="text-sm text-text-secondary leading-relaxed">「じっくりと、根気よく、芽が出るまで、あなたのペースで」という支援方針を明記しています。「大量の求人票」を送りつけることはしないとも説明しています。</p></div>
          <div className="card-hover p-5"><h3 className="font-bold text-navy mb-1 text-sm">担当者の経歴と担当業界</h3><p className="text-sm text-text-secondary leading-relaxed">コンサル歴10年以上のメンバーが担当すると説明しています。紹介されているキャリアアドバイザーは4名で、担当・得意業界は人材、IT・コンサル、製造・不動産、Web広告、通信キャリアなどです。SaaS企業の支援実績や紹介先の企業名は記載されていないため、面談で確認することをおすすめします。</p></div>
        </div>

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
        <p>SaaSfieldは、SaaS営業職への転職を「準備」から支援する業界特化サービスです。ポジション別適性を踏まえたじっくり型の伴走が特徴で、利用は無料です。SaaS転職では営業特化のhape Agentや総合型と併用し、選択肢を広げることをおすすめします。</p>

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
