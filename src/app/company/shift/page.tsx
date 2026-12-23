import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  alternates: { canonical: "/company/shift/" },
  title: 'SHIFTへの転職は難しい？中途採用・平均年収・選考を解説【2026年】',
  description:
    'SHIFT（証券コード3697）への転職を有価証券報告書などの一次データで解説します。平均年間給与は約692万円（2026年8月期・有価証券報告書／提出会社）。中途採用・求められる人材・年収の考え方をまとめました。',
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: 'SHIFTへの転職は難しい？中途採用・平均年収・選考を解説【2026年】',
    description: "SHIFTの平均年収・中途採用・選考を有価証券報告書ベースで解説します。",
  },
};

const faqData = [
  {
    "q": 'SHIFTの平均年収はいくらですか？',
    "a": '有価証券報告書によると平均年間給与は約692万円（2026年8月期・提出会社）です（有価証券報告書の原本、2026年12月19日確認）。当サイトのITコンサル・SIer年収ランキング（大手10社）では10位の水準で、等級・役職により実際の年収は変わります。'
  },
  {
    "q": 'SHIFTは中途採用を行っていますか？',
    "a": 'はい。コンサルタント・エンジニア等の職種でキャリア採用が活発です。募集状況は時期により変動するため、公式採用サイトでご確認ください。'
  },
  {
    "q": 'SHIFTの転職難易度は高いですか？',
    "a": '人気企業のため選考には競争がありますが、コンサル/IT/特定ドメインの実務経験は評価の対象となります。等級ごとに求められる水準が異なります。'
  },
  {
    "q": 'SHIFTの平均年齢・勤続年数は？',
    "a": '有価証券報告書では平均年齢38.1歳・平均勤続3.5年（2026年8月期・提出会社）です。'
  },
  {
    "q": '未経験から転職できますか？',
    "a": '職種によります。ポテンシャル採用や育成前提の枠がある場合もありますが、多くは実務経験者が中心です。想定年収のレンジや応募の可能性は、転職エージェントを通じて確認することをおすすめします。'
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: 'SHIFT' }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            SHIFTへの転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/shift.jpg" alt="SHIFTの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">SHIFT 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            SHIFT（証券コード3697（東証プライム））は、ソフトウェアの品質保証・テストを起点に、開発やDX支援まで事業を広げる急成長IT企業です。未経験入社の育成体制でも知られています。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">SHIFT転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">SHIFTの基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">SHIFTの中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">SHIFTで求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">SHIFTの選考フロー（公式記載）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">SHIFTの年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">SHIFT転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">SHIFT転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">SHIFT転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は約692万円（2026年8月期・有価証券報告書／単体7,415名）で、前期比+1.1%です（有価証券報告書の原本、2026年12月19日確認）。</li>
            <li>平均勤続年数は3.5年と短めです。有価証券報告書では、正社員の退職率（期中の離職者数÷期末の正社員在籍数）を2026年度7.2%と記載しており、5%以上8%以下の範囲を目標としています。</li>
            <li>テストエンジニア・QAコンサル・開発など、幅広い職種で大量に中途採用を行っています。</li>
            <li>未経験からの育成ルートがあり、異業種からの転職事例も多くあります。</li>
          </ul>
        </div>

        <h2 id="s2">SHIFTの基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: 'SHIFT' },
                { label: "証券コード", value: '3697（東証プライム）' },
                { label: "本社", value: '東京都港区' },
                { label: "事業内容", value: 'ソフトウェアの品質保証・テストを起点にした総合ITサービス' },
                { label: "平均年間給与", value: "約692万円（2026年8月期・有価証券報告書／提出会社）" },
                { label: "平均年齢", value: "38.1歳（同・提出会社）" },
                { label: "平均勤続年数", value: "3.5年（同・提出会社）" },
                { label: "従業員数", value: "7,415名（同・提出会社単体）／連結の人数は公式サイトをご確認ください" },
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
          ※数値は有価証券報告書（提出会社）に基づく全社平均です。職種・年代・役職により実際の年収は異なります。出典：<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100ZJBU.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">SHIFT 有価証券報告書 第21期（2026年8月期・EDINET）</a>「従業員の状況」（2026年12月19日確認）。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">SHIFTの中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">
            SHIFTは
            <a href="https://recruit.shiftinc.jp/career/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">キャリア採用専用サイト</a>
            で中途採用を積極的に行っています。選考の流れは公式の
            <a href="https://recruit.shiftinc.jp/career/recruit-info/process/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">選考フローページ</a>
            に記載されています。
          </p>
          <ul className="space-y-2 text-sm text-text-secondary mb-4">
            <li>募集職種（公式表記・職種カテゴリより抜粋）：フロントエンドエンジニア／バックエンドエンジニア／インフラ・クラウドエンジニア／QAエンジニア／セキュリティエンジニア／コンサルタント／プロジェクトマネージャー／営業職 など（ほかフルスタックエンジニア、DevOps/SRE、AI/ML、テックリード、スクラムマスター/アジャイルコーチ、ビジネスマネジメント職、コーポレート職等）があります。</li>
            <li>選考の特徴：書類選考では「AIレジュメアナライザー」により経歴・スキルを統一フォーマットで可視化・要約されます。応募者全員が「CAT検定」（活躍する素養を見極める検定試験）を受検し、面接は原則1回です（動画撮影を行い、複数の採用決裁者が閲覧）。一部ハイスキルポジションは「ワークショップ選考」です。「AIインタビュー」は開発中と記載されています。</li>
            <li>勤務地区分：北海道・東北／北陸・甲信越／関東／東海／関西／中国・四国／九州・沖縄の各地域です。</li>
            <li>転職体験記、カムバックメンバー特集、30代ITエンジニアインタビューなど、インタビュー記事が400本以上掲載されています。中途採用比率の数値記載は確認できませんでした。</li>
          </ul>
          <p className="text-xs text-text-muted">※2026年7月31日に公式採用サイトで確認しました。募集状況は変動するため、最新の情報は公式サイトでご確認ください。</p>
          <p className="text-sm text-text-secondary mt-4">IT・Web系の求人を非公開求人も含めて比較する場合は、IT特化の<FelmatTextLink slug="unison-ex" text="ユニゾンキャリア(PR)" />などの転職エージェントの利用も選択肢となります。</p>
        </div>

        <h2 id="s4">SHIFTで求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
          {
            title: '品質・テストへの関心', desc: 'ソフトウェアテスト・QAの経験や適性が評価されます。未経験でも育成前提の採用枠があります。',
          },
          {
            title: '論理性と丁寧さ', desc: '品質を担保する仕事のため、緻密さと論理的思考が問われます。',
          },
          {
            title: '成長意欲', desc: '急成長環境で役割が広がるため、学ぶ姿勢が重要です。',
          },
          {
            title: 'コミュニケーション力', desc: '開発チームや顧客との連携が多いため対人力が活きます。',
          },
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="unison-ex" heading="IT・Web職種の転職サポート(無料)" />

        <h2 id="s5">SHIFTの選考フロー（公式記載）</h2>
        <p className="text-sm text-text-muted mb-4">※公式採用ページに記載された流れです（2026年7月31日確認）。職種により異なる場合があるため、最新の情報は公式サイトでご確認ください。</p>
        <div className="space-y-5 mb-8">
          {[
            { step: 1, title: "書類選考", desc: "「AIレジュメアナライザー」により、経歴・スキルが統一フォーマットで可視化・要約されます。" },
            { step: 2, title: "CAT検定", desc: "活躍する素養を見極める検定試験で、応募者全員が受検します。" },
            { step: 3, title: "面接選考", desc: "面接は原則1回。動画撮影を行い、複数の採用決裁者が閲覧します。一部ハイスキルポジションは「ワークショップ選考」となります。" },
            { step: 4, title: "オファー", desc: "選考通過後、オファーとなります。なお「AIインタビュー」は開発中と公式ページに記載されています。" },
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

        <h2 id="s6">SHIFTの年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>約692万円（2026年8月期）は単体全社員の平均です。等級・役職により水準は大きく異なります。</li>
            <li>ITコンサル/SIでは年齢よりも等級・案件責任によって年収が決まるため、昇格が年収に大きく影響します。</li>
            <li>中途入社時の提示額はポジション・経験により異なるため、転職エージェントを通じた確認をおすすめします。</li>
          </ul>
        </div>

        <h2 id="s7">SHIFT転職で活用したい転職エージェント</h2>
        <p className="text-sm text-text-muted mb-4">公式採用ページの確認に加えて、複数の転職エージェントに登録すると、求人情報を広く集めて比較検討しやすくなります。</p>
        <div className="space-y-4 mb-8">
          {[
            { name: 'レバテックキャリア', href: '/review/levtech/', desc: 'ITエンジニアに特化したエージェントです。ITコンサル・SIの専門性を評価されやすく、非公開求人も多く扱っています。' },
            { name: 'リクルートエージェント', href: '/review/recruit-agent/', desc: '公開求人と非公開求人の両方を扱う総合型の転職エージェントです。大手IT・コンサルから幅広い求人を扱っています。' },
            { name: 'doda', href: '/review/doda/', desc: 'エージェントサービスと求人サイトの両方を利用できます。同業比較・年収レンジの把握がしやすい点が特長です。' },
            { name: 'ビズリーチ', href: '/review/bizreach/', desc: 'スカウト型のサービスです。ハイクラスのコンサル・IT求人が多く集まります。' },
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

        <h2 id="s8">SHIFT転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">SHIFT転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、転職エージェントを通じてご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/company/it-consultant-salary/" className="btn-outline px-8 py-3">ITコンサル年収ランキングを見る</Link>
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキング</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/future/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">フューチャー転職ガイド</Link>
            <Link href="/company/nri/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">野村総研転職ガイド</Link>
            <Link href="/company/it-consultant-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ITコンサル年収ランキング</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
