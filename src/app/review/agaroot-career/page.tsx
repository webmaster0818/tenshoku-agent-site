import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/review/agaroot-career/" },
  title: "アガルートキャリアはどんな転職エージェント？公開求人3,331件を職種・地域・年収条件で集計、弁護士479件・経理財務784件【2026年12月】",
  description:
    "アガルートキャリアの特徴を確かめるために、公式サイトの公開求人3,331件を職種別・勤務地別・条件別に集計しました。弁護士・法務・士業・管理部門の求人の内訳、東京都の割合、年収1,000万円以上やリモート可の件数、運営会社（株式会社ファンオブライフ）と許可番号、年収アップ実績の条件を解説します。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "アガルートキャリアはどんな転職エージェント？公開求人3,331件を集計",
    description: "公式サイトの公開求人を職種・地域・条件別に集計し、運営会社と実績の条件を確認しています。",
  },
};

const CHECKED = "2026年12月26日";
const TOTAL = 3331;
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

// アガルートキャリア 職種別の求人一覧ページに表示された件数（2026年12月26日）
const JOBS: [string, string, number][] = [
  ["経理・財務", "管理部門", 784],
  ["法務", "弁護士・法務", 685],
  ["人事", "管理部門", 621],
  ["弁護士", "弁護士・法務", 479],
  ["土地家屋調査士・補助者", "士業", 176],
  ["司法書士・補助者", "士業", 157],
  ["経営企画", "管理部門", 147],
  ["事業開発", "管理部門", 76],
  ["測量士・測量士補", "士業", 68],
  ["弁理士", "士業", 55],
  ["社会保険労務士", "士業", 32],
  ["公認会計士", "士業", 32],
];
// 法務の内訳（法務の一覧ページの下位区分）
const LEGAL_SUB: [string, number][] = [
  ["コンプライアンス", 188],
  ["知財・特許", 61],
  ["内部統制", 29],
  ["パラリーガル", 29],
];
// 勤務地・こだわり条件で絞り込んだ件数
const COND: [string, number][] = [
  ["勤務地：東京都", 2567],
  ["勤務地：大阪府", 288],
  ["勤務地：愛知県", 179],
  ["勤務地：福岡県", 104],
  ["年収1,000万円以上", 916],
  ["年収1,500万円以上", 123],
  ["リモートワーク可", 1131],
  ["フルリモートワーク", 43],
  ["未経験歓迎", 327],
  ["企業内弁護士", 222],
];

const n = (x: number) => x.toLocaleString("ja-JP");
const pct = (x: number) => `${((x / TOTAL) * 100).toFixed(1)}%`;

const faq = [
  { q: "アガルートキャリアの評判はどうですか？", a: "当サイトでは、出典を確認できない口コミや評価点は掲載していません。公式サイトの公開求人を集計すると、2026年12月26日時点で3,331件あり、経理・財務784件、法務685件、人事621件、弁護士479件が上位でした。公式サイトは、支援を受けて転職した人の約80%が年収アップし、増加額の平均は約102万円（いずれも2025年度上半期の実績）としています。" },
  { q: "アガルートキャリアの運営会社はどこですか？", a: "株式会社ファンオブライフ（東京都新宿区）です。2020年2月に資格予備校「アガルートアカデミー」を運営する株式会社アガルートのグループに入り、2020年8月にアガルートキャリアを始めました。有料職業紹介事業の許可番号は13-ユ-307322です。" },
  { q: "アガルートキャリアは弁護士以外でも使えますか？", a: "使えます。公開求人の件数では、弁護士（479件）より経理・財務（784件）、法務（685件）、人事（621件）のほうが多く、司法書士・土地家屋調査士・弁理士などの士業や補助者の求人もあります。" },
  { q: "アガルートキャリアに地方の求人はありますか？", a: "公開求人の77.1%（2,567件）は勤務地に東京都を含む求人です。大阪府は288件、愛知県は179件、福岡県は104件でした。地方での転職では、件数が限られる点を前提に、地域の求人に強いサービスとの併用を検討してください。" },
  { q: "アガルートキャリアの面談はいつ、どこで受けられますか？", a: "公式サイトのよくある質問では、面談は平日10時〜19時半開始の時間帯に、オンライン（Google Meet）で行うと案内しています。面談の枠には限りがあるため、希望日程は早めに伝えるよう書かれています。土日の面談についての記載は確認できませんでした。" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "アガルートキャリア 公式サイト（年収アップ実績・よくあるご質問）", url: "https://agaroot-career.jp/" },
  { label: "アガルートキャリア 求人一覧（全件）", url: "https://agaroot-career.jp/job" },
  { label: "アガルートキャリア 弁護士の求人一覧", url: "https://agaroot-career.jp/jp_lawyer" },
  { label: "アガルートキャリア 法務の求人一覧", url: "https://agaroot-career.jp/jp_legal" },
  { label: "アガルートキャリア 経理・財務の求人一覧", url: "https://agaroot-career.jp/jp_finance" },
  { label: "アガルートキャリア 人事の求人一覧", url: "https://agaroot-career.jp/jp_personnel" },
  { label: "株式会社ファンオブライフ 会社概要（許可番号・沿革）", url: "https://www.funoflife.co.jp/company/" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "転職サービス解説", href: "/review/" }, { name: "アガルートキャリア" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">アガルートキャリアはどんな転職エージェント？公開求人3,331件を職種・地域・年収条件で集計、弁護士479件・経理財務784件</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "3,331件", l: "公開求人の総数" },
              { v: "77.1%", l: "勤務地に東京都を含む求人の割合" },
              { v: "916件", l: "年収1,000万円以上の条件で表示された求人" },
              { v: "約80%", l: "転職者のうち年収アップした割合（2025年度上半期・公式）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">アガルートキャリアは、資格予備校「アガルートアカデミー」のグループ会社である株式会社ファンオブライフが運営する、<strong>弁護士・法務・士業・管理部門に特化した転職エージェント</strong>です。公式サイトの公開求人を当サイトで集計すると、弁護士より<strong>経理・財務・法務・人事の求人のほうが多く</strong>、管理部門全体の転職にも使えるサービスです。一方で、求人の約8割は東京都の勤務地を含みます。</p>
          <p className="text-xs text-text-muted mt-3">公式サイトの求人一覧の件数と運営会社の会社概要を{CHECKED}に確認し、割合は当サイトで計算しました。出典を確認できない口コミ・評価点は掲載していません。</p>
        </div>

        <h2>アガルートキャリアの基本データ</h2>
        <Table
          head={["項目", "内容"]}
          align="ll"
          rows={[
            ["運営会社", "株式会社ファンオブライフ（東京都新宿区・2015年6月設立・資本金500万円）"],
            ["グループ", "株式会社アガルート（2020年2月に全株式を譲渡しグループ入り）"],
            ["有料職業紹介の許可番号", "13-ユ-307322"],
            ["サービス開始", "2020年8月（2021年8月に弁護士・リーガル専門の株式会社エイパスを吸収合併）"],
            ["従業員数", "59名（2024年12月）"],
            ["対象職種", "弁護士・法務、士業（弁理士・司法書士・土地家屋調査士・測量士・社労士・公認会計士）、管理部門（経理・財務・人事・経営企画・事業開発）"],
            ["年収アップの実績", "年収アップした人の割合 約80%、増加額の平均 約102万円、最大504万円（2025年度上半期・全職種）"],
          ]}
        />
        <p className="text-xs text-text-muted mb-10">※株式会社ファンオブライフ 会社概要、アガルートキャリア公式サイト（{CHECKED}確認）。年収アップの割合は支援を受けて転職した人のうち年収が上がった人の割合、平均額は年収が上がった人だけの平均で、転職者全体の平均ではありません。</p>

        <h2>職種別の公開求人数</h2>
        <Table
          head={["職種", "区分", "求人数", "全体に占める割合"]}
          align="llrr"
          rows={JOBS.map(([a, g, c]) => [a, g, `${n(c)}件`, pct(c)])}
        />
        <p className="text-xs text-text-muted mb-4">※アガルートキャリアの職種別求人一覧ページに表示された件数（{CHECKED}確認）。割合は全体3,331件に対する当サイトの計算です。12職種の合計は3,312件で、全体の件数とほぼ一致します。</p>
        <p className="mb-4">法務の685件のうち、下位区分の件数は次のとおりです。</p>
        <Table head={["法務の下位区分", "求人数"]} align="lr" rows={LEGAL_SUB.map(([a, c]) => [a, `${n(c)}件`])} />
        <p className="mb-10">
          管理部門（経理・財務、人事、経営企画、事業開発）の合計は1,628件で全体の約5割、弁護士・法務は1,164件で約35%、士業と補助者は520件で約16%です。
          サービス名から弁護士向けの印象を持たれやすいものの、件数では経理・財務と人事の求人が厚い構成です。士業では、土地家屋調査士・補助者（176件）や司法書士・補助者（157件）のように、資格取得前の補助者として応募できる求人も含まれています。
        </p>

        <h2>勤務地・条件別の求人数</h2>
        <Table
          head={["条件", "求人数", "全体に占める割合"]}
          align="lrr"
          rows={COND.map(([a, c]) => [a, `${n(c)}件`, pct(c)])}
        />
        <p className="text-xs text-text-muted mb-4">※公式サイトの求人検索で勤務地・こだわり条件を1つずつ指定したときの件数（{CHECKED}確認）。1つの求人に複数の勤務地や条件が付く場合があるため、合計は全体の件数と一致しません。年収条件で表示される求人には、提示年収の上限がその金額に届く求人が含まれる可能性があります。</p>
        <p className="mb-10">
          勤務地に東京都を含む求人が2,567件（77.1%）で、大阪府・愛知県・福岡県を合わせても571件です。リモートワーク可は1,131件（34.0%）ありますが、フルリモートは43件（1.3%）にとどまり、出社を組み合わせる働き方が中心です。
          「未経験歓迎」は327件（9.8%）で、補助者の求人や管理部門の若手向けの求人が該当します。
        </p>

        <h2>使う前に確認したい点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li><strong>首都圏以外は件数が少ない</strong>：東京都以外を希望する場合は、総合型の<Link href="/review/recruit-agent/" className={link}>リクルートエージェント</Link>や、管理部門・士業に特化した<Link href="/review/hupro/" className={link}>ヒュープロ</Link>との併用を検討してください。</li>
          <li><strong>実績の数字の条件</strong>：「年収アップ率80%」「平均102万円アップ」は2025年度上半期の実績で、平均額は年収が上がった人だけの値です。</li>
          <li><strong>面談は平日のオンライン</strong>：よくある質問では、面談は平日10時〜19時半開始、Google Meetで行うと案内されています。在職中で日中に時間を取りにくい場合は、開始時刻の遅い枠を早めに押さえる必要があります。</li>
          <li><strong>非公開求人</strong>：公式サイトは、重要ポジションの求人を非公開で扱っていると説明しています。この記事の件数は公開求人だけを数えたものです。</li>
          <li><strong>弁護士の転職先の比較</strong>：弁護士の求人件数をほかのエージェントと比べたい場合は、当サイトの<Link href="/knowledge/bengoshi-agent/" className={link}>弁護士の転職エージェント比較</Link>をご覧ください。</li>
        </ul>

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
          <li><Link href="/knowledge/bengoshi-agent/" className={link}>弁護士の転職エージェント比較</Link></li>
          <li><Link href="/review/hupro/" className={link}>ヒュープロの評判</Link></li>
          <li><Link href="/review/zeicari/" className={link}>ゼイキャリの評判</Link></li>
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
