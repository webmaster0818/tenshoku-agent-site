import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/review/mynavi-kaigoshoku/" },
  title: "マイナビ介護職はどんな転職サービス？公開求人を職種・資格・施設・給与条件で集計、正社員7.7万件・年収500万円以上は1,647件【2026年12月】",
  description:
    "マイナビ介護職の特徴を確かめるために、公式サイトに表示された公開求人の件数を職種・資格・雇用形態・サービス種別・給与条件別に集計しました。無資格OK・夜勤専従・日勤のみの件数、年収条件の分布、非公開求人の割合を解説します。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "マイナビ介護職はどんな転職サービス？公開求人の内訳を集計",
    description: "公式サイトの公開求人を職種・資格・施設・給与条件別に集計し、選び方の注意点を確認しています。",
  },
};

const CHECKED = "2026年12月27日";
const EMP = 106976; // 雇用形態3区分の件数の合計（重複がありうる目安）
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
const pct = (x: number) => `${((x / EMP) * 100).toFixed(1)}%`;

// 公式サイトの求人検索の各条件に表示された件数（2026年12月27日）
const JOBS: [string, number][] = [
  ["介護職・ヘルパー", 66959],
  ["ケアマネジャー", 11810],
  ["生活相談員", 5187],
  ["看護助手", 4320],
  ["サービス提供責任者", 3709],
  ["生活支援員", 3066],
  ["管理者", 2508],
  ["サービス管理責任者", 1556],
  ["施設長", 1218],
  ["主任ケアマネジャー", 1123],
  ["児童発達支援管理責任者", 608],
];
const QUAL: [string, number][] = [
  ["介護福祉士", 74256],
  ["実務者研修", 58748],
  ["介護職員初任者研修", 58137],
  ["無資格OK", 31140],
  ["社会福祉士", 12153],
  ["社会福祉主事", 4886],
  ["精神保健福祉士", 4349],
];
const SVC: [string, number][] = [
  ["通所介護（デイサービス）", 18233],
  ["有料老人ホーム", 12339],
  ["特別養護老人ホーム", 11722],
  ["グループホーム", 10183],
  ["訪問介護", 8948],
  ["介護老人保健施設", 6956],
  ["ショートステイ", 6040],
  ["サービス付き高齢者向け住宅", 5945],
  ["訪問看護", 4011],
  ["デイケア（通所リハ）", 3917],
];
const COND: [string, number][] = [
  ["車通勤可", 67294],
  ["残業少なめ", 53262],
  ["年間休日110日以上", 45342],
  ["日勤のみ", 42317],
  ["未経験OK", 38385],
  ["住宅手当・補助", 20418],
  ["ブランクOK", 12618],
  ["託児所・育児補助", 10715],
  ["夜勤専従", 4987],
  ["土日祝休", 3410],
];
const PAY: [string, number][] = [
  ["月収20万円以上", 70322],
  ["月収25万円以上", 39965],
  ["月収30万円以上", 15581],
  ["年収300万円以上", 35931],
  ["年収350万円以上", 22816],
  ["年収400万円以上", 12066],
  ["年収500万円以上", 1647],
];

const faq = [
  { q: "マイナビ介護職の評判はどうですか？", a: "当サイトでは、出典を確認できない口コミや評価点は掲載していません。公式サイトの検索条件に表示された件数では、正社員の求人が76,977件、無資格OKが31,140件、日勤のみが42,317件ありました（2026年12月27日確認）。公式サイトは2026年のオリコン顧客満足度調査「介護転職」で総合1位（同点）と表示しています。" },
  { q: "無資格・未経験でも求人はありますか？", a: "あります。「無資格OK」の条件で31,140件、「未経験OK」の条件で38,385件の求人が表示されました。資格別では介護福祉士を条件とする求人が74,256件と最も多く、資格があると選べる求人の数は大きく増えます。" },
  { q: "年収400万円以上の介護の求人はどのくらいありますか？", a: "希望年収の条件では、年収400万円以上が12,066件、500万円以上が1,647件でした。雇用形態3区分の件数の合計（106,976件）に対する割合はそれぞれ約11%、約1.5%です。" },
  { q: "非公開求人はありますか？", a: "公式サイトのよくある質問（トップページ掲載）では、取り扱っている求人の約40%はサイトに掲載していない非公開求人だと説明しています。応募の殺到を避けたい施設や、すぐに募集枠が埋まる求人が非公開になるとしています。" },
  { q: "マイナビ介護職は無料ですか？", a: "無料です。公式サイトでは、医療機関や企業から支払われる紹介手数料で運営しているため、登録から転職まで求職者から費用を受け取ることはないとしています。運営は株式会社マイナビで、厚生労働大臣許可番号は13-ユ-080554です。" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "マイナビ介護職 公式サイト（求人検索の条件別件数・よくある質問・許可番号）", url: "https://kaigoshoku.mynavi.jp/" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "転職サービス解説", href: "/review/" }, { name: "マイナビ介護職" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">マイナビ介護職はどんな転職サービス？公開求人を職種・資格・施設・給与条件で集計、正社員7.7万件・年収500万円以上は1,647件</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "76,977件", l: "正社員（正職員）の公開求人" },
              { v: "31,140件", l: "無資格OKの求人" },
              { v: "42,317件", l: "日勤のみの求人" },
              { v: "1,647件", l: "年収500万円以上の求人" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">マイナビ介護職は、株式会社マイナビが運営する<strong>介護・福祉職に特化した転職エージェント</strong>です。公式サイトの検索条件に表示された件数を当サイトで集計すると、<strong>正社員の求人が約7.7万件</strong>、無資格OKの求人も約3.1万件あり、資格や経験が少ない人でも選べる求人が多いサービスです。一方で、<strong>年収500万円以上の求人は1,647件</strong>と限られます。</p>
          <p className="text-xs text-text-muted mt-3">公式サイトの求人検索の各条件に表示された件数を{CHECKED}に確認し、割合は当サイトで計算しました。出典を確認できない口コミ・評価点は掲載していません。</p>
        </div>

        <h2>マイナビ介護職の基本データ</h2>
        <Table
          head={["項目", "内容"]}
          align="ll"
          rows={[
            ["運営会社", "株式会社マイナビ"],
            ["有料職業紹介の許可番号", "13-ユ-080554"],
            ["料金", "求職者は無料（医療機関・企業からの紹介手数料で運営）"],
            ["公開求人数（公式表示）", "10万件以上（2026年9月時点）"],
            ["非公開求人", "取り扱う求人の約40%（公式のよくある質問）"],
            ["相談の方法", "LINE・電話・WEB相談、全国15会場の転職相談会"],
            ["公式の受賞表示", "2026年 オリコン顧客満足度調査「介護転職」総合1位（同点）"],
          ]}
        />
        <p className="text-xs text-text-muted mb-10">※マイナビ介護職 公式サイト（{CHECKED}確認）。受賞表示は公式サイトの記載で、調査の詳細は調査会社の発表をご確認ください。</p>

        <h2>職種別・資格別の公開求人数</h2>
        <Table head={["職種", "求人数"]} align="lr" rows={JOBS.map(([a, c]) => [a, `${n(c)}件`])} />
        <Table head={["資格", "求人数"]} align="lr" rows={QUAL.map(([a, c]) => [a, `${n(c)}件`])} />
        <p className="text-xs text-text-muted mb-4">※職種・資格を1つずつ指定したときの件数（{CHECKED}確認）。1つの求人に複数の職種や資格が付く場合があるため、合計は全体の件数と一致しません。</p>
        <p className="mb-10">
          介護職・ヘルパーの求人が66,959件で最も多く、ケアマネジャー（11,810件）、生活相談員（5,187件）が続きます。資格別では介護福祉士を条件とする求人が74,256件で、無資格OKの求人（31,140件）の約2.4倍です。
          無資格から始めて、初任者研修・実務者研修・介護福祉士と資格を取るにつれて選べる求人が増える構成です。資格取得サポートがある求人は42,984件ありました。
        </p>

        <h2>雇用形態・サービス種別の公開求人数</h2>
        <Table
          head={["雇用形態", "求人数", "3区分の合計に占める割合"]}
          align="lrr"
          rows={[
            ["正社員（正職員）", "76,977件", pct(76977)],
            ["非常勤・パート・アルバイト", "23,920件", pct(23920)],
            ["契約社員・嘱託社員", "6,079件", pct(6079)],
          ]}
        />
        <Table head={["サービス種別（上位10）", "求人数"]} align="lr" rows={SVC.map(([a, c]) => [a, `${n(c)}件`])} />
        <p className="text-xs text-text-muted mb-4">※割合は雇用形態3区分の件数の合計106,976件に対する当サイトの計算です。1つの求人に複数の雇用形態が付く場合は重複するため、目安としてご覧ください。</p>
        <p className="mb-10">
          雇用形態では正社員が約7割を占めます。サービス種別ではデイサービス（18,233件）が最も多く、有料老人ホーム（12,339件）、特別養護老人ホーム（11,722件）、グループホーム（10,183件）が続きます。夜勤のない働き方を探す場合、デイサービスや訪問介護の求人が候補になります。
        </p>

        <h2>働き方・給与の条件別の求人数</h2>
        <Table head={["働き方の条件", "求人数", "目安の割合"]} align="lrr" rows={COND.map(([a, c]) => [a, `${n(c)}件`, pct(c)])} />
        <Table head={["給与の条件", "求人数", "目安の割合"]} align="lrr" rows={PAY.map(([a, c]) => [a, `${n(c)}件`, pct(c)])} />
        <p className="text-xs text-text-muted mb-4">※各条件を1つずつ指定したときの件数（{CHECKED}確認）。割合は雇用形態3区分の件数の合計に対する目安です。給与の条件には、提示額の上限が条件に届く求人が含まれる可能性があります。</p>
        <p className="mb-10">
          日勤のみの求人は42,317件（約40%）で、夜勤専従は4,987件でした。土日祝休みの求人は3,410件（約3%）と少なく、シフト制が前提の職場が大半です。
          給与では月収25万円以上が39,965件、年収400万円以上が12,066件（約11%）で、年収500万円以上は1,647件（約1.5%）にとどまります。年収を大きく上げたい場合は、ケアマネジャーや管理職の求人（管理職求人3,381件）に絞って相談すると効率的です。
        </p>

        <h2>使う前に確認したい点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li><strong>条件の件数は重複を含む</strong>：検索条件ごとの件数は1つの求人が複数の条件に該当するため、合計しても全体の件数にはなりません。</li>
          <li><strong>非公開求人</strong>：公式の説明では、取り扱う求人の約40%は非公開です。この記事の件数は公開求人だけを数えたものです。</li>
          <li><strong>地域や経験で紹介できない場合</strong>：公式サイトは、住む地域や経験・資格によっては求人を紹介できない場合があると注記しています。</li>
          <li><strong>ほかの介護転職サービスとの比較</strong>：派遣で働く場合は<Link href="/review/kaigobatake/" className={link}>かいご畑</Link>、正社員の転職では<Link href="/review/levwell-kaigo/" className={link}>レバウェル介護</Link>のページも参考にしてください。</li>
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
          <li><Link href="/review/levwell-kaigo/" className={link}>レバウェル介護の評判</Link></li>
          <li><Link href="/review/kaigobatake/" className={link}>かいご畑の評判</Link></li>
          <li><Link href="/review/jobsoelu/" className={link}>ジョブソエルの評判</Link></li>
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
