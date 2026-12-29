import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/company/it-consultant-salary/" },
  title: "ITコンサル・SIerの年収ランキング【2026年・有価証券報告書】大手10社を一次データで比較",
  description:
    "大手ITコンサル・SIerの平均年収を有価証券報告書の記載値（決算期明記）でランキングしています。野村総研1,332万円・ベイカレント1,331万円・オービック1,129万円・電通総研1,125万円ほか10社。持株会社単体と事業会社の違い、中途採用の入口、転職難易度まで一次データで解説します。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ITコンサル・SIerの年収ランキング【2026年・有価証券報告書】",
    description: "大手ITコンサル・SIer10社の平均年収を有価証券報告書の記載値でランキングしています。転職難易度も解説します。",
  },
};

// 年収は各社ページ掲載の有価証券報告書で検証した数値（決算期付き）。各社ページと必ず一致させること。
const ranking = [
  { rank: 1, slug: "nri", name: "野村総合研究所（NRI）", salary: "約1,332万円", term: "2026年3月期", note: "コンサルティングとシステム開発を一体で手がける会社です。単体7,982名と母集団が大きく、代表性の高い値です。", hd: false, field: "コンサル・SI" },
  { rank: 2, slug: "baycurrent", name: "ベイカレント", salary: "約1,331万円", term: "2026年2月期", note: "総合コンサルで、平均31.3歳でこの水準です。持株会社化により単体の母集団が変動している点にご留意ください。", hd: true, field: "総合コンサル" },
  { rank: 3, slug: "obic", name: "オービック", salary: "約1,129万円", term: "2026年3月期", note: "業務ソフト「OBIC7」の開発・導入を手がけるSIerです。2026年3月期の連結営業利益率は65.7%です（決算短信、2026年12月29日確認）。", hd: false, field: "SI・業務ソフト" },
  { rank: 4, slug: "dentsu-soken", name: "電通総研", salary: "約1,125万円", term: "2025年12月期", note: "旧・電通国際情報サービスです。コンサルとシステム開発を手がけています。", hd: false, field: "コンサル・SI" },
  { rank: 5, slug: "otsuka-shokai", name: "大塚商会", salary: "約1,027万円", term: "2025年12月期", note: "IT機器・システム販売とサポートの独立系大手です。937万→992万→1,027万円と3年連続で上昇し、1,000万円台に到達しました(12月決算)。", hd: false, field: "IT商社・SI" },
  { rank: 6, slug: "simplex", name: "シンプレクスHD", salary: "約938万円", term: "2026年3月期", note: "金融領域のフロントに強みがあります。数値は持株会社単体146名の値です。", hd: true, field: "金融IT" },
  { rank: 7, slug: "obc", name: "オービックビジネスコンサルタント", salary: "約831万円", term: "2026年3月期", note: "勘定奉行シリーズの業務ソフト大手です。平均34.7歳と若い構成で831万円の水準です。オービック(4684)とは別会社です。", hd: false, field: "業務ソフト" },
  { rank: 8, slug: "scsk", name: "SCSK", salary: "約796万円", term: "2026年3月期", note: "住友商事グループの大手SIerです。764万→787万→796万円と3年連続で上昇しており、平均勤続16.7年の長期就業型です。", hd: false, field: "SIer" },
  { rank: 9, slug: "future", name: "フューチャー", salary: "約794万円", term: "2025年12月期", note: "ITコンサルを掲げる独立系企業で、上流から実装まで一気通貫で手がけています。", hd: false, field: "ITコンサル・SI" },
  { rank: 10, slug: "shift", name: "SHIFT", salary: "約692万円", term: "2026年8月期", note: "ソフトウェアテストを起点に急成長した企業です。単体7,415名で、未経験者の育成枠があります。", hd: false, field: "品質保証・SI" },
];

const faqData = [
  {
    q: "ITコンサル・SIerで平均年収が一番高いのはどこですか？",
    a: "当サイトが有価証券報告書の原本（2026年12月19日確認）で確認した大手10社では、野村総研が約1,332万円（2026年3月期）とベイカレント約1,331万円（2026年2月期）がほぼ並んでトップです。ただしベイカレントは持株会社化で単体母集団が変動しており、少数精鋭の値である点に注意が必要です。",
  },
  {
    q: "持株会社（HD）の平均年収はなぜ参考程度なのですか？",
    a: "有価証券報告書の平均年間給与は「提出会社（単体）」の数値です。ベイカレントやシンプレクスHDのような持株会社体制では、単体＝持株会社本体（経営管理・管理部門等）中心の平均となり、実際にコンサルタントとして働く事業会社の給与実態とは母集団が異なる場合があります。中途で入る事業会社の提示額は、転職エージェントを通じてご確認ください。",
  },
  {
    q: "ITコンサルとSIerでは年収にどのくらい差がありますか？",
    a: "有価証券報告書ベースで見ると、総合・IT系コンサルを掲げる企業（野村総研約1,332万・ベイカレント約1,331万・電通総研約1,125万円）が上位に、SI・品質保証系（シンプレクスHD約938万・フューチャー約794万・SHIFT約692万円）は中位から下位に位置します。一方でオービック約1,129万円のように、営業利益率の高いSIer（2026年3月期の連結で65.7%）が、総合・IT系コンサルに近い金額となる例もあり、分野だけで一概に決まるわけではありません。",
  },
  {
    q: "未経験からITコンサル・SIerへ転職できますか？",
    a: "職種によります。上流のコンサルタント（戦略・業務・IT）は同業やSIer・事業会社での実務経験が重視される経験者採用が中心で、難易度は高めです。一方、SHIFTのように未経験の育成枠を設ける企業や、SIerのエンジニア職では第二新卒・異業種からの採用枠もあります。募集の有無・職種は時期により変動するため、各社の採用サイトとエージェントの併用が入口になります。詳しくは各社の転職ガイドをご覧ください。",
  },
  {
    q: "ITコンサル・SIerの中途採用はどこに応募すればいいですか？",
    a: "各社の採用ページからの直接応募と、転職エージェント経由の応募が主な入口です。コンサル・IT領域に強いエージェントやスカウト型サービスを併用すると、ポジションや年収レンジの実情を確認しやすくなります。ベイカレントやシンプレクスHDのような持株会社体制の企業は、採用が事業会社単位で行われる場合がある点にもご留意ください。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "ITコンサル・SIerの年収ランキング【有価証券報告書準拠】",
  dateModified: "2026-12-19",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/it-consultant-salary/" },
  inLanguage: "ja",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function ItConsultantSalaryRanking() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "ITコンサル・SIerの年収ランキング" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ITコンサル・SIerの年収ランキング【2026年・有価証券報告書】
          </h1>
          <p className="text-text-secondary leading-relaxed">
            大手ITコンサル・SIer10社の平均年収を、有価証券報告書の記載値（平均年間給与・決算期明記）だけでランキングしました。ネット上に多い「推定年収」ではなく、各社がEDINETに提出した一次データにもとづく数値です。コンサル・SI・品質保証まで、持株会社単体と事業会社の違い、中途採用の入口もあわせて解説します。
          </p>
        </div>

        <h2>有価証券報告書準拠 ITコンサル・SIer年収ランキング</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">順位</th>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">会社</th>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">分野</th>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">平均年間給与（有価証券報告書）</th>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">決算期</th>
              </tr>
            </thead>
            <tbody>
              {ranking.map((r) => (
                <tr key={r.slug} className="border-b border-border">
                  <td className="py-3 px-4 font-bold text-navy">{r.rank}位</td>
                  <td className="py-3 px-4">
                    <Link href={`/company/${r.slug}/`} className="text-teal font-bold hover:underline">{r.name}</Link>
                    {r.hd && <span className="ml-2 text-xs bg-warm-gray rounded-full px-2 py-0.5 text-text-muted">HD単体値</span>}
                  </td>
                  <td className="py-3 px-4 text-text-secondary">{r.field}</td>
                  <td className="py-3 px-4 font-bold text-navy">{r.salary}</td>
                  <td className="py-3 px-4 text-text-secondary">{r.term}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">
          ※各社の有価証券報告書「従業員の状況」記載の平均年間給与（提出会社・全社員平均）。10社とも直近期の有価証券報告書の原本（EDINET）で2026年12月19日に確認しました。「HD単体値」のベイカレント・シンプレクスHDは持株会社本体（管理部門中心）の平均で、事業会社の給与水準とは母集団が異なる場合があります。決算期が各社で異なるため、単純比較の際は時点差にご留意ください。
        </p>

        <h2>各社の特徴と転職ガイド</h2>
        <div className="space-y-4 mb-8">
          {ranking.map((r) => (
            <div key={r.slug} className="card-hover p-5">
              <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                <h3 className="font-bold text-navy">{r.rank}位 {r.name} <span className="text-teal">{r.salary}</span><span className="text-xs text-text-muted ml-1">（{r.term}）</span></h3>
                <Link href={`/company/${r.slug}/`} className="text-teal text-sm hover:underline">転職ガイドを見る →</Link>
              </div>
              <p className="text-sm text-text-secondary">{r.note}</p>
            </div>
          ))}
        </div>

        <h2>ランキングを見るときの3つの注意点</h2>
        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">「HD単体値」は本社の平均</h3>
            <p className="text-xs text-text-secondary leading-relaxed">持株会社の有価証券報告書の数値は、本社機能スタッフを中心とした平均です。事業会社の技術職の水準は、求人票や転職エージェントを通じてご確認ください。</p>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">平均は年齢・勤続で上振れ</h3>
            <p className="text-xs text-text-secondary leading-relaxed">勤続年数が長く平均年齢が高い企業ほど、全社員平均は高く出ます。中途入社時の提示額とは異なる点にご留意ください。</p>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">決算期・業績連動で変動</h3>
            <p className="text-xs text-text-secondary leading-relaxed">コンサル・SIは業績連動賞与の比率が高く、好業績の期は平均給与が上振れする例があります。決算期の併記をご確認ください。10社の決算期は同一ではありません。</p>
          </div>
        </div>

        <h2>ITコンサル・SIer転職で活用したい転職エージェント</h2>
        <p className="text-sm text-text-muted mb-4">
          公式採用ページの確認に加えて、複数の転職エージェントに登録すると、求人と情報を幅広く集めやすくなります。
        </p>
        <div className="space-y-4 mb-8">
          {[
            { name: "リクルートエージェント", href: "/review/recruit-agent/", desc: "公開求人と非公開求人の両方を扱う総合型の転職エージェントです。大手ITコンサル・SIerから中堅まで幅広い求人を扱っています。" },
            { name: "doda", href: "/review/doda/", desc: "エージェントサービスと求人サイトの両方を利用できます。ITコンサル・SIerの同業比較・年収レンジ把握がしやすい点が特長です。" },
            { name: "ビズリーチ", href: "/review/bizreach/", desc: "スカウト型のサービスです。管理職・高度専門職クラスの市場価値の把握に適しています。ハイクラスのITコンサル・SIer求人が多く集まります。" },
            { name: "レバテックキャリア", href: "/review/levtech/", desc: "ITエンジニアに特化したエージェントです。SIer・ITコンサルのエンジニア・DX系の技術職の求人を探す際に適しています。" },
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

        <h2>よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">ITコンサル・SIerへの転職を考えたら</h2>
          <p className="text-white/70 text-sm mb-6">各社の転職ガイドで一次データを確認したうえで、ポジションごとの詳細は転職エージェントを通じてご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/company/maker-salary/" className="btn-outline px-8 py-3">メーカーの年収ランキングも見る</Link>
            <Link href="/company/game-salary/" className="btn-outline px-8 py-3">ゲーム会社の年収ランキングも見る</Link>
            <Link href="/company/" className="btn-accent px-8 py-3">企業別転職ガイド一覧を見る</Link>
          </div>
        </div>
      </article>
    </>
  );
}
