import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/company/game-salary/" },
  title: "ゲーム会社の年収ランキング【2026年・有価証券報告書】転職難易度もあわせて解説",
  description:
    "大手ゲーム会社の平均年収を有価証券報告書の記載値（決算期明記）でランキングしています。主な数値はカプコン985万円・バンダイナムコHD984万円・任天堂982万円・コーエーテクモ903万円・セガサミー884万円・コナミ850万円です。持株会社単体と開発現場の数値の違い、中途採用の入口、転職難易度まで解説します。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ゲーム会社の年収ランキング【2026年・有価証券報告書】",
    description: "大手ゲーム会社の平均年収を有価証券報告書の記載値でランキングしています。転職難易度も解説します。",
  },
};

// 年収は各社ページ掲載の有価証券報告書で検証した数値（決算期付き）。各社ページと必ず一致させること。
const ranking = [
  { rank: 1, slug: "capcom", name: "カプコン", salary: "約985万円", term: "2026年3月期", note: "前期約919万円から+7.3%上昇しています（有価証券報告書）。モンハン・バイオ等の看板IPを持つ大阪本社のメーカーです。", hd: false },
  { rank: 2, slug: "bandai-namco", name: "バンダイナムコHD", salary: "約984万円", term: "2026年3月期", note: "純粋持株会社単体（約80名・本社機能のみ）の数値です。ゲーム・玩具はバンダイナムコエンターテインメント・バンダイ等の事業会社が担っています。", hd: true },
  { rank: 3, slug: "nintendo", name: "任天堂", salary: "約982万円", term: "2026年3月期", note: "平均勤続約14.6年と長期雇用型です。Switch 2の時代においても、ハード・ソフト一体開発の中核を担っています。", hd: false },
  { rank: 4, slug: "koei-tecmo", name: "コーエーテクモHD", salary: "約903万円", term: "2026年3月期", note: "持株会社単体（121名）の数値です。開発の中核はコーエーテクモゲームス等の事業会社です。", hd: true },
  { rank: 5, slug: "sega-sammy", name: "セガサミーHD", salary: "約884万円", term: "2026年3月期", note: "持株会社単体（408名）の数値です。ゲームはセガ、遊技機はサミーが担っています。", hd: true },
  { rank: 6, slug: "konami", name: "コナミグループ", salary: "約850万円", term: "2026年3月期", note: "持株会社単体（259名）の数値です。ゲームはKONAMIデジタルエンタテインメント等が担っています。", hd: true },
];

const faqData = [
  {
    q: "ゲーム会社で平均年収が一番高いのはどこですか？",
    a: "当サイトが有価証券報告書の原本（2026年12月19日確認）で確認した大手6社では、カプコンが約985万円（2026年3月期）で最も高く、バンダイナムコHDの約984万円・任天堂の約982万円（いずれも同期）がほぼ並びます。ただしバンダイナムコHD・コーエーテクモHD・セガサミーHD・コナミグループの数値は持株会社単体（本社機能スタッフ）の平均であり、開発現場の事業会社とは水準が異なる点に注意が必要です。",
  },
  {
    q: "持株会社（HD）の平均年収はなぜ参考程度なのですか？",
    a: "有価証券報告書の平均年間給与は「提出会社（単体）」の数値です。持株会社体制の企業では単体＝本社機能スタッフ（経営企画・管理部門等）のみの平均となり、ゲーム開発者の給与実態を直接示しません。例えばセガサミーHDの平均勤続4.9年（2026年3月期）は持株会社本体408名の値で、セガ・サミーなど事業会社の勤続年数を示すものではありません。",
  },
  {
    q: "ゲーム会社の年収は他業界と比べて高いですか？",
    a: "有価証券報告書ベースで比較すると、大手ゲーム6社（約850万〜985万円）は、当サイト掲載企業のうちメルカリ（約1,232万円・2026年6月期）やソニーグループ（約1,155万円・2026年3月期）には及ばないものの、良品計画（約734万円・2026年8月期）や東洋水産（約698万円・2026年3月期）を上回ります。これは大手6社の提出会社の平均であり、ゲーム業界全体の水準を示すものではありません。",
  },
  {
    q: "ゲーム業界への転職難易度は高いですか？",
    a: "開発職（プログラマー・プランナー・デザイナー）はポートフォリオや実務実績の提示が実質必須で、人気IPを持つ大手は相応の競争があります。一方、各社ともコンシューマ・モバイル・運営型と募集領域が広く、Web・アプリ開発など近接領域からの転職事例もあります。詳しくは各社の転職ガイドをご覧ください。",
  },
  {
    q: "ゲーム会社の中途採用はどこに応募すればいいですか？",
    a: "持株会社体制の企業（コーエーテクモ・セガサミー・コナミ）は、採用が事業会社単位（コーエーテクモゲームス、セガ、KONAMIデジタルエンタテインメント等）で行われます。持株会社ではなく各事業会社の採用ページ、または転職エージェント経由での応募が入口になります。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "ゲーム業界の年収ランキング【有価証券報告書準拠】",
  dateModified: "2026-12-19",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/game-salary/" },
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

export default function GameSalaryRanking() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "ゲーム会社の年収ランキング" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ゲーム会社の年収ランキング【2026年・有価証券報告書】
          </h1>
          <p className="text-text-secondary leading-relaxed">
            大手ゲーム会社の平均年収を、有価証券報告書の記載値（平均年間給与・決算期明記）だけでランキングしました。ネット上に多い「推定年収」ではなく、各社がEDINETに提出した一次データにもとづく数値です。持株会社単体と開発現場の違い、中途採用の入口もあわせて解説します。
          </p>
        </div>

        <h2>有価証券報告書準拠 ゲーム会社年収ランキング</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">順位</th>
                <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy">会社</th>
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
                  <td className="py-3 px-4 font-bold text-navy">{r.salary}</td>
                  <td className="py-3 px-4 text-text-secondary">{r.term}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">
          ※各社の有価証券報告書「従業員の状況」に記載された平均年間給与（提出会社・全社員平均）です。6社とも2026年3月期の有価証券報告書の原本（EDINET）で2026年12月19日に確認しました。「HD単体値」の4社は持株会社本体（本社機能スタッフ）の平均で、開発現場の事業会社（バンダイナムコエンターテインメント・コーエーテクモゲームス・セガ・KONAMIデジタルエンタテインメント等）の給与水準とは異なります。参考: ゲーム事業を含むソニーグループは約1,155万円です（2026年3月期・同じく本社機能中心の単体値）。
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

        <h2>ランキングを読む際の3つの注意点</h2>
        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">「HD単体値」は本社の平均</h3>
            <p className="text-xs text-text-secondary leading-relaxed">持株会社の有価証券報告書の数値は本社機能スタッフの平均です。開発職の水準は、事業会社の求人票や転職エージェント経由で確認することをおすすめします。</p>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">平均は年齢・勤続で上振れ</h3>
            <p className="text-xs text-text-secondary leading-relaxed">任天堂（平均勤続約14.6年）のような長期雇用型は平均値が高く出ます。中途入社時の提示額とは異なります。</p>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">賞与・業績連動で変動</h3>
            <p className="text-xs text-text-secondary leading-relaxed">カプコンのように業績好調で平均給与が上昇する例があり、年度による変動があります。決算期の併記をご確認ください。</p>
          </div>
        </div>

        <h2>ゲーム業界転職で活用したい転職エージェント</h2>
        <p className="text-sm text-text-muted mb-4">
          ゲーム開発職は非公開求人が多く、ポートフォリオの見せ方も選考を左右します。複数の転職エージェントに登録し、求人と情報を幅広く集めることをおすすめします。
        </p>
        <div className="space-y-4 mb-8">
          {[
            { name: "リクルートエージェント", href: "/review/recruit-agent/", desc: "業界最大級の求人数を有するエージェントです。大手ゲーム会社から中堅デベロッパーまで幅広い求人を扱っています。" },
            { name: "レバテックキャリア", href: "/review/levtech/", desc: "ITエンジニアに特化したエージェントです。ゲームプログラマー等の技術職の専門性を評価されやすい点が特長です。" },
            { name: "doda", href: "/review/doda/", desc: "エージェントサービスと求人サイトの両方を利用できます。ゲーム業界の同業比較がしやすい点が特長です。" },
            { name: "ビズリーチ", href: "/review/bizreach/", desc: "スカウト型のサービスです。リードクラス・マネジメント層の市場価値の把握に適しています。" },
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
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">ゲーム業界への転職を検討する方へ</h2>
          <p className="text-white/70 text-sm mb-6">各社の転職ガイドで一次データを確認したうえで、ポジションごとの詳細は転職エージェントを通じてご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/company/maker-salary/" className="btn-outline px-8 py-3">メーカーの年収ランキングも見る</Link>
            <Link href="/company/it-consultant-salary/" className="btn-outline px-8 py-3">ITコンサル・SIerの年収ランキングも見る</Link>
            <Link href="/company/" className="btn-accent px-8 py-3">企業別転職ガイド一覧を見る</Link>
          </div>
        </div>
      </article>
    </>
  );
}
