import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/review/direct-type/" },
  title: "ダイレクトタイプ（Direct type）の評判は？掲載求人432件を集計、提示年収の下限の中央値465万円・東京23区が86%【2026年12月】",
  description:
    "ITエンジニア向けスカウト型転職サービス「Direct type（ダイレクトタイプ）」の評判を確かめるために、公式サイトの掲載求人432件を職種・年収・勤務地・使用技術別に集計しました。面接確約スカウトの仕組みとApp Storeの評価も確認しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ダイレクトタイプ（Direct type）の評判は？掲載求人432件を集計",
    description: "公式サイトの求人を全件集計し、スカウトの仕組みと利用前の注意点をまとめています。",
  },
};

const CHECKED = "2026年12月26日";
const N = 432;
const link = "text-teal font-bold hover:underline";

function Table({ head, rows, align }: { head: string[]; rows: ReactNode[][]; align: string }) {
  const c = (i: number) => (align[i] === "r" ? " text-right whitespace-nowrap" : " text-left");
  return (
    <div className="overflow-x-auto mb-4">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-navy text-white">
            {head.map((h, i) => (
              <th key={h} className={`p-3${c(i)}${i === 0 ? " rounded-tl-lg min-w-[8rem]" : ""}${i === head.length - 1 ? " rounded-tr-lg" : ""}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, j) => (
            <tr key={j} className="border-b border-gray-100">
              {r.map((x, i) => (
                <td key={i} className={`p-3${c(i)}${i === 0 ? " font-bold text-navy" : ""}`}>{x}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Direct type 求人ページの「職種」欄（掲載中432件・当サイト集計）
const JOBS: [string, number][] = [
  ["バックエンドエンジニア", 121],
  ["システムエンジニア", 71],
  ["プロジェクトマネージャー", 35],
  ["サーバ設計・構築", 30],
  ["プロジェクトリーダー", 27],
  ["ネットワーク設計・構築", 25],
  ["クラウドエンジニア", 25],
  ["フルスタックエンジニア", 23],
  ["QAエンジニア", 13],
  ["フロントエンドエンジニア", 8],
  ["組込みエンジニア", 8],
  ["AI・機械学習・NLPエンジニア", 7],
];
// 「年収」欄の下限（当サイト集計）
const LOW: [string, number][] = [
  ["300万円台", 51],
  ["400万円台", 173],
  ["500万円台", 117],
  ["600万円台", 58],
  ["700万円以上", 33],
];
// 「勤務地」欄に含まれる地域（1求人に複数の勤務地あり）
const LOC: [string, number][] = [
  ["東京23区", 372],
  ["大阪市", 105],
  ["愛知県", 77],
  ["福岡県", 70],
  ["北海道", 47],
];
// 「使用技術」欄に記載のある技術（1求人に複数記載あり）
const TECH: [string, number][] = [
  ["AWS", 310],
  ["Java", 263],
  ["Python", 262],
  ["Azure", 247],
  ["C#", 227],
  ["JavaScript", 204],
  ["React", 175],
  ["PHP", 174],
  ["TypeScript", 173],
  ["Ruby", 160],
  ["Vue.js", 153],
  ["Go", 130],
  ["Kotlin", 117],
  ["Swift", 96],
];

const pct = (x: number) => `${((x / N) * 100).toFixed(1)}%`;

const faq = [
  { q: "ダイレクトタイプ（Direct type）の評判はどうですか？", a: "当サイトでは、出典を確認できない口コミや評価点は掲載していません。iOSアプリ「Direct type」のApp Storeの評価は4.3（764件、2026年12月26日時点）です。公式サイトの求人432件を当サイトで集計すると、正社員が93.8%、提示年収の下限の中央値は465万円でした。" },
  { q: "Direct typeは無料ですか？", a: "公式サイトのよくある質問で「すべて無料でご利用いただけます」としており、スカウトの受信・応募・カジュアル面談に費用はかかりません。求人企業からの掲載料で運営されています。" },
  { q: "面接確約スカウトとは何ですか？", a: "書類選考なしで面接に進めるスカウトです。公式サイトは、万一面接が実施されなかった場合はカスタマーサポートの窓口に連絡できると案内しています。" },
  { q: "Direct typeを使っていることは今の勤務先に知られますか？", a: "企業ブロック設定で、現在の勤務先や情報を公開したくない企業を指定すると、その企業はスカウト検索の対象外になり、登録情報を閲覧できなくなります（対象はDirect typeに掲載実績のある企業）。応募前は、氏名・市区町村以下の住所・電話番号・メールアドレスは企業に公開されません。" },
  { q: "Direct typeでキャリア相談や面接対策は受けられますか？", a: "受けられません。公式サイトの解説ページに「キャリア相談・書類添削・面接対策は提供していません」と書かれています。相談したい場合は、同じ運営会社のtype転職エージェントなど、エージェント型のサービスを併用してください。" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "Direct type 公式サイト（機能・よくある質問）", url: "https://directtype.jp/" },
  { label: "Direct type（ダイレクトタイプ）とは？仕組み・対象職種・年収UP実績を公式解説", url: "https://directtype.jp/st/about" },
  { label: "Direct type 求人のサイトマップ（求人ページ439件）", url: "https://directtype.jp/sitemap_job.xml" },
  { label: "App Store「ITエンジニア目線の転職アプリ Direct type」", url: "https://apps.apple.com/jp/app/id1525688066" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "転職サービス解説", href: "/review/" }, { name: "ダイレクトタイプの評判" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">ダイレクトタイプ（Direct type）の評判は？掲載求人432件を集計、提示年収の下限の中央値465万円・東京23区が86%</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "465万円", l: "提示年収の下限の中央値（432件）" },
              { v: "800万円", l: "提示年収の上限の中央値（上限記載の420件）" },
              { v: "86.1%", l: "勤務地に東京23区を含む求人" },
              { v: "4.3", l: "App Storeの評価（764件・2026年12月26日）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">Direct type（ダイレクトタイプ）は、転職サイト「type」を運営する株式会社キャリアデザインセンターが2020年8月に始めた<strong>ITエンジニア向けのスカウト型転職サービス</strong>です。経験技術や希望条件を登録すると企業からスカウトが届き、<strong>書類選考なしで面接に進める「面接確約スカウト」</strong>と、選考前に話を聞ける「カジュアル面談OKのスカウト」があります。キャリア相談や面接対策はなく、自分で判断して進めるサービスです。</p>
          <p className="text-xs text-text-muted mt-3">公式サイトの求人サイトマップに載っていた439件を{CHECKED}に1件ずつ取得し、掲載中の432件（掲載終了7件を除く）を当サイトで集計しました。出典を確認できない口コミ・評価点は掲載していません。</p>
        </div>

        <h2>Direct typeの基本データ</h2>
        <Table
          head={["項目", "内容"]}
          align="ll"
          rows={[
            ["運営会社", "株式会社キャリアデザインセンター（転職サイト「type」を1994年から運営）"],
            ["サービス開始", "2020年8月"],
            ["サービス種別", "ITエンジニア特化のスカウト型転職サービス（Web版・iOSアプリ）"],
            ["利用料金", "無料（スカウトの受信・応募・カジュアル面談とも費用なし）"],
            ["公式が示す求人数", "1,600件以上"],
            ["公式が示す年収アップ率", "121%（同社調べ・転職前年収を100%としたときの転職後年収の平均）"],
            ["提供していないこと", "キャリア相談・書類添削・面接対策"],
            ["身バレ対策", "企業ブロック設定、応募前は氏名・連絡先を非公開"],
          ]}
        />
        <p className="text-xs text-text-muted mb-10">※Direct type公式サイト・公式解説ページ（{CHECKED}確認）。公式は求人数を「1,600件以上」と表示していますが、求人のサイトマップに載っていたのは439件で、この記事の集計はその範囲に限られます。</p>

        <h2>職種別の求人数</h2>
        <Table head={["職種", "求人数", "割合"]} align="lrr" rows={JOBS.map(([a, c]) => [a, `${c}件`, pct(c)])} />
        <p className="text-xs text-text-muted mb-4">※各求人ページの「職種」欄を当サイトで集計（掲載中432件、{CHECKED}取得）。上位12職種のみ掲載しています。</p>
        <p className="mb-10">
          バックエンドエンジニアが121件（28.0%）で最も多く、システムエンジニア、プロジェクトマネージャー・リーダーが続きます。フロントエンドエンジニアは8件、AI・機械学習・NLPエンジニアは7件と少なめでした。雇用形態は正社員が405件（93.8%）、契約社員15件、業務委託12件です。
        </p>

        <h2>提示年収の分布</h2>
        <Table head={["年収欄の下限", "求人数", "割合"]} align="lrr" rows={LOW.map(([a, c]) => [a, `${c}件`, pct(c)])} />
        <p className="text-xs text-text-muted mb-4">※各求人ページの「年収」欄（例：400〜800万円）の下限を当サイトで集計。300万円未満の求人はありませんでした。</p>
        <p className="mb-10">
          年収欄の下限の中央値は465万円、平均は491万円です。上限が書かれている420件では、上限の中央値は800万円で、上限が1,000万円以上の求人が103件ありました。
          下限と上限の幅が大きい求人が多く、実際の提示額は経験によって決まります。スカウトを受けたら、求人ページの「想定給与」欄で固定残業代の有無と金額も確認してください。
        </p>

        <h2>勤務地と使用技術</h2>
        <Table head={["勤務地欄に含まれる地域", "求人数", "割合"]} align="lrr" rows={LOC.map(([a, c]) => [a, `${c}件`, pct(c)])} />
        <p className="text-xs text-text-muted mb-4">※1つの求人に複数の勤務地が書かれている場合があるため、合計は432件を超えます。</p>
        <Table head={["使用技術欄に記載のある技術", "求人数", "割合"]} align="lrr" rows={TECH.map(([a, c]) => [a, `${c}件`, pct(c)])} />
        <p className="text-xs text-text-muted mb-4">※各求人ページの「使用技術」欄を当サイトで集計。1つの求人に多数の技術が書かれている場合があります。使用技術の記載がない求人は42件でした。</p>
        <p className="mb-10">
          勤務地に東京23区を含む求人は372件（86.1%）で、大阪市105件、愛知県77件、福岡県70件と続きます。公式サイトも「求人は首都圏が中心」と説明しています。
          使用技術ではAWSが310件（71.8%）、Java・Pythonがともに約6割の求人に書かれていました。複数の顧客先で幅広い技術を扱う会社の求人では使用技術欄に多くの技術が並ぶため、「記載がある＝その技術を主に使う」とは限りません。仕事内容の欄で実際の担当範囲を確かめる必要があります。
        </p>

        <h2>使う前に確認したい点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li><strong>相談相手はいない</strong>：Direct typeはキャリア相談・書類添削・面接対策を提供していません。初めての転職で相談したい場合は、同じ運営会社の<Link href="/review/type-agent/" className={link}>type転職エージェント</Link>や、IT専任アドバイザーのいる<Link href="/review/mynavi-it-agent/" className={link}>マイナビIT AGENT</Link>と併用する方法があります。</li>
          <li><strong>年収アップ率121%の意味</strong>：転職前の年収を100%としたときの転職後年収の平均で、同社調べの数字です。全員の年収が21%上がるという意味ではありません。</li>
          <li><strong>地方在住の場合</strong>：首都圏の求人が中心です。フルリモートの求人で全国から応募できる場合もありますが、勤務地欄と働き方の条件を求人ごとに確認してください。</li>
          <li><strong>アプリはiOSのみ</strong>：公式の基本情報で対応デバイスはWeb版とiOSアプリとされています。Androidの人はWeb版を使います。</li>
        </ul>

        <h2>ほかのエンジニア向けスカウトサービスとの比較</h2>
        <p className="mb-10">
          ITエンジニア向けのスカウト型サービスには、指名の時点で年収が提示される<Link href="/review/job-draft/" className={link}>転職ドラフト</Link>、求人数の多い<Link href="/review/levtech-direct/" className={link}>レバテックダイレクト</Link>、企業と直接やり取りする<Link href="/review/green/" className={link}>Green</Link>があります。
          Direct typeは、面接確約スカウトで書類選考を省ける点と、カジュアル面談から始められる点が特徴です。
        </p>

        <h2>よくある質問</h2>
        <div className="space-y-4 mb-10">
          {faq.map((x) => (
            <div key={x.q} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">Q. {x.q}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.a}</p>
            </div>
          ))}
        </div>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/review/type-agent/" className={link}>type転職エージェントの評判</Link></li>
          <li><Link href="/review/mynavi-it-agent/" className={link}>マイナビIT AGENTの評判</Link></li>
          <li><Link href="/review/job-draft/" className={link}>転職ドラフトの評判</Link></li>
          <li><Link href="/review/levtech-direct/" className={link}>レバテックダイレクトの評判</Link></li>
          <li><Link href="/review/" className={link}>転職エージェント・サービスの評判一覧</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも{CHECKED}に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
