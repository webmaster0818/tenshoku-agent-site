import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { salaryYen } from "@/data/verified-salary";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  title: "東京精密への転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "東京精密（証券コード7729・ACCRETECH）への転職を有価証券報告書などの一次データで解説します。平均年間給与は8,276,412円（2026年3月期・有価証券報告書／提出会社単体1,428名・前事業年度比+5.7%）。半導体製造装置・精密測定機器メーカーの中途採用の状況と選考の考え方を解説します。",
  alternates: { canonical: "/company/tokyo-seimitsu/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "東京精密への転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "東京精密（7729・ACCRETECH）の平均年収・中途採用・選考フローを有価証券報告書ベースで解説します。",
  },
};

const faqData = [
  {
    "q": "東京精密の平均年収はいくらですか？",
    "a": "有価証券報告書によると平均年間給与は8,276,412円（約827万円・万円未満切り捨て・2026年3月期・提出会社単体）です。前事業年度比+5.7%で、賞与・基準外賃金を含みます。有価証券報告書の原本で確認した2022年3月期以降の5期では最も高い水準です。単体1,428名の全従業員平均のため、職種・年代・役職により実際のレンジは異なります。"
  },
  {
    "q": "東京精密は中途採用を行っていますか？",
    "a": "はい。2026年12月18日時点で、公式採用サイトのキャリア採用ページから募集職種一覧を確認でき、正社員の募集が65職種掲載されています。区分は技術系（半導体製造装置）27、技術系（精密測定機器）4、営業系13、管理業務21です。募集状況は時期により変動するため、最新の情報は公式採用サイトでご確認ください。"
  },
  {
    "q": "東京精密はどんな製品を作っている会社ですか？",
    "a": "半導体製造装置（ウェーハ検査に使うプローバ、ウェーハダイシング等の計測・加工装置）と精密測定機器を手がけるメーカーで、「ACCRETECH」ブランドで展開しています。持株会社ではなく事業会社です。"
  },
  {
    "q": "東京精密の転職難易度は高いですか？",
    "a": "半導体製造装置・精密測定という専門性の高い領域のため、機械・電気・計測など近接分野での実務経験を持つ方が有利とみられます。一方でキャリア採用の職種は設計・開発から製造、カスタマーエンジニア、営業、管理業務まで幅があり、募集職種と自身の経験の適合性が重要です。"
  },
  {
    "q": "東京精密の平均勤続年数・平均年齢はどのくらいですか？",
    "a": "有価証券報告書によると平均勤続年数は9.5年、平均年齢は38.5歳（2026年3月期・提出会社）です。単体従業員数は1,428名で前期比+136名と増えており、有価証券報告書には採用増と国内子会社からの事業譲受によるものと記載されています。"
  },
  {
    "q": "勤務地はどこですか？",
    "a": "本社は東京都八王子市です。公式の募集職種一覧では、八王子（本社・八王子工場）、飯能工場（埼玉県飯能市）、土浦工場（茨城県土浦市）のほか、半導体製造装置のカスタマーエンジニアは北上・東広島・熊本・土浦・長崎・大阪・八王子、精密測定機器の営業は各地の営業所の勤務として募集されています（2026年12月18日確認）。勤務地は職種ごとに異なるため、各求人の詳細でご確認ください。"
  }
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "東京精密への転職は難しい？中途採用・平均年収・選考【有価証券報告書準拠】",
  dateModified: "2026-08-03",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/tokyo-seimitsu/" },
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "東京精密" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            東京精密への転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/tokyo-seimitsu.jpg" alt="東京精密の公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">東京精密 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            東京精密（証券コード7729）は、プローバやウェーハダイシングなど半導体の計測・加工装置と精密測定機器を手がける「ACCRETECH」ブランドのメーカーです。2026年3月期の平均年間給与は前事業年度比+5.7%と伸び、2022年3月期以降の5期で最も高い水準となりました（各期の有価証券報告書の原本で確認）。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">東京精密転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">東京精密の基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">東京精密の中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">東京精密で求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">東京精密の選考フロー（一般的な流れ）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">東京精密の年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">東京精密転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">東京精密転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">東京精密転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は8,276,412円・約827万円（2026年3月期・有価証券報告書、EDINETで2026年10月24日確認）。提出会社単体1,428名の全従業員平均で、前事業年度比+5.7%です。賞与・基準外賃金を含みます。</li>
            <li>有価証券報告書の原本では2025年3月期782万円→2026年3月期827万円と伸び、2022年3月期以降の5期で最も高い水準となっています。</li>
            <li>公式採用サイトでキャリア採用を実施しています（2026年12月18日確認）。正社員の募集は65職種で、設計・開発、製造、カスタマーエンジニア、営業、管理業務の求人が掲載されています。</li>
            <li>平均年齢は38.5歳、平均勤続年数は9.5年です。単体従業員は前期比+136名（採用増と国内子会社からの事業譲受による）と拡大しています。</li>
          </ul>
        </div>

        <h2 id="s2">東京精密の基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "株式会社東京精密（ブランド名：ACCRETECH）" },
                { label: "証券コード", value: "7729" },
                { label: "本社", value: "東京都八王子市" },
                { label: "事業内容", value: "半導体製造装置（プローバ・ウェーハダイシング等の計測・加工装置）と精密測定機器の製造・販売（事業会社）" },
                { label: "平均年間給与", value: `${salaryYen("tokyo-seimitsu")}（2026年3月期・有価証券報告書／提出会社。賞与・基準外賃金を含む。前事業年度比+5.7%）` },
                { label: "決算期", value: "3月末決算（最新の有価証券報告書は第103期・2026年3月期、2026年6月19日提出）" },
                { label: "平均年齢", value: "38.5歳（同・提出会社）" },
                { label: "平均勤続年数", value: "9.5年（同・提出会社）" },
                { label: "従業員数", value: "1,428名（提出会社単体・前期比+136名。別途臨時従業員 年間平均861名）" },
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
          ※2026年3月期の数値は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YEOP.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">有価証券報告書</a>（2026年6月19日提出、EDINETで2026年10月24日確認）に基づく提出会社単体・全従業員の平均です。万円表示は万円未満を切り捨てています。推移のうち2025年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100W0K6.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第102期の有価証券報告書</a>（2025年6月20日提出・PDF 9ページ・7,828,240円・1,292名・38.9歳・10.1年）、2024年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100TQC3.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第101期の有価証券報告書</a>（2024年6月24日提出・PDF 10ページ・8,018,157円・1,200名・39.2歳・10.2年）、2023年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100R3VK.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第100期の有価証券報告書</a>（2023年6月27日提出・PDF 10ページ・7,984,646円・1,054名・39.6歳・11.1年）、2022年3月期は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100OB0T.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第99期の有価証券報告書</a>（2022年6月21日提出・PDF 10ページ・7,496,101円・992名・39.8歳・11.1年）の「提出会社の状況」の原本（EDINETで2026年12月2日確認）に基づきます。有価証券報告書の注記により、従業員数（1,428名、臨時従業員861名は外数）は就業人員数で、平均年間給与は賞与及び基準外賃金を含みます。職種・年代・役職により実際の年収は異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">東京精密の中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">東京精密は<a href="https://www.accretech.com/jp/recruit/career/index.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">公式キャリア採用ページ</a>でキャリア採用（中途採用）を実施しており、<a href="https://js02.jposting.net/accretech/u/joblist01/job.phtml" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">募集職種一覧</a>から求人ごとに応募できます。</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>正社員の募集は65職種です。内訳は技術系（半導体製造装置）27、技術系（精密測定機器）4、営業系13、管理業務21です。ほかに期間社員1職種・時間制社員1職種の募集があります。</li>
            <li>技術系（半導体製造装置）には、メカ設計・電気設計・ソフトウェア開発・アプリケーションエンジニア・ブレードエンジニア・組立・カスタマーエンジニアなどの求人があります。</li>
            <li>勤務地は八王子（本社・八王子工場）、飯能工場、土浦工場が中心で、カスタマーエンジニアは北上・東広島・熊本・土浦・長崎・大阪・八王子、営業は各地の営業所で募集されています。</li>
            <li>待遇は職種ごとに異なると案内されています。一例として「半導体製造装置向け先行技術開発ソフトウェアエンジニア」の求人には、給与は経験・能力・前職給与等を考慮して決定、給与改定年1回・賞与年2回、住宅手当・家族手当、年間休日127日（完全週休2日制・土日祝）と記載されています。</li>
            <li>キャリア採用ページには「新たな創造価値にチャレンジしたい方を求めています。」というメッセージが掲載されています。</li>
            <li>※2026年12月18日に公式キャリア採用ページと募集職種一覧で確認しました。募集状況は変動するため、最新の情報は公式サイトでご確認ください。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-4">20代・第二新卒で東京精密のような大手企業を目指す場合は、<FelmatTextLink slug="agent-navi" text="転職AGENT Navi(PR)" />などの若手特化型の転職エージェントで、求人の紹介と応募書類の添削を受ける方法があります。</p>
        </div>

        <h2 id="s4">東京精密で求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "装置・計測分野の専門性", desc: "プローバ・ダイシング装置や精密測定機器を扱うため、機械・電気・計測など近接分野での実務経験が中核職種で評価されるとみられます。" },
            { title: "新しい価値への挑戦", desc: "公式キャリア採用ページで「新たな創造価値にチャレンジしたい方を求めています」と案内されており、新しい技術や役割に取り組む姿勢との相性が問われます。" },
            { title: "品質・精度へのこだわり", desc: "半導体ウェーハの検査・加工や精密測定というミクロン単位の世界を支える事業のため、品質と精度に対する誠実な姿勢が重視されます。" },
            { title: "現場・顧客と向き合う力", desc: "カスタマーエンジニアをはじめ顧客の製造現場と接する職種が多く、現場での課題解決力とコミュニケーション力が活きます。" }
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="agent-navi" heading="20代・第二新卒の転職サポート(無料)" />

        <h2 id="s5">東京精密の選考フロー（一般的な流れ）</h2>
        <p className="text-sm text-text-muted mb-4">※以下は中途採用における一般的な選考の流れの一例です。職種・時期により異なります。詳細は公式採用サイトでご確認ください。</p>
        <div className="space-y-5 mb-8">
          {[
            { step: 1, title: "書類選考", desc: "履歴書・職務経歴書を提出します。応募職種で求められる経験・スキルとの適合性が確認されます。" },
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

        <h2 id="s6">東京精密の年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>8,276,412円（2026年3月期）は提出会社単体・全従業員1,428名の平均です。職種（開発・製造・カスタマーエンジニア・営業・管理）により実際の水準は異なります。</li>
            <li>賞与・基準外賃金を含む数値で、前事業年度比+5.7%です。業績等により変動する可能性があります。</li>
            <li>各期の有価証券報告書の原本では2022年3月期749万円→2023年3月期798万円→2024年3月期801万円→2025年3月期782万円→2026年3月期827万円と推移しており、2026年3月期はこの5期で最も高い値です。</li>
            <li>公式の求人詳細では、給与は経験・能力・前職給与等を考慮して決定すると案内されており（2026年12月18日確認）、中途入社時の提示額は個別に確認する必要があります。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-3">正確な想定年収は、転職エージェントを通じてポジションごとのレンジを確認することをおすすめします。</p>
        </div>

        <h2 id="s7">東京精密転職で活用したい転職エージェント</h2>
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

        <h2 id="s8">東京精密転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">東京精密転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、転職エージェントを通じてご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/semiconductor-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">半導体業界の年収ランキング</Link>
            <Link href="/company/maker-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">メーカー年収ランキング</Link>
            <Link href="/company/disco/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ディスコ転職ガイド</Link>
            <Link href="/company/advantest/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">アドバンテスト転職ガイド</Link>
            <Link href="/company/screen-hd/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">SCREENホールディングス転職ガイド</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
