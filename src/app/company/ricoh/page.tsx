import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  title: "リコーへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "リコー（証券コード7752）への転職を有価証券報告書などの一次データで解説します。平均年間給与は約906万円（2026年3月期・有価証券報告書／提出会社）です。公式キャリア採用の10ステップ選考、キャリア登録制度、単体従業員数の変化まで一次情報でまとめました。",
  alternates: { canonical: "/company/ricoh/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "リコーへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "リコー（7752）の平均年収・中途採用・選考フローを有価証券報告書ベースで解説します。",
  },
};

const faqData = [
  {
    q: "リコーの平均年収はいくらですか？",
    a: "2026年3月期の有価証券報告書（2026年6月16日提出、EDINETで2026年10月22日確認）によると、平均年間給与は9,061,743円（約906万円・提出会社単体）です。前期の8,602,008円（2025年3月期の有価証券報告書・EDINETで2026年12月16日確認）から459,735円増えており、有価証券報告書には対前事業年度増減率5.3%と記載されています。従業員4,596名（提出会社）の全従業員平均であり、職種・年代・役職により実際の年収は異なります。",
  },
  {
    q: "リコーは中途採用を行っていますか？",
    a: "はい。公式サイトにキャリア採用（中途採用）の常設ページがあり、オンライン応募から入社まで10ステップの選考プロセスが公開されています（2026年12月16日確認）。今すぐの応募でなくても経歴を登録しておくと、マッチするポジションが出た際に会社側から声がかかる「キャリア登録」制度もあります。",
  },
  {
    q: "リコーの選考プロセスはどうなっていますか？",
    a: "公式のキャリア採用ページでは、情報収集→募集要項確認→オンライン応募→書類選考→適性検査→一次面接→二次面接→リファレンスチェック等→内定→入社という流れが案内されています（2026年12月16日確認）。リファレンスチェックが明示されている点は事前に把握しておくことをおすすめします。",
  },
  {
    q: "リコーの単体従業員数が減っているのはなぜですか？",
    a: "提出会社単体の従業員数は7,282名（2024年3月期）→5,041名（2025年3月期）→4,596名（2026年3月期）と推移しています（各期の有価証券報告書・EDINETで2026年12月16日確認）。2025年3月期の減少について、有価証券報告書は、主な理由を「2024年7月1日付でエトリア株式会社を承継会社とする吸収分割を行ったこと」と説明しています。エトリアは東芝テックとの合弁で組成した、複合機等の開発・生産を担う会社です。2026年3月期の減少については、従業員数の注記に理由の記載がありません。単体の母集団が変わると平均年間給与の比較にも影響するため、数値を読む際はご留意ください。連結従業員は75,635名（2026年3月31日時点・公式会社概要）です。",
  },
  {
    q: "リコーの平均勤続年数・平均年齢はどのくらいですか？",
    a: "2026年3月期の有価証券報告書によると、平均勤続年数は20.0年、平均年齢は45.4歳（提出会社）です。",
  },
  {
    q: "リコーの本社はどこですか？",
    a: "公式サイトの会社概要によると、本社（本店）は東京都大田区中馬込1-3-6です。設立は1936年2月6日です。応募ポジションにより勤務地は異なります。",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "リコーへの転職は難しい？中途採用・平均年収・選考【有価証券報告書準拠】",
  dateModified: "2026-12-16",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/ricoh/" },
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

export default function CompanyCareer() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "リコー" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            リコーへの転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/ricoh.jpg" alt="リコーの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">リコー 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            リコー（証券コード7752）は、オフィス向けデジタルサービスを中核に、デジタルプロダクツ・商用印刷・産業ソリューションなどを展開するメーカーです。
            公式サイトにキャリア採用の常設ページがあり、10ステップの選考プロセスとキャリア登録制度が公開されています。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">リコー転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">リコーの基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">リコーの中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">リコーで求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">リコーの選考フロー（公式公開の10ステップ）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">リコーの年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">リコー転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">リコー転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">リコー転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約906万円（9,061,743円、2026年3月期・有価証券報告書、EDINETで2026年10月22日確認）で、提出会社単体4,596名の全従業員の平均です。前期の8,602,008円から5.3%上昇しています。</li>
            <li>公式のキャリア採用ページに10ステップの選考プロセス（適性検査・リファレンスチェック含む）が公開されています（2026年12月16日確認）。</li>
            <li>すぐに応募しない人向けの「キャリア登録」制度があり、マッチするポジションが出た際に声がかかる仕組みです。</li>
            <li>単体従業員数は2024年3月期の7,282名から2026年3月期の4,596名へ減っています。2025年3月期の減少の主な理由は、複合機等の開発・生産を担うエトリア株式会社への吸収分割（2024年7月1日付）です。平均給与の推移は、この母集団の変化とあわせて読む必要があります。</li>
            <li>平均年齢は45.4歳、平均勤続年数は20.0年です。フレックス・リモート勤務や年間休日125日（2026年度）などの制度も公式に公開されています。</li>
          </ul>
        </div>

        <h2 id="s2">リコーの基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "株式会社リコー" },
                { label: "証券コード", value: "7752" },
                { label: "本社", value: "東京都大田区中馬込1-3-6" },
                { label: "設立", value: "1936年2月6日" },
                { label: "事業内容", value: "デジタルサービス、デジタルプロダクツ、グラフィックコミュニケーションズ、インダストリアルソリューションズ等" },
                { label: "平均年間給与", value: "約906万円（9,061,743円、2026年3月期・有価証券報告書／提出会社）" },
                { label: "直近3年の推移", value: "860万円（8,600,095円、2024年3月期）→860万円（8,602,008円、2025年3月期）→906万円（9,061,743円、2026年3月期）" },
                { label: "平均年齢", value: "45.4歳（同・提出会社）" },
                { label: "平均勤続年数", value: "20.0年（同・提出会社）" },
                { label: "従業員数", value: "4,596名（提出会社単体。2024年3月期の7,282名から減少）。連結75,635名（2026年3月31日時点・公式会社概要）" },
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
          ※2026年3月期の数値は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YBFF.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">有価証券報告書</a>（2026年6月16日提出、EDINETで2026年10月22日確認）、2025年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100VZRZ.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">同期の有価証券報告書</a>（2025年6月20日提出・PDF 16ページ・8,602,008円・5,041名・45.4歳・20年）、2024年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100TPAP.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">同期の有価証券報告書</a>（2024年6月21日提出・PDF 15ページ・8,600,095円・7,282名・45.7歳・20.5年）の「提出会社の状況」の原本（EDINETで2026年12月16日確認）に基づく提出会社単体・全従業員の平均です。従業員数の減少の理由は2025年3月期の有価証券報告書の注記によります。万円表示は万円未満を切り捨てています。有価証券報告書の注記により、従業員数は就業人員で、平均年間給与は賞与及び基準外賃金を含みます。対前事業年度増減率は5.3%と記載されています。職種・年代・役職により実際の年収は異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">リコーの中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">2026年12月16日時点で、<a href="https://jp.ricoh.com/jobs/recruit/careers" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">公式サイトのキャリア採用ページ</a>に中途採用の常設窓口があります。</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>選考は「情報収集→募集要項確認→オンライン応募→書類選考→適性検査→一次面接→二次面接→リファレンスチェック等→内定→入社」の10ステップが公式に公開されています。</li>
            <li>給与は「スキル、経験、面接評価を考慮し、当社規定に基づき個別に決定します」と記載されています。賞与は年2回（7月・12月）、昇給は年1回です。</li>
            <li>所定労働時間7.5時間・フレックスタイム・リモートワーク可・年間休日125日（2026年度）・5日連続休暇の取得推奨など、働き方の制度が具体的に公開されています。</li>
            <li>今すぐ転職しない人向けの「キャリア登録」制度があり、経歴を登録するとマッチするポジションが出た際に会社側からアプローチを受けられる仕組みです。</li>
            <li>※グループのリコージャパン（販売会社）は別法人であり、採用窓口も異なります。応募先の会社がどちらかは募集要項でご確認ください。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-4">20代・第二新卒でリコーのような大手企業を目指す場合は、<FelmatTextLink slug="agent-navi" text="転職AGENT Navi(PR)" />などの若手特化型の転職エージェントで、求人の紹介と応募書類の添削を受ける方法があります。</p>
        </div>

        <h2 id="s4">リコーで求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "デジタルサービスへの事業転換を担う力", desc: "オフィス機器からデジタルサービス中心への転換を進めており、IT・ソフトウェア・クラウド関連の経験が事業方向と合致します。" },
            { title: "職種に対応した実務経験", desc: "職種別採用のため、募集要項の要件と自分の経験の対応を職務経歴書で具体的に示すことが書類選考の前提になります。" },
            { title: "選考プロセスへの準備", desc: "適性検査とリファレンスチェックが選考に組み込まれています。推薦者への事前の相談など、後半ステップの準備も計画的に進めることをおすすめします。" },
            { title: "グローバル事業への関心", desc: "2026年3月期の連結売上高2兆6,083億円のうち、日本以外の地域が約6割（1兆5,567億円）を占めます（有価証券報告書の地域別情報をもとに当サイトで計算）。海外拠点・海外顧客との協働に関心があることは接点になります。" },
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="agent-navi" heading="20代・第二新卒の転職サポート(無料)" />

        <h2 id="s5">リコーの選考フロー（公式公開の10ステップ）</h2>
        <p className="text-sm text-text-muted mb-4">公式キャリア採用ページで公開されている流れです（2026年12月16日確認）。職種・時期により変わる場合があります。</p>
        <div className="space-y-5 mb-8">
          {[
            { step: 1, title: "応募〜書類選考", desc: "情報収集・募集要項の確認のうえでオンライン応募します。履歴書・職務経歴書による書類選考が行われます。" },
            { step: 2, title: "適性検査", desc: "書類通過後、面接前までにWEB適性検査（性格診断のみ）を受検します。" },
            { step: 3, title: "一次面接・二次面接", desc: "現場・部門責任者との面接が行われます。実務経験・専門性・応募動機が主な確認事項です。" },
            { step: 4, title: "リファレンスチェック→内定", desc: "最終審査では、候補者の了承を得たうえでバックグラウンドチェックとリファレンスチェックが行われます。通過後に内定、入社となります。" },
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

        <h2 id="s6">リコーの年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約906万円（2026年3月期）は提出会社単体・全従業員4,596名の平均であり、職種・年代・役職により実際の水準は異なります。</li>
            <li>2024年3月期（7,282名）と2025年3月期（5,041名）の間には、エトリア株式会社への吸収分割による母集団の変化があります。平均給与の年度間比較は、この変化を織り込んで読む必要があります。</li>
            <li>公式の募集要項では給与は「スキル、経験、面接評価を考慮し、当社規定に基づき個別に決定」と明記されており、中途入社時の提示額はポジション次第です。</li>
            <li>販売会社のリコージャパン等グループ会社は労働条件が異なるため、応募先法人の募集要項での確認が重要です。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-3">正確な想定年収は、転職エージェントを通じてポジションごとのレンジを確認することをおすすめします。</p>
        </div>

        <h2 id="s7">リコー転職で活用したい転職エージェント</h2>
        <p className="text-sm text-text-muted mb-4">公式窓口への直接応募・キャリア登録に加えて、転職エージェント経由で求人情報を広く集めると比較検討がしやすくなります。</p>
        <div className="space-y-4 mb-8">
          {[
            { name: "リクルートエージェント", href: "/review/recruit-agent/", desc: "公開求人と非公開求人の両方を扱う総合型の転職エージェントです。大手メーカー・ITサービスの求人も幅広く、非公開求人の紹介を受けられる可能性があります。" },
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

        <h2 id="s8">リコー転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">リコー転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、公式キャリア採用ページ(キャリア登録含む)と転職エージェントの両方でご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/maker-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">メーカー年収ランキング</Link>
            <Link href="/company/konica-minolta/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">コニカミノルタ転職ガイド</Link>
            <Link href="/company/brother/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ブラザー工業転職ガイド</Link>
            <Link href="/company/casio/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">カシオ転職ガイド</Link>
            <Link href="/company/canon/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">キヤノン転職ガイド</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
