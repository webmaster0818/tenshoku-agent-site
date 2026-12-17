import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/review/green/" },
  title: "転職サイトGreenの評判は？書類選考の通過率21.1%・求人27,926件を運営会社の有価証券報告書で確認【2026年12月】",
  description:
    "転職サイトGreenの評判を判断する材料を、運営会社アトラエの有価証券報告書と公式ガイドで確認しました。求人数27,926件、書類選考の通過率21.1%、年間の入社3,075人、転職できた人の応募数、App Storeの口コミの傾向を掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "転職サイトGreenの評判は？書類選考の通過率21.1%と求人数を運営会社の公表値で確認【2026年12月】",
    description: "求人数、書類選考の通過率、年間の入社人数、転職できた人の応募数を、運営会社の公表値で確認しています。",
  },
};

const CHECKED = "2026年12月18日";
const link = "text-teal font-bold hover:underline";

function Table({ head, rows, right = true }: { head: string[]; rows: ReactNode[][]; right?: boolean }) {
  return (
    <div className="overflow-x-auto mb-4">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-navy text-white">
            {head.map((h, i) => (
              <th key={h} className={`p-3 ${i > 0 && right ? "text-right" : "text-left"}${i === 0 ? " rounded-tl-lg" : ""}${i === head.length - 1 ? " rounded-tr-lg" : ""}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, j) => (
            <tr key={j} className="border-b border-gray-100">
              {r.map((c, i) => (
                <td key={i} className={`p-3${i > 0 && right ? " text-right whitespace-nowrap" : ""}${i === 0 ? " font-bold text-navy" : ""}`}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// アトラエ 有価証券報告書 第23期（S100ZO95）書類選考通過率（%）
const PASS: [string, string][] = [
  ["2022年9月期", "24.5%"],
  ["2023年9月期", "23.0%"],
  ["2024年9月期", "20.3%"],
  ["2025年9月期", "22.5%"],
  ["2026年9月期", "21.1%"],
];
// Green公式ガイド「内定までの必要応募数」転職成功者の応募数
const ENTRY: [string, string][] = [
  ["1〜4件", "35%"],
  ["5〜9件", "23%"],
  ["10〜19件", "21%"],
  ["20〜29件", "8%"],
  ["30件以上", "11%"],
];

const faq = [
  {
    q: "Greenは無料で使えますか？",
    a: "求職者は無料で使えます。公式のよくある質問では、求人の閲覧、応募、スカウトの受信、メッセージに料金はかからないと説明しています。企業は、初期設定費と、採用した人が入社した時点の成功報酬を支払います。",
  },
  {
    q: "Greenは会社にバレますか？",
    a: "設定により、現在の勤務先や特定の企業にプロフィールを非公開にできると公式に案内されています。登録したら、応募やスカウトの前にこの設定を済ませてください。",
  },
  {
    q: "Greenは何社くらい応募すれば内定が出ますか？",
    a: "公式ガイドは、1社の内定なら7社、2社の内定なら14社を応募の目安としています。転職に成功した人の58%は応募数が9件以下でした。",
  },
  {
    q: "GreenはIT業界が未経験でも使えますか？",
    a: "使えます。公式は、マーケティング、営業、人事・経理などの求人もあると説明しています。ただし、必須の経験年数は求人ごとに異なります。未経験の職種を希望する場合は、未経験者に対応する転職エージェントとの併用が現実的です。",
  },
  {
    q: "Greenに転職エージェントはいますか？",
    a: "Green自体は、担当者が間に入るサービスではありません。登録している転職エージェントから連絡が来ることはあり、公式は、エージェントからのメッセージを受け取らない設定ができると案内しています。",
  },
];
const related: [string, string][] = [
  ["ウォンテッドリーの評判", "/review/wantedly/"],
  ["レバテックキャリアの評判", "/review/levtech/"],
  ["ギークリーの評判", "/review/geekly/"],
  ["転職会議の評判", "/review/jobtalk/"],
  ["ITエンジニアにおすすめの転職エージェント", "/type/it-engineer/"],
  ["リベンジ転職とは", "/knowledge/revenge-tenshoku/"],
];
const sources: [string, string][] = [
  ["株式会社アトラエ 有価証券報告書 第23期（2026年12月16日提出・EDINET）", "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100ZO95.pdf"],
  ["Green 公式サイト（よくある質問）", "https://www.green-japan.com/"],
  ["Green 転職お役立ちガイド「内定までの必要応募数」", "https://www.green-japan.com/guide/apply/number_of_entries"],
  ["Green 転職お役立ちガイド「スカウトを活用し、面談をしよう」", "https://www.green-japan.com/guide/find/scout"],
  ["Green 転職お役立ちガイド「気になる機能を有効活用しよう」", "https://www.green-japan.com/guide/find/favorite"],
  ["App Store「Green - IT/Web業界に強い転職アプリ」", "https://apps.apple.com/jp/app/id1444728748"],
];

export default function Page() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "エージェント一覧", href: "/review/" }, { name: "Greenの評判" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            転職サイトGreenの評判は？書類選考の通過率21.1%と求人数を運営会社の公表値で確認【2026年12月】
          </h1>
          <p className="text-text-secondary leading-relaxed">Green（グリーン）は、IT・Web業界の求人に強く、<strong>企業の採用担当者と直接やり取りする転職サイト</strong>です。運営会社アトラエの有価証券報告書（2026年12月16日提出）によると、求人数は27,926件、1か月に1回以上ログインした求職者は51,902人です（2026年9月）。</p>
          <p className="text-text-secondary leading-relaxed mt-2">一方で、<strong>書類選考の通過率は21.1%</strong>で、応募の約5件に4件は書類で不採用になっています。アプリの口コミでは、スカウトの後に返信がないことや、検索の絞り込みへの不満が見られます。自分で求人を選んで動ける方に向くサービスです。</p>

        </div>

        <h2>Greenの基本情報</h2>
        <Table
          right={false}
          head={["項目", "内容"]}
          rows={[
            ["運営会社", "株式会社アトラエ（東証上場・証券コード6194）"],
            ["種類", "求人サイト・スカウト（担当者が求人を紹介する転職エージェントではありません）"],
            ["求人数", "27,926件（2026年9月）"],
            ["月に1回以上ログインした求職者", "51,902人（2026年9月）"],
            ["Green経由の入社人数", "3,075人（2025年10月〜2026年9月・前年同期比8.7%減）"],
            ["求職者の料金", "無料"],
            ["企業の料金", "初期設定費と、入社した時点で発生する定額の成功報酬"],
          ]}
        />
        <p className="text-xs text-text-muted mb-10">※求人数、人数、料金の仕組みはアトラエの有価証券報告書（2026年9月期）の記載です。</p>

        <h2>書類選考の通過率は21.1%</h2>
        <p className="mb-4">アトラエは、Greenの書類選考の通過率を有価証券報告書で毎年公表しています。書類選考の通過率を公表している転職サイトは多くないため、応募数を決めるときの参考になります。</p>
        <Table head={["事業年度", "書類選考の通過率"]} rows={PASS} />
        <p className="mb-10">
          5年間の値は20.3〜24.5%で、応募の4〜5件に1件が通過する水準です。10件に応募した場合、書類選考を通過するのは平均で2件程度になります（当サイト計算）。
          通過率は全利用者の平均で、経験や職種によって変わります。
        </p>

        <h2>転職できた人の応募数</h2>
        <Table head={["応募数", "転職に成功した人の割合"]} rows={ENTRY} />
        <p className="text-xs text-text-muted mb-4">※Green公式ガイド「内定までの必要応募数」の図の値です。公式の図の合計は98%で、調査の時期と人数は書かれていません。</p>
        <p className="mb-10">
          公式ガイドは、1社の内定を目指すなら7社、2社なら14社を応募の目安としています。転職に成功した人の{35 + 23}%は応募数が9件以下ですが、これは転職できた人だけの集計です。書類選考の通過率と合わせて考え、数社の結果だけで判断しないようにしてください。
        </p>

        <h2>App Storeの口コミの傾向</h2>
        <p className="mb-4">
          App Storeの評価は平均4.4（1,214件・{CHECKED}時点）です。ただし、文章で書かれた口コミのうち、2024年6月以降に投稿された20件を当サイトで読んだところ、★1が9件、★2が3件、★3が5件、★4が1件、★5が2件で、最近の投稿には厳しい内容が多くなっています。
        </p>
        <Table
          right={false}
          head={["内容", "口コミの要約"]}
          rows={[
            ["良い点", "画面が整理されていて使いやすい／企業と直接やり取りできる／ベンチャーやスタートアップの求人が多い／企業からのメッセージが届く"],
            ["不満な点", "スカウトの後に返信がない、カジュアル面談のはずが書類で見送られた／職種での絞り込みやキーワード検索が使いにくい／ログアウトされる、画面が開かない"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※口コミは利用者個人の感想を当サイトが要約したものです。アプリの不具合は、その後の更新で直っている場合があります。口コミサイト「みん評」は、確認した時点で内容を読み込めなかったため、評点を掲載していません。</p>
        <p className="mb-10">
          公式ガイドは、最も多いスカウトは採用担当者からの面談の誘いだと説明しています。スカウトは内定や書類選考の通過を意味しません。面談の前に「選考を兼ねるのか」「書類選考は別にあるのか」を企業に確認すると、行き違いを減らせます。
        </p>

        <h2>Greenのメリット</h2>
        <ul className="mb-10">
          <li><strong>応募の前に話を聞ける：</strong>「気になる」を送り、企業から返信が来ると面談に進めます。正式な応募の意思がなくても使えると公式に案内されています。</li>
          <li><strong>スカウトから応募につながりやすい：</strong>公式ガイドは、転職に成功した人の90%以上が企業からのスカウトに応募していると説明しています。</li>
          <li><strong>企業の費用の負担が定額：</strong>企業が支払う成功報酬は年収にかかわらず定額です。アトラエは、一般的な人材紹介会社より安いと説明しています。</li>
        </ul>

        <h2>Greenの注意点</h2>
        <ul className="mb-10">
          <li><strong>選考の調整は自分で行う：</strong>応募書類の添削や年収の交渉を代わりに行う担当者はいません。</li>
          <li><strong>プロフィールが応募書類になる：</strong>公式は、プロフィール情報が職務経歴書の代わりになると説明しています。経歴やスキルが少ないと、スカウトも書類選考も不利になります。</li>
          <li><strong>入社の人数は減っている：</strong>2026年9月期の入社人数は前年同期比8.7%減、Greenの売上高は7.6%減でした。ほかのサービスも併用し、求人の幅を確保することをおすすめします。</li>
        </ul>

        <h2>Greenが向いている人・向いていない人</h2>
        <Table
          right={false}
          head={["向いている人", "向いていない人"]}
          rows={[
            ["IT・Web業界で、企業と直接話しながら選びたい方", "書類の添削や面接対策をしてほしい方"],
            ["経験やスキルを具体的に書ける方", "IT・Web業界以外の求人を中心に探したい方"],
            ["面談の日程や条件の確認を自分で進められる方", "在職中で、企業との連絡に時間を取れない方"],
          ]}
        />
        <p className="mb-10">
          選考の調整や条件の交渉を任せたい方は、<Link href="/review/levtech/" className={link}>レバテックキャリア</Link>や<Link href="/review/geekly/" className={link}>ギークリー</Link>などの転職エージェントと併用する方法があります。
        </p>

        <h2>よくある質問</h2>
        <div className="space-y-4 mb-10">
          {faq.map((f) => (
            <div key={f.q} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">Q. {f.q}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          {related.map(([t, u]) => (
            <li key={u}><Link href={u} className={link}>{t}</Link></li>
          ))}
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも{CHECKED}に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map(([t, u]) => (
            <li key={u}><a href={u} target="_blank" rel="nofollow noopener noreferrer" className="hover:underline">{t}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
