import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/review/beet-agent/" },
  title: "BEET-AGENTはどんな転職エージェント？募集中の管理部門求人1,507件を職種・想定年収で集計【2026年12月】",
  description:
    "管理部門特化の転職エージェント「BEET-AGENT（ビートエージェント）」の求人一覧を全ページ確認し、募集中1,507件を職種・想定年収・勤務地で集計しました。一覧に表示される求人の約3分の2が「募集終了」である点、未経験者は対象外である点も確認できます。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "BEET-AGENTはどんな転職エージェント？募集中の管理部門求人1,507件を集計",
    description: "求人一覧の全ページから募集中の求人を職種・想定年収・勤務地で集計し、募集終了の割合も確認しています。",
  },
};

const CHECKED = "2026年12月28日";
const OPEN = 1507;
const link = "text-teal font-bold hover:underline";
const n = (x: number) => x.toLocaleString("ja-JP");
const pct = (x: number, d = OPEN) => `${((x / d) * 100).toFixed(1)}%`;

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

// 公式サイトの求人一覧（全89ページ）を2026年12月28日に取得し、募集中の1,507件を当サイトで集計。
// 求人名の末尾の「〇〇求人」に含まれる職種名で数えたため、複数の職種に当たる求人は重複して数えている。
const JOB: [string, number][] = [
  ["経理", 439],
  ["人事", 356],
  ["法務", 265],
  ["経営企画・事業企画", 216],
  ["インハウス（企業内弁護士など）", 145],
  ["内部監査", 63],
  ["IR", 36],
  ["総務", 34],
  ["財務", 27],
  ["コンサル", 18],
  ["広報/PR", 15],
];
// 想定年収の下限（「〇〇〜〇〇万円」と表示された1,485件。「現年収やご経験を踏まえ調整」など22件は除外）
const LOWER: [string, number][] = [
  ["400万円未満", 68],
  ["400万円台", 263],
  ["500万円台", 319],
  ["600万〜800万円未満", 527],
  ["800万〜1,000万円未満", 196],
  ["1,000万円以上", 112],
];
// 職種別の募集中・募集終了（求人名の職種表示で分類）
const STATUS: [string, number, number][] = [
  ["経理", 439, 942],
  ["人事", 356, 904],
  ["法務", 265, 518],
  ["経営企画・事業企画", 216, 211],
];

const faq = [
  { q: "BEET-AGENTの評判はどうですか？", a: "当サイトでは、出典を確認できない口コミや評価点は掲載していません。公式サイトの求人一覧を2026年12月28日に全ページ確認すると、募集中の求人は1,507件で、経理439件・人事356件・法務265件の順に多く、想定年収の下限の中央値は600万円でした。" },
  { q: "BEET-AGENTの求人数は4,442件ではないのですか？", a: "求人一覧の「該当求人」は4,442件と表示されていますが、一覧には「募集終了」の印が付いた求人も含まれます。当サイトで取得できた4,375件のうち、募集終了は2,868件（65.6%）、募集中は1,507件でした。応募できる求人の数を比べる場合は、募集中の件数を目安にしてください。" },
  { q: "未経験でも利用できますか？", a: "公式サイトには、管理部門で働く方専門の転職エージェントで、これから管理部門への転職を考えている方（未経験者）は対象外と記載されています。経理・人事・法務などの実務経験がある方向けのサービスです。" },
  { q: "東京以外の求人はありますか？", a: "募集中1,507件のうち、勤務地に東京都を含む求人は1,409件（93.5%）でした。大阪府は75件、神奈川県は23件、愛知県・福岡県は各10件です。東京都以外での転職では、求人の件数が限られます。" },
  { q: "運営会社はどこですか？", a: "株式会社アシロが運営しています。公式サイトのフッターには、東証グロース市場（証券コード：7378）、有料職業紹介事業の許可番号13-ユ-313782と記載されています。" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "BEET-AGENT トップページ（サービスの特徴・対象者・運営会社）", url: "https://beet-agent.com/" },
  { label: "BEET-AGENT 管理部門の求人・転職情報（求人一覧・該当求人数）", url: "https://beet-agent.com/joblist/" },
  { label: "BEET-AGENT 職種別の求人一覧（例：経理）", url: "https://beet-agent.com/joblist/keiri/" },
  { label: "BEET-AGENT 地域別の求人一覧（例：東京都）", url: "https://beet-agent.com/joblist/tokyo/" },
  { label: "BEET-AGENT キャリアアドバイザー紹介", url: "https://beet-agent.com/agent-list/" },
  { label: "株式会社アシロ 業務運営規程", url: "https://asiro.co.jp/operational-regulations/" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "転職サービス解説", href: "/review/" }, { name: "BEET-AGENT" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">BEET-AGENTはどんな転職エージェント？募集中の管理部門求人1,507件を職種・想定年収で集計</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "1,507件", l: "募集中の求人（取得4,375件中）" },
              { v: "65.6%", l: "一覧のうち「募集終了」の割合" },
              { v: "600万円", l: "想定年収の下限の中央値" },
              { v: "93.5%", l: "勤務地に東京都を含む求人" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">BEET-AGENT（ビートエージェント）は、株式会社アシロが運営する<strong>管理部門（バックオフィス）専門の転職エージェント</strong>です。求人一覧の全ページを当サイトで集計すると、<strong>募集中の求人は1,507件</strong>で、経理・人事・法務が中心です。想定年収の下限の中央値は600万円、勤務地は東京都を含む求人が9割を超えます。<strong>管理部門の未経験者は対象外</strong>と公式サイトに記載されています。</p>
          <p className="text-xs text-text-muted mt-3">公式サイトの求人一覧（全89ページ）を{CHECKED}に取得し、件数・割合・中央値は当サイトで計算しました。出典を確認できない口コミ・評価点は掲載していません。</p>
        </div>

        <h2>BEET-AGENTの基本データ</h2>
        <Table
          head={["項目", "内容"]}
          align="ll"
          rows={[
            ["運営会社", "株式会社アシロ（東証グロース市場・証券コード7378）"],
            ["有料職業紹介事業の許可", "13-ユ-313782"],
            ["対象", "管理部門の経験者（未経験者は対象外と公式に記載）"],
            ["扱う職種", "法務・人事・総務・経理・財務・広報/PR・内部監査・IR・経営企画・事業企画・コンサル"],
            ["公式が示す年収帯", "年収600万円〜1,000万円以上を目指す方"],
            ["求人一覧の表示", "該当求人4,442件・非公開求人4,000件以上"],
            ["募集中の求人（当サイト集計）", `${n(OPEN)}件`],
            ["相談の方法", "電話・オンライン（15分から・履歴書や職務経歴書は不要）"],
            ["紹介されているアドバイザー", "4名（キャリアアドバイザー紹介ページ）"],
          ]}
        />
        <p className="text-xs text-text-muted mb-10">※BEET-AGENT公式サイトのトップページ・求人一覧・キャリアアドバイザー紹介ページ（{CHECKED}確認）。</p>

        <h2>求人一覧の約3分の2は「募集終了」</h2>
        <p className="mb-4">
          求人一覧の上部には「該当求人4,442件」と表示されますが、一覧の中には左上に「募集終了」の印が付いた求人が含まれています。全89ページを取得し、重複を除いた4,375件を分けると次のとおりでした。
        </p>
        <Table
          head={["区分", "件数", "割合"]}
          align="lrr"
          rows={[
            ["募集中", `${n(OPEN)}件`, pct(OPEN, 4375)],
            ["募集終了", "2,868件", pct(2868, 4375)],
            ["合計（当サイトで取得できた件数）", "4,375件", "100.0%"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※表示の4,442件との差（67件）は、取得中の求人の入れ替わりなどによるものと考えられます。「募集終了」は一覧の各求人に付く印で判定しました（{CHECKED}確認）。</p>
        <p className="mb-4">職種別に見ると、募集中の割合は職種によって差があります。</p>
        <Table
          head={["職種", "募集中", "募集終了", "募集中の割合"]}
          align="lrrr"
          rows={STATUS.map(([a, o, x]) => [a, `${n(o)}件`, `${n(x)}件`, pct(o, o + x)])}
        />
        <p className="mb-10">
          経理・人事・法務は募集中の割合が3割前後にとどまり、経営企画・事業企画は約5割です。一覧の件数だけで他社と比べると、応募できる求人の数を多く見積もることになります。登録前に求人の数を比べる場合は、募集中の件数を目安にしてください。
          なお、公式サイトでは非公開求人が4,000件以上あるとしており、面談で紹介される求人は一覧の求人に限られません。
        </p>

        <h2>職種別の募集中求人数</h2>
        <Table head={["職種", "募集中の求人", "募集中1,507件に占める割合"]} align="lrr" rows={JOB.map(([a, c]) => [a, `${n(c)}件`, pct(c)])} />
        <p className="text-xs text-text-muted mb-4">※求人名に表示された職種（例：「〜 / 経理求人」）で数えました。複数の職種に当たる求人は重複して数えているため、合計は1,507件を上回ります。</p>
        <p className="mb-10">
          経理（439件・29.1%）と人事（356件・23.6%）で募集中求人の半数を超え、法務（265件）、経営企画・事業企画（216件）が続きます。企業内弁護士などの「インハウス」求人も145件あります。総務・財務・広報は各30件前後以下で、これらの職種では件数が限られます。
          法務の転職については、当サイトの<Link href="/knowledge/houmu-agent/" className={link}>法務の転職エージェント比較</Link>で、他社の法務求人数と並べています。
        </p>

        <h2>想定年収の分布</h2>
        <Table head={["想定年収の下限", "求人数", "割合"]} align="lrr" rows={LOWER.map(([a, c]) => [a, `${n(c)}件`, pct(c, 1485)])} />
        <p className="text-xs text-text-muted mb-4">※募集中の求人のうち、想定年収が「〇〇〜〇〇万円」と表示された1,485件が対象です。「現年収やご経験を踏まえ調整」などの表示の22件は除きました。</p>
        <p className="mb-10">
          想定年収の下限の中央値は600万円、上限の中央値は950万円でした。下限が600万円以上の求人は835件（56.2%）で、上限が1,000万円以上の求人は720件（48.5%）です。公式サイトが示す「年収600万円〜1,000万円以上」の層と、求人の分布はおおむね一致しています。
          一方、下限が400万円台以下の求人も331件（22.3%）あり、労務・採用の実務担当や契約書管理などの求人が含まれます。想定年収は求人票上の幅であり、実際の提示額は経験によって変わります。
        </p>

        <h2>勤務地と社名の公開状況</h2>
        <Table
          head={["勤務地", "募集中の求人", "割合"]}
          align="lrr"
          rows={[
            ["東京都を含む", "1,409件", pct(1409)],
            ["大阪府を含む", "75件", pct(75)],
            ["神奈川県を含む", "23件", pct(23)],
            ["愛知県を含む", "10件", pct(10)],
            ["福岡県を含む", "10件", pct(10)],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※1つの求人に複数の勤務地が付く場合があります。</p>
        <p className="mb-10">
          東京都を含む求人が93.5%を占めます。また、募集中の求人のうち企業名が公開されているのは224件（14.9%・116社）で、残りは「非公開」です。業種はインターネット・メディア（294件）、その他専門コンサル（291件）、その他IT（227件）が多く、IT系企業や専門ファームの管理部門の求人が中心です。
        </p>

        <h2>使う前に確認したい点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li><strong>管理部門の経験者向け</strong>：未経験から管理部門をめざす場合は対象外です。20代で未経験の職種に挑戦する場合は、<Link href="/review/" className={link}>転職サービス一覧</Link>から未経験向けのサービスを選んでください。</li>
          <li><strong>応募できる求人は一覧の約3分の1</strong>：一覧の求人の65.6%は募集終了です。非公開求人の紹介を受けるには面談が必要です。</li>
          <li><strong>東京都に集中</strong>：地方で管理部門の求人を探す場合は、総合型の転職エージェントとの併用が向いています。</li>
          <li><strong>経理の年収水準</strong>：経理で年収1,000万円をめざす条件は、当サイトの<Link href="/knowledge/keiri-nenshu-1000man/" className={link}>経理で年収1000万円は可能か</Link>で公的統計をもとに整理しています。</li>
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
          <li><Link href="/knowledge/houmu-agent/" className={link}>法務の転職エージェントを法務求人数で比較</Link></li>
          <li><Link href="/knowledge/keiri-nenshu-1000man/" className={link}>経理で年収1000万円は可能か</Link></li>
          <li><Link href="/review/keiri-jobs/" className={link}>経理・財務の転職サービスの解説</Link></li>
          <li><Link href="/review/" className={link}>転職エージェント・サービスの解説一覧</Link></li>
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
