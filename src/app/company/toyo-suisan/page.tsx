import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  alternates: { canonical: "/company/toyo-suisan/" },
  title: "東洋水産への転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "東洋水産（証券コード2875）への転職について、有価証券報告書などの一次データをもとに解説します。平均年間給与は約698万円です（2026年3月期・有価証券報告書／提出会社）。中途採用の状況、求められる人材、選考フロー、年収の考え方をまとめています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "東洋水産への転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "東洋水産（2875）の平均年収・中途採用・選考フローを有価証券報告書にもとづいて解説します。",
  },
};

const faqData = [
  {
    "q": "東洋水産の平均年収はいくらですか？",
    "a": "有価証券報告書によると平均年間給与は約698万円（2026年3月期・単体）です。当サイトが有価証券報告書の原本で確認した食品・飲料大手9社の中では8番目で、対前事業年度増減率は0.1%です（2026年12月18日確認）。職種により実際のレンジは異なります。"
  },
  {
    "q": "東洋水産は中途採用を行っていますか？",
    "a": "はい。生産技術・品質管理・研究開発・営業などの職種でキャリア採用が行われることがあります。募集状況は時期により変動するため、公式採用サイトでご確認ください。"
  },
  {
    "q": "東洋水産の転職難易度は高いですか？",
    "a": "国民的ブランドを持つ安定企業で長期雇用型のため、中途の募集枠は大手食品の中でも多くはありません。食品・製造業での専門経験を持つ方が有利です。"
  },
  {
    "q": "「マルちゃん」と会社の関係は？",
    "a": "「マルちゃん」は東洋水産の主力ブランドで、即席麺・チルド麺などに使われています。北米でも「Maruchan」ブランドで即席麺事業を展開しています。"
  },
  {
    "q": "勤務地はどこですか？",
    "a": "本社は東京都港区です。全国の工場・支店勤務の職種もあり、応募ポジションにより異なります。"
  },
  {
    "q": "定着率は高いですか？",
    "a": "有価証券報告書の平均勤続年数は約16.8年（2026年3月期）です（有価証券報告書の提出会社の値）。平均年齢は約41.7歳で、勤続年数の長い社員が多い構成です。なお、離職率そのものは有価証券報告書の従業員の状況には記載されていません。"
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "東洋水産" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            東洋水産への転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/toyo-suisan.jpg" alt="東洋水産（マルちゃん）の公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">東洋水産（マルちゃん） 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            東洋水産（証券コード2875）は「マルちゃん」ブランドで知られる食品大手です。国内即席麺に加え、米国・メキシコを中心とする海外即席麺事業が最大のセグメントです。2026年3月期の有価証券報告書では、海外即席麺事業の売上高は2,481億円（前期比6.1%増）、セグメント利益は636億円（同14.6%増）と記載されています。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">東洋水産転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">東洋水産の基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">東洋水産の中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">東洋水産で求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">東洋水産の選考フロー（一般的な流れ）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">東洋水産の年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">東洋水産転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">東洋水産転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">東洋水産転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約698万円です（2026年3月期・有価証券報告書・単体2,192名）。当サイトの食品・飲料業界の年収ランキング（9社）では8位です。</li>
            <li>平均勤続年数は約16.8年です（2026年3月期・提出会社）。</li>
            <li>海外即席麺事業（米国・メキシコ）は2026年3月期に売上高2,481億円・セグメント利益636億円で、連結売上高5,366億円の約46%を占めます（有価証券報告書）。</li>
            <li>生産技術・品質管理・研究開発・営業などメーカー系職種の採用が中心です。</li>
          </ul>
        </div>

        <h2 id="s2">東洋水産の基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "東洋水産" },
                { label: "証券コード", value: "2875（東証プライム）" },
                { label: "本社", value: "東京都港区" },
                { label: "事業内容", value: "「マルちゃん」ブランドの即席麺・加工食品・水産食品の製造・販売（海外即席麺事業が成長ドライバー）" },
                { label: "平均年間給与", value: "約698万円（2026年3月期・有価証券報告書／提出会社）" },
                { label: "平均年齢", value: "約41.7歳（同・提出会社）" },
                { label: "平均勤続年数", value: "約16.8年（同・提出会社）" },
                { label: "従業員数", value: "2,192名（同・提出会社単体）／連結の人数は公式サイトをご確認ください" },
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
          ※2026年3月期の数値は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YDW0.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">有価証券報告書</a>（2026年6月19日提出）、2025年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100W6LA.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">同</a>（6,982千円、いずれもEDINETで2026年12月17日確認）に基づく提出会社単体の平均です。2026年3月期の平均年間給与は6,986千円（従業員2,192人・対前事業年度増減率0.1%）です。職種・年代・役職により実際の年収は異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">東洋水産の中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">
            東洋水産は<a href="https://www.maruchan.co.jp/recruit/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">公式採用サイト</a>内に<a href="https://www.maruchan.co.jp/recruit/jobs/midway/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">「募集要項（経験者）」ページ</a>を常設し、経験者（中途）採用を実施しています。2026年7月31日確認時点で掲載されていた職種は以下のとおりです（公式表記のまま）。
          </p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>掲載職種：開発・品質管理・分析（即席麺・チルド食品・加工食品・水産加工品等の研究開発、各種検査・分析等）／工務（設備導入、メンテナンス、工場ラインの構築や管理、生産設備開発や設計など。職務経験5年以上）／法務（契約関連、知的財産関連、法律相談、コンプライアンス研修など）／情報システム（システム企画・構築・運用・保守）。海外営業・海外事務・海外製造は「現在、募集はしておりません。」と明記されています（2026年7月31日確認時点）。</li>
            <li>勤務地は「全国（本社・各事業部・各工場・各支店・海外を含めた各関係会社）」です。開発・品質管理・分析の勤務地は、同社研究所（群馬県館林市）・国内外各事業所（関係会社含む）です。</li>
            <li>応募方法は、写真付き履歴書（直筆）と職務経歴書を本社「総務部人事課 採用担当」宛に郵送する方式です（希望職種とメールアドレスを必記）。Web応募フォームではなく、直筆・郵送による応募である点が特徴です。</li>
            <li>書類選考の結果は合否に関わらずメールで連絡すると公式に記載されています。給与は「経験・能力を考慮し、当社規定による」とされています（参考：30歳モデル賃金366,000円・35歳モデル賃金412,000円）。</li>
          </ul>
          <p className="text-xs text-text-muted mt-4">※2026年7月31日に公式採用サイトで確認しました。募集状況は変動するため、最新情報は公式サイトでご確認ください。</p>
          <p className="text-sm text-text-secondary mt-4">20代・第二新卒で東洋水産（マルちゃん）のような大手企業を目指す場合は、<FelmatTextLink slug="agent-navi" text="転職AGENT Navi(PR)" />などの若手特化型の転職エージェントで、求人の紹介と応募書類の添削を受ける方法があります。</p>
        </div>

        <h2 id="s4">東洋水産で求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "食品・製造業での実務経験", desc: "生産技術・品質保証・研究開発など、食品または近接する製造業での経験が最も評価されます。" },
            { title: "食品安全・品質への意識", desc: "口に入る商品を扱うため、品質・安全に対する誠実な姿勢が全職種で重視されます。" },
            { title: "現場と連携する調整力", desc: "工場・営業・開発が連携する事業のため、部門を跨ぐコミュニケーション力が求められます。" },
            { title: "安定志向と着実さ", desc: "平均勤続16.8年という数字が示すように、腰を据えて長く働く文化との相性が問われます。" }
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="agent-navi" heading="20代・第二新卒の転職サポート(無料)" />

        <h2 id="s5">東洋水産の選考フロー（一般的な流れ）</h2>
        <p className="text-sm text-text-muted mb-4">※以下は中途採用における一般的な選考の流れの一例です。職種・時期により異なります。</p>
        <div className="space-y-5 mb-8">
          {[
            { step: 1, title: "書類選考", desc: "履歴書・職務経歴書（開発職はポートフォリオ等）を提出します。応募職種で求められる経験・スキルとの適合性が確認されます。" },
            { step: 2, title: "一次面接", desc: "現場のマネージャー等による面接が行われます。実務経験・専門スキル・応募動機が中心です。" },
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

        <h2 id="s6">東洋水産の年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約698万円（2026年3月期）は単体全社員の平均です。職種（本社・工場・営業）により水準は異なります。</li>
            <li>平均勤続16.8年・平均年齢41.7歳と長期雇用型のため、平均値は在籍年数の長さを反映しています。</li>
            <li>中途入社時の提示額はポジション・経験により異なるため、転職エージェントを通じた確認をおすすめします。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-3">正確な想定年収は、転職エージェントを通じてポジションごとのレンジを確認することをおすすめします。</p>
        </div>

        <h2 id="s7">東洋水産転職で活用したい転職エージェント</h2>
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

        <h2 id="s8">東洋水産転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">東洋水産転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、転職エージェントを通じてご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/maker-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">メーカー年収ランキング</Link>
            <Link href="/company/muji/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">良品計画転職ガイド</Link>
            <Link href="/company/toyota/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">トヨタ自動車転職ガイド</Link>
            <Link href="/company/hoya/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">HOYA転職ガイド</Link>
            <Link href="/company/daifuku/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ダイフク転職ガイド</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
