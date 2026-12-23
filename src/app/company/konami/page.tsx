import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  alternates: { canonical: "/company/konami/" },
  title: "コナミへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "コナミ（証券コード9766）への転職を有価証券報告書などの一次データで解説します。平均年間給与は約850万円（2026年3月期・有価証券報告書／提出会社）。中途採用の状況、求められる人材、選考フロー、年収の考え方をまとめています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "コナミへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "コナミ（9766）の平均年収・中途採用・選考フローを有価証券報告書ベースで解説します。",
  },
};

const faqData = [
  {
    "q": "コナミの平均年収はいくらですか？",
    "a": "有価証券報告書によると、提出会社（持株会社単体）の平均年間給与は約850万円（2026年3月期）です。ただし本社機能スタッフ259名の平均であり、KONAMIデジタルエンタテインメント等の事業会社の給与水準とは異なります。"
  },
  {
    "q": "コナミは中途採用を行っていますか？",
    "a": "はい。事業会社単位でキャリア採用を継続的に実施しています。ゲーム開発職のほか、アミューズメント・スポーツ事業の職種もあります。"
  },
  {
    "q": "コナミの転職難易度は高いですか？",
    "a": "人気IPを持つ大手のため開発職には一定の競争がありますが、事業領域が広く職種も多様なため、経験が合致する職種を選べば応募の機会があります。"
  },
  {
    "q": "勤務地はどこですか？",
    "a": "東京（銀座のコナミクリエイティブセンター等）が中心ですが、事業・職種により異なります。募集要項でご確認ください。"
  },
  {
    "q": "どの会社に応募すればいいですか？",
    "a": "ゲームならKONAMIデジタルエンタテインメント、スポーツクラブならコナミスポーツなど、事業ごとに採用主体が分かれています。公式採用サイトの案内に従って応募してください。"
  },
  {
    "q": "ゲーム業界未経験でも応募できますか？",
    "a": "職種によります。エンジニア系は近接領域から転職できる可能性がありますが、実力を示すポートフォリオ等が前提になります。"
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

export default function CompanyCareer() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "コナミ" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            コナミへの転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/konami.jpg" alt="コナミグループの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">コナミグループ 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            コナミグループ（証券コード9766）は「eFootball」「パワフルプロ野球」「遊戯王」等のゲームからスポーツクラブまで展開する総合エンタテインメント企業です。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">コナミ転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">コナミの基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">コナミの中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">コナミで求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">コナミの選考フロー（一般的な流れ）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">コナミの年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">コナミ転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">コナミ転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">コナミ転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>提出会社（単体）の平均年間給与は約850万円（2026年3月期・有価証券報告書）。ただし持株会社単体259名の数値で、事業会社（KONAMIデジタルエンタテインメント等）の水準とは異なります。</li>
            <li>ゲーム・アミューズメント・スポーツと事業が幅広く、職種の選択肢が多い点が特徴です。</li>
            <li>中途採用は事業会社単位で継続的に実施されており、開発職からスポーツ事業まで募集領域が広がっています。</li>
            <li>応募先の事業会社を明確にし、その事業への理解を示すことが重要です。</li>
          </ul>
        </div>

        <h2 id="s2">コナミの基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "コナミグループ" },
                { label: "証券コード", value: "9766（東証プライム）" },
                { label: "本社", value: "東京都中央区" },
                { label: "事業内容", value: "ゲーム（eFootball・パワプロ・遊戯王等）・アミューズメント・スポーツクラブ等を展開する持株会社（事業会社: KONAMIデジタルエンタテインメント等）" },
                { label: "平均年間給与", value: "約850万円（2026年3月期・有価証券報告書／提出会社）" },
                { label: "平均年齢", value: "約35.5歳（同・提出会社）" },
                { label: "平均勤続年数", value: "約10.8年（同・提出会社）" },
                { label: "従業員数", value: "259名（同・提出会社単体）／連結の人数は公式サイトをご確認ください" },
              ].map((row) => (
                <tr key={row.label} className="border-b border-border">
                  <th className="text-left py-3 px-4 bg-warm-gray font-bold text-navy w-1/3">{row.label}</th>
                  <td className="py-3 px-4 text-text-secondary">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">
          ※数値は有価証券報告書（提出会社）に基づく全社平均です。職種・年代・役職により実際の年収は異なります。コナミグループは持株会社であり、有価証券報告書の数値は提出会社（単体・259名）＝本社機能スタッフの平均です。ゲーム開発はKONAMIデジタルエンタテインメント、スポーツ事業はコナミスポーツ等の事業会社が担い、給与水準・採用はそれぞれ異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">コナミの中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">コナミグループはグループ横断の公式<a href="https://www.konami.com/jobs/ja/jk/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">中途採用情報ページ</a>で通年募集を行っており、<a href="https://www.konami.com/jobs/ja/jk/list/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">募集職種一覧</a>から各求人にオンライン応募する形式です。採用実施会社はコナミデジタルエンタテインメント、コナミアーケードゲームス、コナミアミューズメント、コナミスポーツ、コナミビジネスエキスパートの5社に加え、コナミグループ株式会社本体の求人（経理・財務・税務等）もグループ採用ページに集約されています（公式FAQ記載）。</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>募集職種のカテゴリ（公式表記）: エンジニア／デザイナー／企画・プロデュース／サウンド・映像・アニメ／制作・ビジネス支援／web3／法務・商標・特許／経理・財務・税務／社内システム開発・運用／製造・建築関連／その他に分かれています。</li>
            <li>応募はエントリーフォームからのオンライン応募です。デザイナー・サウンドクリエイター職は、エントリー審査合格後に作品提出が必須です（公式記載）。</li>
            <li>キャリア登録制度があります。掲載外の職種でも登録でき（有効期間1年）、該当求人の掲載時に選考が開始される仕組みです。</li>
            <li>事業所は東京・神奈川・大阪・神戸・一宮（愛知）、営業関連職は全国です（公式FAQ記載）。応募時に希望勤務地の記入が必要です。</li>
            <li>給与は「月給賞与制 前給を基本に経験・能力等を考慮の上」決定すると公式に記載されています。</li>
          </ul>
          <p className="text-xs text-text-muted mt-4">
            ※2026年7月31日に公式採用サイトで確認した内容です。募集状況は変動するため、最新情報は公式サイトでご確認ください。
          </p>
          <p className="text-sm text-text-secondary mt-4">IT・Web系の求人を非公開求人も含めて比較する場合は、IT特化の<FelmatTextLink slug="unison-ex" text="ユニゾンキャリア(PR)" />などの転職エージェントの利用も選択肢となります。</p>
        </div>

        <h2 id="s4">コナミで求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "担当領域の実務経験", desc: "ゲーム開発・運営、アミューズメント機器、スポーツ事業など、応募する事業会社の職種に直結する経験が評価されます。" },
            { title: "運営型タイトルの知見", desc: "eFootballやモバイルタイトルなど運営型が主力のため、ライブオペレーション・データ分析の経験は強みになります。" },
            { title: "IPへの理解", desc: "遊戯王・パワプロ等の長寿IPを多数保有しており、IPビジネスへの理解・敬意が志望動機の軸になります。" },
            { title: "コンプライアンス意識", desc: "エンタメと健康産業をまたぐ上場企業グループとして、堅実な業務姿勢が求められます。" }
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="unison-ex" heading="IT・Web職種の転職サポート(無料)" />

        <h2 id="s5">コナミの選考フロー（一般的な流れ）</h2>
        <p className="text-sm text-text-muted mb-4">※以下は中途採用における一般的な選考の流れの一例です。職種・時期により異なります。</p>
        <div className="space-y-5 mb-8">
          {[
            { step: 1, title: "書類選考", desc: "履歴書・職務経歴書（開発職はポートフォリオ等）を提出します。応募職種で求められる経験・スキルとの適合性が確認されます。" },
            { step: 2, title: "一次面接", desc: "現場のマネージャー等による面接が行われます。主に実務経験・専門スキル・応募動機が確認されます。" },
            { step: 3, title: "二次面接・最終面接", desc: "部門責任者・役員クラスによる面接が行われます。カルチャーフィットや中長期のキャリアビジョンが確認されます。" },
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

        <h2 id="s6">コナミの年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約850万円（2026年3月期）は持株会社単体（259名）の平均で、事業会社の水準を直接示すものではありません。</li>
            <li>事業会社・職種ごとの想定年収は、求人票や転職エージェント経由で確認する必要があります。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-3">正確な想定年収は、転職エージェントを通じてポジションごとのレンジを確認することをおすすめします。</p>
        </div>

        <h2 id="s7">コナミ転職で活用したい転職エージェント</h2>
        <p className="text-sm text-text-muted mb-4">公式採用ページの確認に加えて、複数の転職エージェントに登録すると、求人情報を広く集めて比較検討しやすくなります。</p>
        <div className="space-y-4 mb-8">
          {[
            { name: "リクルートエージェント", href: "/review/recruit-agent/", desc: "公開求人と非公開求人の両方を扱う総合型の転職エージェントです。大手からニッチ企業まで幅広く、非公開求人の紹介を受けられる可能性があります。" },
            { name: "doda", href: "/review/doda/", desc: "エージェントサービスと求人サイトの両方を利用できます。同業他社も含めて比較検討しやすい点が強みです。" },
            { name: "JACリクルートメント", href: "/review/jac/", desc: "ミドル・ハイクラスや専門職に強みがあります。公式サイトでは「ハイクラス・エグゼクティブに特化した転職エージェント」と案内しています。" },
            { name: "ビズリーチ", href: "/review/bizreach/", desc: "スカウト型のサービスです。市場価値の把握や、管理職・専門職の情報収集に適しています。" },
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

        <h2 id="s8">コナミ転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">コナミ転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、転職エージェントを通じてご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/game-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ゲーム会社 年収ランキング</Link>
            <Link href="/company/nintendo/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">任天堂転職ガイド</Link>
            <Link href="/company/capcom/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">カプコン転職ガイド</Link>
            <Link href="/company/koei-tecmo/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">コーエーテクモ転職ガイド</Link>
            <Link href="/company/sega-sammy/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">セガサミー転職ガイド</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
