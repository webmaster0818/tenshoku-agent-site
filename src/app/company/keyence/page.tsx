import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  alternates: { canonical: "/company/keyence/" },
  title: "キーエンスへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "キーエンス（証券コード6861）への転職について、有価証券報告書などの一次データをもとに解説します。平均年間給与は約2,178万円（2026年3月期・有価証券報告書／提出会社）。中途採用の状況、求められる人材、選考フロー、年収の考え方をまとめました。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "キーエンスへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "キーエンス（6861）の平均年収・中途採用・選考フローを有価証券報告書にもとづいて解説します。",
  },
};

const faqData = [
  {
    "q": "キーエンスの平均年収はいくらですか？",
    "a": "有価証券報告書によると平均年間給与は約2,178万円（2026年3月期・提出会社単体）です。前期（2025年3月期）は約2,039万円でした。平均年齢は35.0歳、平均勤続年数は11.3年です。職種・年代・役職により実際のレンジは異なります。"
  },
  {
    "q": "キーエンスは中途採用を行っていますか？",
    "a": "はい。技術系を中心にキャリア採用が行われることがあります。募集状況は時期により変動するため、公式採用サイトでご確認ください。"
  },
  {
    "q": "キーエンスの転職難易度は高いですか？",
    "a": "知名度の高い企業で、専門性を持つ経験者採用が中心です。FA（ファクトリーオートメーション）機器や近接領域での実務経験を持つ方が有利とみられます。"
  },
  {
    "q": "キーエンスの平均勤続年数はどのくらいですか？",
    "a": "有価証券報告書の平均勤続年数は約11.3年（2026年3月期・提出会社）です。平均年齢は約35.0歳です。"
  },
  {
    "q": "キーエンスの本社はどこですか？",
    "a": "本社は大阪府大阪市です。事業所・工場勤務の職種もあり、応募ポジションにより勤務地は異なります。"
  }
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "キーエンスへの転職は難しい？中途採用・平均年収・選考【有価証券報告書準拠】",
  dateModified: "2026-07-22",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/keyence/" },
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "キーエンス" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            キーエンスへの転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/keyence.jpg" alt="キーエンスの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">キーエンス 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            キーエンス（証券コード6861）は、センサ・測定器・画像処理機器などのファクトリーオートメーション（FA）機器を手がける大阪のメーカーです。ファブレスに近い開発・直販体制と付加価値の高い製品で知られ、2026年3月期の平均年間給与は2,178万円です（有価証券報告書・提出会社）。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">キーエンス転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">キーエンスの基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">キーエンスの中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">キーエンスで求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">キーエンスの選考フロー（一般的な流れ）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">キーエンスの年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">キーエンス転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">キーエンス転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">キーエンス転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約2,178万円（2026年3月期・有価証券報告書・単体）です。前期（2025年3月期）は約2,039万円でした。</li>
            <li>平均年齢35.0歳・平均勤続11.3年と若く、成果に応じた処遇が特徴とされています。</li>
            <li>商品企画・技術営業（コンサルティング営業）・開発などで専門性と提案力が重視されます。</li>
            <li>年収変動が大きく、業績連動の性格が強い点は有価証券報告書の期別推移からも読み取れます。</li>
          </ul>
        </div>

        <h2 id="s2">キーエンスの基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "キーエンス" },
                { label: "証券コード", value: "6861（東証プライム）" },
                { label: "本社", value: "大阪府大阪市" },
                { label: "事業内容", value: "センサ・測定器・画像処理機器等のファクトリーオートメーション（FA）機器の開発・製造・販売" },
                { label: "平均年間給与", value: "約2,178万円（2026年3月期・有価証券報告書／提出会社）" },
                { label: "平均年齢", value: "約35.0歳（同・提出会社）" },
                { label: "平均勤続年数", value: "約11.3年（同・提出会社）" },
                { label: "従業員数", value: "3,306名（提出会社単体）／連結12,784名" },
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
          ※数値は有価証券報告書（提出会社）に基づく全社平均です。職種・年代・役職により実際の年収は異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">キーエンスの中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">キーエンスは公式の<a href="https://www.keyence.co.jp/jobs/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">採用情報ページ</a>に「キャリア採用情報」のリンクを設けており、そこから<a href="https://axol.jp/zw/c/keyence/public/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">キャリア採用求人一覧（応募システム）</a>へ進んで応募する方式です。2026年7月31日確認時点では、技術系（開発・デザイン）中心の掲載でした。</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>募集職種（求人一覧ページの公式表記）：ソフトウェア開発 / 商品デザイン(UX/UI・プロダクトデザイン) / ソフト開発リーダー(マネージャ) / ソフト開発リーダー(アーキテクト) / ソフト開発エンジニア / ＡＩエンジニア / 光学/構造/機構開発(クリエイター) / 光学/構造/機構開発(エンジニア) / 回路/システム開発などがあります（2026年7月31日確認時点）。</li>
            <li>応募方法：公式採用情報ページからリンクされるキャリア採用求人一覧（応募システム）経由で応募します。</li>
            <li>確認したページ（採用情報トップ・求人一覧）には選考プロセスの記載はありませんでした。</li>
          </ul>
          <p className="text-xs text-text-muted mt-3">※2026年7月31日に公式採用サイトで確認した情報です。募集状況は変動するため、最新情報は公式サイトにてご確認ください。</p>
          <p className="text-sm text-text-secondary mt-4">20代・第二新卒でキーエンスなどの大手企業を目指す場合は、<FelmatTextLink slug="agent-navi" text="転職AGENT Navi(PR)" />などの若手特化型の転職エージェントで、求人の紹介と応募書類の添削を受ける方法が有効です。</p>
        </div>

        <h2 id="s4">キーエンスで求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "課題解決の提案力", desc: "製品を売るのではなく顧客の生産課題を解決する提案力が、技術営業を中心に強く求められます。" },
            { title: "スピードと自走力", desc: "意思決定と行動の速さを重んじる文化のなかで、自ら課題を見つけ動ける自走力が評価されます。" },
            { title: "技術と数字の両利き", desc: "技術理解とビジネス（費用対効果）の双方を語れる人材がFA領域で重宝されます。" },
            { title: "高い目標への耐性", desc: "処遇の背景にある目標志向・プレッシャー耐性との相性が問われます。" },
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="agent-navi" heading="20代・第二新卒の転職サポート(無料)" />

        <h2 id="s5">キーエンスの選考フロー（一般的な流れ）</h2>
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

        <h2 id="s6">キーエンスの年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約2,178万円（2026年3月期）は単体全社員の平均です。年代・職種により水準は大きく異なります。</li>
            <li>平均年齢が35.0歳と若いにもかかわらず平均年収が高いことから、年功ではなく成果連動の性格が強いと考えられます。</li>
            <li>年収は業績連動で、期ごとの振れが大きい傾向があります（有価証券報告書の期別推移でも確認できます）。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-3">正確な想定年収は、転職エージェントを通じてポジションごとのレンジを確認することをおすすめします。</p>
        </div>

        <h2 id="s7">キーエンス転職で活用したい転職エージェント</h2>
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

        <h2 id="s8">キーエンス転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">キーエンス転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、転職エージェントを通じてご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/maker-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">メーカー年収ランキング</Link>
            <Link href="/company/toyota/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">トヨタ自動車転職ガイド</Link>
            <Link href="/company/sony/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ソニー転職ガイド</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
