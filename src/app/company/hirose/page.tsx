import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  title: "ヒロセ電機への転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "ヒロセ電機（証券コード6806）への転職を有価証券報告書などの一次データで解説します。平均年間給与は847万円（2026年3月期・有価証券報告書／提出会社）。中途採用（キャリア採用）の状況、求められる人材、選考の考え方をまとめました。",
  alternates: { canonical: "/company/hirose/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ヒロセ電機への転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "ヒロセ電機（6806）の平均年収・中途採用・選考の考え方を有価証券報告書ベースで解説します。",
  },
};

const faqData = [
  {
    "q": "ヒロセ電機の平均年収はいくらですか？",
    "a": "2026年3月期の有価証券報告書（2026年6月24日提出、EDINETで2026年10月20日確認）によると、平均年間給与は8,474千円（約847万円・提出会社単体）です。単体1,039名の全従業員平均であり、職種・年代・役職により実際の年収は異なります。"
  },
  {
    "q": "ヒロセ電機は中途採用を行っていますか？",
    "a": "行っています。2026年12月19日時点で、ヒロセ電機グループの採用サイトには新卒採用と並んで「キャリア採用エントリー」の窓口が常設されており、確認時点でコネクタ設計開発・生産技術・製造技術・ITエンジニアの12件の求人が掲載されていました。最新の募集状況は公式採用サイトでご確認ください。"
  },
  {
    "q": "ヒロセ電機の中途採用ではどんな職種が募集されていますか？",
    "a": "2026年12月19日にキャリア採用エントリーページで確認できた求人は12件で、コネクタの設計開発エンジニア（産機・車載・民生向け、通信サーバー向け高速伝送・高周波）、生産技術エンジニア4件（車載・民生・高速伝送コネクタ向け、新規ビジネスの工程設計）、新分野向けコネクタエンジニア（シリコンフォトニクス関連）、金型設計・プレス・組立・成形立ち上げ技術者、グループ会社（東北ヒロセ電機・一関ヒロセ電機）の製造技術職3件、社内システム（SAP担当）でした。営業職・管理部門の求人は掲載されていませんでした。募集内容は変動するため、最新情報は公式採用サイトでご確認ください。"
  },
  {
    "q": "ヒロセ電機の平均勤続年数・平均年齢はどのくらいですか？",
    "a": "有価証券報告書によると平均勤続年数は13.1年、平均年齢は40.7歳（2026年3月期・提出会社）です。"
  },
  {
    "q": "ヒロセ電機の従業員数はどのくらいですか？",
    "a": "有価証券報告書によると提出会社単体1,039名（2026年3月期）です。公式サイトの会社概要では連結5,110人（2026年3月末現在）と記載されています。"
  },
  {
    "q": "ヒロセ電機の本社はどこですか？",
    "a": "本社は神奈川県横浜市都筑区中川中央二丁目6番3号です（公式サイト会社概要・2026年12月19日確認）。菊名事業所（横浜市港北区）、東北アドバンスト・テクノロジーセンター（盛岡市）、五反田事務所（東京都品川区）などの拠点があり、応募ポジションにより勤務地は異なります。"
  }
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "ヒロセ電機への転職は難しい？中途採用・平均年収・選考【有価証券報告書準拠】",
  dateModified: "2026-12-19",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/hirose/" },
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "ヒロセ電機" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ヒロセ電機への転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/hirose.jpg" alt="ヒロセ電機の公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">ヒロセ電機 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            ヒロセ電機（証券コード6806）は、公式サイトの会社概要によると、コンピュータ・通信機器・民生機器・制御機器・自動車等向けの各種高性能コネクタの製造販売を営業品目とする横浜本社のコネクタメーカーです（1937年創業）。
            本記事では、有価証券報告書（EDINETで2026年10月20日確認）などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">ヒロセ電機転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">ヒロセ電機の基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">ヒロセ電機の中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">ヒロセ電機で求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">ヒロセ電機の選考フロー（一般的な流れ）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">ヒロセ電機の年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">ヒロセ電機転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">ヒロセ電機転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">ヒロセ電機転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は847万円（8,474千円、2026年3月期・有価証券報告書、EDINETで2026年10月20日確認）。提出会社単体1,039名の全従業員平均です。</li>
            <li>平均年齢は40.7歳、平均勤続年数は13.1年です（同・提出会社）。</li>
            <li>グループ採用サイトに「キャリア採用エントリー」の窓口が常設されており、2026年12月19日確認時点で12件の求人が掲載されていました。12件ともコネクタ設計開発・生産技術・製造技術・社内システムの技術系です。</li>
            <li>本社は横浜市都筑区にあり、菊名事業所（横浜市）・東北アドバンスト・テクノロジーセンター（盛岡市）・五反田事務所（東京都）のほか、関西支店と刈谷・宇都宮・広島の営業所があります（公式サイト会社概要）。グループ会社の求人は東北ヒロセ電機（岩手県宮古市）・一関ヒロセ電機（岩手県一関市）の勤務です。</li>
          </ul>
        </div>

        <h2 id="s2">ヒロセ電機の基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "ヒロセ電機株式会社" },
                { label: "証券コード", value: "6806" },
                { label: "本社", value: "神奈川県横浜市都筑区中川中央二丁目6番3号" },
                { label: "事業内容", value: "コンピュータ、周辺機器、端末機器、移動・有線・無線通信機器、事務機器、民生機器、制御機器、自動車等の各種高性能コネクタ製造販売（公式サイト会社概要より）" },
                { label: "平均年間給与", value: "847万円（8,474千円、2026年3月期・有価証券報告書／提出会社）" },
                { label: "平均年齢", value: "40.7歳（同・提出会社）" },
                { label: "平均勤続年数", value: "13.1年（同・提出会社）" },
                { label: "従業員数", value: "1,039名（提出会社単体・2026年3月期の有価証券報告書）／連結5,110人（2026年3月末現在・公式サイト会社概要）" },
                { label: "決算期", value: "3月末決算" },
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
          ※数値は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YJDW.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">有価証券報告書</a>（2026年3月期・提出会社、2026年6月24日提出、EDINETで2026年10月20日確認）に基づく単体・全従業員の平均です。有価証券報告書の注記のとおり、賞与及び基準外賃金を含みます。職種・年代・役職により実際の年収は異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">ヒロセ電機の中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">2026年12月19日時点で、<a href="https://www.hirose-recruitment.jp/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">ヒロセ電機グループ採用サイト</a>には新卒採用と並んで「キャリア採用エントリー」の窓口が常設されており、採用管理システム上でグループの求人一覧が公開されています。</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>確認時点のキャリア採用求人は12件です。コネクタ設計開発（産機・車載・民生向け、高速伝送・高周波、シリコンフォトニクス関連の新分野）、生産技術（4件）、金型設計・プレス・組立・成形立ち上げ、ITエンジニア（社内システム・SAP担当）が掲載されていました。2026年8月12日の確認時に掲載されていた海外工場管理部門マネージャー候補・国内営業の求人は、12月19日時点では掲載されていませんでした。</li>
            <li>技術系の求人が中心で、コネクタという製品領域に紐づく専門職種の募集が多くなっています。</li>
            <li>グループの東北ヒロセ電機（設備・金型設計製作、部品加工等）の求人も同じ窓口に掲載されています。</li>
            <li>採用窓口はヒロセ電機グループ採用担当（人事総務部）です。</li>
            <li>※2026年12月19日に公式採用サイトおよびキャリア採用エントリーページで確認しました。募集状況は変動するため、最新情報は公式サイトでご確認ください。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-4">20代・第二新卒でヒロセ電機のような大手企業を目指す場合は、<FelmatTextLink slug="agent-navi" text="転職AGENT Navi(PR)" />などの若手特化エージェントで、求人の紹介と応募書類の添削を受ける方法があります。</p>
        </div>

        <h2 id="s4">ヒロセ電機で求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "コネクタ・精密部品の専門性", desc: "産機・車載・民生・通信サーバー向けコネクタの設計開発求人が中心のため、精密部品や電気・機械設計の実務経験が評価されやすい構成です。" },
            { title: "生産技術・金型の実装力", desc: "量産設備設計・工程設計、精密プレス金型・成形金型の設計組立など、モノづくりの現場を支える職種の募集が確認できます。" },
            { title: "高速伝送・高周波などの先端領域", desc: "通信サーバー向け高速伝送コネクタや高周波（同軸）コネクタ、光アクティブコネクタなど先端領域の求人が掲載されています。" },
            { title: "グローバルに動ける素養", desc: "海外工場（マレーシア・インドネシア・韓国・中国）の管理部門マネージャー候補の募集もあり、海外拠点と連携できる人材が求められています。" }
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="agent-navi" heading="20代・第二新卒の転職サポート(無料)" />

        <h2 id="s5">ヒロセ電機の選考フロー（一般的な流れ）</h2>
        <p className="text-sm text-text-muted mb-4">※キャリア採用は採用サイトのエントリー窓口から求人ごとに応募する形式です。応募後の詳細な選考ステップは公式に一律の記載が確認できなかったため、以下は中途採用における一般的な流れの一例です。職種・時期により異なります。</p>
        <div className="space-y-5 mb-8">
          {[
            { step: 1, title: "キャリア採用エントリー", desc: "採用サイトのキャリア採用エントリーから、希望する求人に応募します。" },
            { step: 2, title: "書類選考", desc: "履歴書・職務経歴書をもとに、応募職種で求められる経験・スキルとの適合性が確認されます。" },
            { step: 3, title: "面接（複数回）", desc: "現場部門や人事との面接で、実務経験・専門スキル・応募動機が確認されます。" },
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

        <h2 id="s6">ヒロセ電機の年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>847万円（2026年3月期）は提出会社単体・全従業員1,039名の平均であり、職種・年代・役職で実際の水準は異なります。</li>
            <li>出典は2026年3月期の有価証券報告書（2026年6月24日提出、EDINETで2026年10月20日確認）です。</li>
            <li>平均年齢40.7歳・平均勤続13.1年という構成の中での平均値である点にもご留意ください。</li>
            <li>中途入社時の提示額はポジション・経験により異なるため、エージェント経由での確認が有効です。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-3">正確な想定年収は、転職エージェントを通じてポジションごとのレンジをご確認ください。</p>
        </div>

        <h2 id="s7">ヒロセ電機転職で活用したい転職エージェント</h2>
        <p className="text-sm text-text-muted mb-4">公式のキャリア採用窓口に加えて、非公開求人も含めて情報を広く集めるため、複数の転職エージェントへの登録が有効です。</p>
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

        <h2 id="s8">ヒロセ電機転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">ヒロセ電機転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、転職エージェントを通じてご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/maker-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">メーカー年収ランキング</Link>
            <Link href="/company/taiyo-yuden/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">太陽誘電転職ガイド</Link>
            <Link href="/company/murata/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">村田製作所転職ガイド</Link>
            <Link href="/company/rohm/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ローム転職ガイド</Link>
            <Link href="/company/keyence/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">キーエンス転職ガイド</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
