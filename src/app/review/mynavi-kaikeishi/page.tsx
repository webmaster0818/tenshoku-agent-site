import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/review/mynavi-kaikeishi/" },
  title: "マイナビ会計士（マイナビ転職 会計士）はどんな転職サービス？公開求人1,553件を業種・資格・地域で集計【2026年12月】",
  description:
    "マイナビ会計士（現在の名称はマイナビ転職 会計士）の特徴を確かめるために、公開求人1,553件を業種・資格・勤務地・条件別に集計しました。監査法人・税理士法人・コンサルの内訳、東京都の割合、年収条件の件数の違い、名称変更の時期を解説します。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "マイナビ会計士（マイナビ転職 会計士）はどんな転職サービス？公開求人1,553件を集計",
    description: "公開求人を業種・資格・勤務地・条件別に集計し、名称変更の時期と年収条件の読み方を確認しています。",
  },
};

const CHECKED = "2026年12月27日";
const TOTAL = 1553;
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

const n = (x: number) => x.toLocaleString("ja-JP");
const pct = (x: number) => `${((x / TOTAL) * 100).toFixed(1)}%`;

// 公式サイトの求人検索結果ページに表示された公開求人数（2026年12月27日）
const IND: [string, number][] = [
  ["会計事務所・税理士法人", 538],
  ["コンサルティングファーム", 472],
  ["監査法人", 289],
  ["事業会社", 138],
  ["金融機関", 92],
  ["その他", 24],
];
const QUAL: [string, number][] = [
  ["公認会計士", 802],
  ["公認会計士試験合格", 429],
  ["USCPA（米国公認会計士）", 248],
];
const AREA: [string, number][] = [
  ["関東", 1015],
  ["うち東京都", 947],
  ["関西", 210],
  ["うち大阪府", 176],
  ["東海", 162],
  ["うち愛知県", 122],
  ["九州・沖縄", 83],
  ["北海道・東北", 73],
  ["中国・四国", 53],
  ["北陸・甲信越", 36],
];
const COND: [string, number][] = [
  ["年間休日120日以上", 1476],
  ["リモートワーク／在宅勤務（制度あり）", 1086],
  ["未経験可", 646],
  ["第二新卒可", 371],
  ["管理職求人", 360],
  ["キーワード「FAS」", 125],
  ["キーワード「CFO」", 67],
  ["キーワード「フルリモート」", 22],
  ["キーワード「非常勤」", 22],
];

const faq = [
  { q: "マイナビ会計士の評判はどうですか？", a: "当サイトでは、出典を確認できない口コミや評価点は掲載していません。公式サイトの公開求人を集計すると、2026年12月27日時点で1,553件あり、会計事務所・税理士法人538件、コンサルティングファーム472件、監査法人289件の順でした。勤務地に東京都を含む求人が947件（61.0%）を占めます。" },
  { q: "マイナビ会計士とマイナビ転職 会計士は同じサービスですか？", a: "同じサービスです。公式サイト（cpa.mynavi.jp）のページタイトルは、インターネットアーカイブの保存版で2026年3月2日には「マイナビ会計士」、2026年4月21日には「マイナビ転職 会計士」となっており、この間に名称が変わったと考えられます。運営は株式会社マイナビです。" },
  { q: "公認会計士試験の合格者や監査法人以外の経験者も使えますか？", a: "使えます。資格別の検索では、公認会計士802件に対し、公認会計士試験合格者向け429件、USCPA向け248件の求人がありました。業種では事業会社138件、金融機関92件もあり、監査法人以外への転職も扱っています。" },
  { q: "年収1,000万円以上の求人はどのくらいありますか？", a: "条件の指定の仕方で件数が大きく変わります。こだわり条件の「年収1000万円以上の求人」では431件（27.8%）でしたが、希望年収の「1,000万以上」で絞り込むと912件（58.7%）でした。後者には提示年収の上限が1,000万円に届く求人が含まれると考えられるため、提示額の下限を求人票で確認してください。" },
  { q: "年末年始は相談できますか？", a: "公式サイトによると、2026年12月27日から2027年1月4日までは年末年始の休業期間で、期間中の問い合わせは営業開始日以降に順次対応するとしています。" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "マイナビ転職 会計士 公式サイト（運営会社・年末年始休業）", url: "https://cpa.mynavi.jp/" },
  { label: "マイナビ転職 会計士 求人検索結果（全件）", url: "https://cpa.mynavi.jp/jobresult/" },
  { label: "マイナビ転職 会計士 監査法人の求人", url: "https://cpa.mynavi.jp/jobresult/ind_1/" },
  { label: "マイナビ転職 会計士 公認会計士試験合格向けの求人", url: "https://cpa.mynavi.jp/jobresult/pp_100810/" },
  { label: "インターネットアーカイブ cpa.mynavi.jp 保存版（2026年3月2日）", url: "https://web.archive.org/web/20260302062729/https://cpa.mynavi.jp/" },
  { label: "インターネットアーカイブ cpa.mynavi.jp 保存版（2026年4月21日）", url: "https://web.archive.org/web/20260421022042/https://cpa.mynavi.jp/" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "転職サービス解説", href: "/review/" }, { name: "マイナビ会計士（マイナビ転職 会計士）" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">マイナビ会計士（マイナビ転職 会計士）はどんな転職サービス？公開求人1,553件を業種・資格・地域で集計</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "1,553件", l: "公開求人の総数" },
              { v: "34.6%", l: "会計事務所・税理士法人の求人の割合" },
              { v: "61.0%", l: "勤務地に東京都を含む求人の割合" },
              { v: "429件", l: "公認会計士試験合格者向けの求人" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">マイナビ会計士は、株式会社マイナビが運営する<strong>公認会計士・試験合格者・USCPA向けの転職エージェント</strong>で、2026年春に名称が「マイナビ転職 会計士」に変わりました。公開求人1,553件を当サイトで集計すると、<strong>会計事務所・税理士法人とコンサルティングファームで約65%</strong>を占め、監査法人の求人は約2割です。勤務地は東京都を含む求人が約6割です。</p>
          <p className="text-xs text-text-muted mt-3">公式サイトの求人検索で業種・資格・勤務地・条件を1つずつ指定したときの件数を{CHECKED}に確認し、割合は当サイトで計算しました。出典を確認できない口コミ・評価点は掲載していません。</p>
        </div>

        <h2>マイナビ転職 会計士の基本データ</h2>
        <Table
          head={["項目", "内容"]}
          align="ll"
          rows={[
            ["運営会社", "株式会社マイナビ"],
            ["名称", "マイナビ転職 会計士（2026年3月〜4月の間に「マイナビ会計士」から変更）"],
            ["対象", "公認会計士、公認会計士試験合格者、USCPA（米国公認会計士）"],
            ["料金", "求職者は無料（採用企業からの紹介手数料で運営）"],
            ["公開求人数", "1,553件（ほかに非公開求人あり）"],
            ["年末年始休業", "2026年12月27日〜2027年1月4日"],
          ]}
        />
        <p className="text-xs text-text-muted mb-10">※マイナビ転職 会計士 公式サイト（{CHECKED}確認）。名称の変更時期は、インターネットアーカイブに保存された公式サイトのページタイトル（2026年3月2日と4月21日）から当サイトが推定したものです。</p>

        <h2>業種別の公開求人数</h2>
        <Table head={["業種", "求人数", "全体に占める割合"]} align="lrr" rows={IND.map(([a, c]) => [a, `${n(c)}件`, pct(c)])} />
        <p className="text-xs text-text-muted mb-4">※業種別の検索結果の件数（{CHECKED}確認）。6業種の合計は1,553件で、全体の件数と一致します。</p>
        <p className="mb-10">
          最も多いのは会計事務所・税理士法人（538件・34.6%）で、税務の経験がない会計士を対象にした求人も含まれます。コンサルティングファーム（472件）では、職種別に見ると財務・会計・税務コンサルタントが558件、経営・戦略コンサルタントが230件ありました（1つの求人が複数の職種に該当する場合があります）。
          監査法人は289件（18.6%）で、会計事務所・コンサル・事業会社（138件）・金融機関（92件）など監査法人以外の求人が全体の約8割です。
        </p>

        <h2>資格別・勤務地別の公開求人数</h2>
        <Table head={["対象の資格", "求人数", "割合"]} align="lrr" rows={QUAL.map(([a, c]) => [a, `${n(c)}件`, pct(c)])} />
        <Table head={["勤務地", "求人数", "割合"]} align="lrr" rows={AREA.map(([a, c]) => [a, `${n(c)}件`, pct(c)])} />
        <p className="text-xs text-text-muted mb-4">※資格・勤務地を1つずつ指定したときの件数。1つの求人に複数の資格や勤務地が付く場合があるため、合計は全体の件数と一致しません。</p>
        <p className="mb-10">
          公認会計士試験合格者向けの求人が429件（27.6%）あり、修了考査前の人も応募先を探せます。勤務地は東京都を含む求人が947件（61.0%）で、大阪府176件、愛知県122件が続きます。北陸・甲信越（36件）や中国・四国（53件）は件数が少なく、地方での転職では地域の会計事務所に強いサービスとの併用が向いています。
        </p>

        <h2>条件別の公開求人数と年収条件の読み方</h2>
        <Table head={["条件", "求人数", "割合"]} align="lrr" rows={COND.map(([a, c]) => [a, `${n(c)}件`, pct(c)])} />
        <Table
          head={["年収の条件", "求人数", "割合"]}
          align="lrr"
          rows={[
            ["希望年収「500万以上」", "1,383件", pct(1383)],
            ["希望年収「700万以上」", "1,238件", pct(1238)],
            ["希望年収「1,000万以上」", "912件", pct(912)],
            ["こだわり条件「年収1000万円以上の求人」", "431件", pct(431)],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※こだわり条件・キーワード・希望年収を1つずつ指定したときの件数（{CHECKED}確認）。</p>
        <p className="mb-10">
          年間休日120日以上は1,476件（95.0%）、リモートワーク制度ありは1,086件（69.9%）でした。ただし、キーワード「フルリモート」で検索すると22件にとどまり、在宅と出社の組み合わせが中心です。
          年収1,000万円以上の求人は、希望年収で絞ると912件、こだわり条件で絞ると431件と2倍以上の差があります。希望年収の検索には提示年収の上限が条件に届く求人が含まれると考えられるため、求人票の年収の下限を確認したうえで比べてください。
        </p>

        <h2>使う前に確認したい点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li><strong>監査法人の求人は全体の約2割</strong>：監査法人間の転職だけを考えている場合は、会計士専門の<Link href="/review/rex-advisors/" className={link}>レックスアドバイザーズ</Link>なども比べてください。</li>
          <li><strong>年収条件の検索結果</strong>：希望年収とこだわり条件で件数が大きく違います。年収の下限を確認してから応募先を絞り込むと、条件の読み違いを防げます。</li>
          <li><strong>年末年始の休業</strong>：2027年1月4日までは休業期間です。年明けすぐの面談を希望する場合は、休業明けの予約状況を確認してください。</li>
          <li><strong>会計士の転職の全体像</strong>：転職先ごとの年収や働き方は、当サイトの<Link href="/knowledge/kouninkaikeishi-tenshoku/" className={link}>公認会計士の転職</Link>をご覧ください。</li>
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
          <li><Link href="/knowledge/kouninkaikeishi-tenshoku/" className={link}>公認会計士の転職</Link></li>
          <li><Link href="/review/rex-advisors/" className={link}>レックスアドバイザーズの評判</Link></li>
          <li><Link href="/review/hupro/" className={link}>ヒュープロの評判</Link></li>
          <li><Link href="/review/mynavi/" className={link}>マイナビ転職エージェントの評判</Link></li>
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
