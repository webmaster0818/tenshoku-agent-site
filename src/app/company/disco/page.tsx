import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";

export const metadata: Metadata = {
  title: "ディスコへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
  description:
    "ディスコ（証券コード6146）への転職を有価証券報告書などの一次データで解説します。平均年間給与は1,879万円（2026年3月期・有価証券報告書／提出会社）。中途採用の状況、求められる人材、選考フロー、年収の考え方をまとめています。",
  alternates: { canonical: "/company/disco/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ディスコへの転職は難しい？中途採用・平均年収・選考を解説【2026年】",
    description: "ディスコ（6146）の平均年収・中途採用・選考フローを有価証券報告書ベースで解説します。",
  },
};

const faqData = [
  {
    "q": "ディスコの平均年収はいくらですか？",
    "a": "有価証券報告書によると平均年間給与は18,795,641円（約1,879万円・2026年3月期・提出会社単体）です。対前事業年度増減率は+12.4%でした。この数値は単体3,687名の全従業員平均で、賞与及び基準外賃金を含みます。職種・年代・役職により実際のレンジは異なります。"
  },
  {
    "q": "ディスコの年収はなぜ高いのですか？",
    "a": "有価証券報告書で確認できる範囲では、平均年間給与は賞与及び基準外賃金を含む数値であり、同社は独自の社内管理会計「個人Will会計」を運用し、有価証券報告書に「個人Will会計上の収支は自身の賞与に反映されます」と記載されています。つまり賞与が個人の成果に連動する仕組みで、業績や個人の成果により支給水準は変動し得ます。直近5年の平均年間給与は、各期の有価証券報告書の原本で1,140万円（2022年3月期）から1,879万円（2026年3月期）へ推移しています（EDINETで2026年12月12日確認）。"
  },
  {
    "q": "ディスコは中途採用を行っていますか？",
    "a": "はい。2026年12月18日時点で、公式採用サイトにキャリア採用の求人情報ページとキャリア採用専用エントリーページがあり、技術系・営業系・IT系・管理系の幅広い職種が掲載されています。募集状況は時期により変動するため、最新情報は公式採用サイトでご確認ください。"
  },
  {
    "q": "ディスコの転職難易度は高いですか？",
    "a": "報酬水準の高さから注目度が高く、精密加工装置や近接領域での専門経験を持つ経験者採用が中心です。募集職種と自身の経験の適合性が重要になります。"
  },
  {
    "q": "ディスコの平均勤続年数・平均年齢はどのくらいですか？",
    "a": "有価証券報告書によると平均勤続年数は10.6年、平均年齢は37.2歳（2026年3月期・提出会社）です。"
  },
  {
    "q": "ディスコの本社はどこですか？",
    "a": "本社は東京都大田区大森北二丁目13番11号です。応募ポジションにより勤務地は異なります。"
  }
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "ディスコへの転職は難しい？中途採用・平均年収・選考【有価証券報告書準拠】",
  dateModified: "2026-12-12",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/company/disco/" },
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
      <Breadcrumb items={[{ name: "企業別転職ガイド", href: "/company/" }, { name: "ディスコ" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ディスコへの転職は難しい？中途採用・平均年収・選考を解説【2026年】
          </h1>
        <figure className="mb-2 overflow-hidden rounded-2xl border border-border">
          <img src="/company-ss/disco.jpg" alt="ディスコの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-text-muted mb-6">ディスコ 公式サイトのスクリーンショット(2026年9月16日取得)。最新の情報は公式サイトをご確認ください。</p>
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-text-secondary leading-relaxed">
            ディスコ（証券コード6146）は、半導体製造装置（ダイサ・グラインダ等の精密加工装置）と精密加工ツールの製造・販売を手がけるメーカーです。有価証券報告書ベースの平均年間給与は上場メーカーの中でも際立って高い水準にあります。
            本記事では、有価証券報告書などの公開一次データをもとに、平均年収・中途採用の状況・選考の考え方を客観的に整理します。
          </p>
        </div>
        <nav id="auto-toc" className="mb-10 rounded-2xl border border-border bg-warm-gray/60 p-5 sm:p-6">
          <p className="font-bold text-navy mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal hover:underline">ディスコ転職の要点</a></li>
            <li><a href="#s2" className="text-teal hover:underline">ディスコの基本データ（有価証券報告書）</a></li>
            <li><a href="#s3" className="text-teal hover:underline">ディスコの中途採用の状況</a></li>
            <li><a href="#s4" className="text-teal hover:underline">ディスコで求められる人材</a></li>
            <li><a href="#s5" className="text-teal hover:underline">ディスコの選考フロー（一般的な流れ）</a></li>
            <li><a href="#s6" className="text-teal hover:underline">ディスコの年収の考え方</a></li>
            <li><a href="#s7" className="text-teal hover:underline">ディスコ転職で活用したい転職エージェント</a></li>
            <li><a href="#s8" className="text-teal hover:underline">ディスコ転職 よくある質問</a></li>
          </ol>
        </nav>

        <h2 id="s1">ディスコ転職の要点</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>平均年間給与は18,795,641円・約1,879万円（2026年3月期・有価証券報告書）。提出会社単体3,687名の全従業員平均で、対前事業年度増減率は+12.4%です。</li>
            <li>この平均は賞与及び基準外賃金を含む数値です。有価証券報告書には独自の社内管理会計「個人Will会計」について「個人Will会計上の収支は自身の賞与に反映されます」と記載があり、賞与が個人の成果に連動する仕組みです。</li>
            <li>公式採用サイトでキャリア採用を実施しています（2026年12月18日確認）。技術系・営業系・IT系・管理系の幅広い職種を掲載し、従業員の年収実績を「年収分布図」として開示しています。</li>
            <li>平均年齢は37.2歳、平均勤続年数は10.6年です。半導体製造装置（切断・研削・研磨）の単一セグメントに集中する事業会社です。</li>
          </ul>
        </div>

        <h2 id="s2">ディスコの基本データ（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {[
                { label: "社名", value: "株式会社ディスコ" },
                { label: "証券コード", value: "6146" },
                { label: "本社", value: "東京都大田区大森北二丁目13番11号" },
                { label: "事業内容", value: "半導体製造装置（ダイサ・グラインダ等の精密加工装置）と精密加工ツールの製造・販売（単一セグメントの事業会社）" },
                { label: "平均年間給与", value: "18,795,641円（2026年3月期・有価証券報告書／提出会社。賞与及び基準外賃金を含む）" },
                { label: "決算期", value: "3月末決算（最新の有価証券報告書は第87期・2026年3月期、2026年6月16日提出）" },
                { label: "平均年齢", value: "37.2歳（同・提出会社）" },
                { label: "平均勤続年数", value: "10.6年（同・提出会社）" },
                { label: "従業員数", value: "3,687名（提出会社単体・臨時従業員 年平均1,814名を外数）" },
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
          ※2026年3月期の数値は<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YC6I.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">有価証券報告書</a>（2026年6月16日提出、EDINETで2026年10月23日確認）に基づく提出会社単体・全従業員の平均です。万円表示は万円未満を切り捨てています。2025年3月期以前の推移は、2025年3月期が<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100W0JY.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第86期の有価証券報告書</a>（2025年6月24日提出・PDF 7ページ・16,718,921円・3,486名・37.3歳・10.7年）、2024年3月期が<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100TNLG.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第85期</a>（2024年6月21日提出・PDF 7ページ・15,071,169円・3,272名・37.0歳・10.6年）、2023年3月期が<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100R389.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第84期</a>（2023年6月29日提出・PDF 7ページ・13,296,215円・3,093名・37.6歳・11.1年）、2022年3月期が<a href="https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100OJ7R.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第83期</a>（2022年6月29日提出・PDF 7ページ・11,409,726円・2,954名・37.7歳・11.3年）の「提出会社の状況」の原本（EDINETで2026年12月12日確認）によります。職種・年代・役職により実際の年収は異なります。最新情報は公式IR・有価証券報告書でご確認ください。
        </p>

        <h2 id="s3">ディスコの中途採用の状況</h2>
        <div className="glass-card p-6 mb-8">
          <p className="text-sm text-text-secondary mb-4">ディスコは<a href="https://www.disco.co.jp/recruit/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">公式採用サイト</a>でキャリア採用（中途採用）を実施しており、<a href="https://www.disco.co.jp/recruit/information/kyujin/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">求人情報ページ</a>から募集中の職種を確認できます。キャリア採用専用のエントリーページも用意されています。</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>技術系（公式表記）：メカエンジニア／電気設計エンジニア／ソフト開発エンジニア（組み込み系）／プロセス開発エンジニア／化学・材料開発エンジニア／光学設計エンジニア などの募集があります。</li>
            <li>営業・サポート系は国内営業／海外営業／カスタマーエンジニア、IT系はWeb・iOSアプリケーション開発／インフラエンジニア／システムエンジニアが掲載されています。</li>
            <li>管理系：経理・財務・管理会計／法務・知財／広報・IR／品質保証・品質管理／建築・施設管理 などの募集があります。応募区分は正社員のほか、準社員（契約社員）・パートの掲載もあります。</li>
            <li>公式採用サイトでは「入社に際して重要な検討材料である収入に関して、当社従業員の年収実績を開示します」として年収分布図を公開しています。</li>
            <li>※2026年12月18日に公式採用サイトで確認した内容です。募集状況は変動するため、最新情報は公式サイトでご確認ください。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-4">20代・第二新卒でディスコのような大手企業を目指す場合は、<FelmatTextLink slug="agent-navi" text="転職AGENT Navi(PR)" />などの若手特化エージェントで、求人の紹介と応募書類の添削を受ける方法があります。</p>
        </div>

        <h2 id="s4">ディスコで求められる人材</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: "精密加工・装置分野の専門性", desc: "ダイサ・グラインダ等の精密加工装置を扱うため、機械・電気・ソフト・プロセスなど装置関連の専門経験が中核職種で評価されます。" },
            { title: "自律的に考え動く姿勢", desc: "有価証券報告書にも記載のある独自の社内管理会計「個人Will会計」を運用する企業のため、自分の意思で仕事を選び成果を出す働き方との相性が問われます。" },
            { title: "グローバル対応力", desc: "半導体産業は顧客・サプライチェーンともに世界規模のため、海外顧客や海外拠点と協働する力が活きます。" },
            { title: "品質・精度へのこだわり", desc: "半導体の切断・研削・研磨というミクロン単位の加工を支える事業のため、品質と精度に対する誠実な姿勢が重視されます。" }
          ].map((point) => (
            <div key={point.title} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-2">{point.title}</h3>
              <p className="text-sm text-text-secondary">{point.desc}</p>
            </div>
          ))}
        </div>

        <FelmatCta slug="agent-navi" heading="20代・第二新卒の転職サポート(無料)" />

        <h2 id="s5">ディスコの選考フロー（一般的な流れ）</h2>
        <p className="text-sm text-text-muted mb-4">※以下は中途採用における一般的な選考の流れの一例です。職種・時期により異なります。詳細は公式採用サイトでご確認ください。</p>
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

        <h2 id="s6">ディスコの年収の考え方</h2>
        <div className="glass-card p-6 mb-8">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>18,795,641円（2026年3月期）は提出会社単体・全従業員3,687名の平均です。職種・役職・個人により実際の水準は異なります。</li>
            <li>有価証券報告書の注記のとおり、賞与及び基準外賃金を含む数値です。賞与には「個人Will会計上の収支」が反映されると有価証券報告書に記載があり、業績や個人の成果により変動する可能性があります。</li>
            <li>各期の有価証券報告書の原本では2022年3月期1,140万円→2023年3月期1,329万円→2024年3月期1,507万円→2025年3月期1,671万円→2026年3月期1,879万円と推移しています。</li>
            <li>中途入社時の提示額はポジション・経験により異なるため、公式の年収分布図や転職エージェント経由での確認が有効です。</li>
          </ul>
          <p className="text-sm text-text-secondary mt-3">正確な想定年収は、転職エージェントを通じてポジションごとのレンジを確認することをおすすめします。</p>
        </div>

        <h2 id="s7">ディスコ転職で活用したい転職エージェント</h2>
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

        <h2 id="s8">ディスコ転職 よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <div className="bg-navy rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-extrabold text-white mb-3 border-none pb-0 mt-0">ディスコ転職を成功させるために</h2>
          <p className="text-white/70 text-sm mb-6">ポジションごとの詳細は、転職エージェントを通じてご確認ください。</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-accent px-8 py-3">転職エージェントおすすめランキングを見る</Link>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/company/maker-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">メーカー年収ランキング</Link>
            <Link href="/company/semiconductor-salary/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">半導体年収ランキング</Link>
            <Link href="/company/tokyo-electron/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">東京エレクトロン転職ガイド</Link>
            <Link href="/company/advantest/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">アドバンテスト転職ガイド</Link>
            <Link href="/company/lasertec/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">レーザーテック転職ガイド</Link>
            <Link href="/company/keyence/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">キーエンス転職ガイド</Link>
            <Link href="/company/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">企業別転職ガイド一覧</Link>
          </div>
        </div>
      </article>
    </>
  );
}
