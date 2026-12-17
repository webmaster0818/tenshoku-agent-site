import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/kao-dai2-shinsotsu/" },
  title: "花王に第二新卒で入れる？2027年度の新卒採用は既卒3年まで・就労の有無を問わず応募可、キャリア採用は20代が10%【公式で確認】",
  description:
    "花王に第二新卒で入れるかを公式採用サイトで確認しました。2027年度の新卒採用は既卒3年まで、就労の有無を問わず応募できました。2028年度の募集要項は2026年12月中に公開予定です。キャリア採用との違い、入社時の年齢、初任給も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "花王に第二新卒で入れる？2027年度の新卒採用は既卒3年まで応募可",
    description: "花王の新卒採用とキャリア採用の応募資格、入社時の年齢、選考の流れを公式情報で確認しています。",
  },
};

const CHECKED = "2026年12月17日";
const R = "https://www.kao-recruit.jp";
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

const faq = [
  {
    q: "花王の新卒採用に、働いている人は応募できますか？",
    a: "2027年度の募集要項では応募できました。応募資格は2023年4月から2027年3月までに大学・大学院を卒業（予定）の方で、「既卒3年まで応募可（就労有無不問）」と書かれています。2028年度の募集要項は、2026年12月17日の時点では公開前です。",
  },
  {
    q: "花王のキャリア採用に20代で入る人はいますか？",
    a: "います。公式のキャリア採用データでは、入社時の年齢は20代が10%、30代前半が35%、30代後半が27%、40代が26%です（2022〜2024年入社者・花王就業1年以上）。第二新卒に絞った人数は公表されていません。",
  },
  {
    q: "花王に第二新卒専用の採用枠はありますか？",
    a: "確認した公式採用サイトには、「第二新卒採用」という名前の募集は見当たりませんでした。卒業後3年以内の方は新卒採用、募集職種の経験がある方はキャリア採用が入口になります。",
  },
  {
    q: "花王の初任給はいくらですか？",
    a: "公式の新卒採用の処遇ページでは、博士了322,800円、修士了284,900円、学部卒264,400円、高専卒225,900円です。キャリア採用の基本賃金は、面接時の評価結果をもとに個別に決まります。",
  },
];
const related: [string, string][] = [
  ["花王への転職は難しい？平均年収と中途採用", "/company/kao/"],
  ["化粧品・日用品メーカーの年収ランキング", "/company/keshohin-salary/"],
  ["味の素に第二新卒で入れるか", "/knowledge/ajinomoto-dai2-shinsotsu/"],
  ["富士フイルムに第二新卒で入れるか", "/knowledge/fujifilm-dai2-shinsotsu/"],
  ["社会人2年目の転職", "/knowledge/shakaijin-2nenme-tenshoku/"],
  ["第二新卒におすすめの転職エージェント", "/type/second-new-grad/"],
];
const sources: [string, string][] = [
  ["花王 2027年度新卒採用 募集要項（専門職・グローバルビジネス職、PDF）", `${R}/assets/pdf/fresh/kao_entry_2027_requirement.pdf`],
  ["花王 2027年新卒採用 研究職・生産技術職 募集要項（PDF）", `${R}/assets/pdf/fresh/kao_entry_2027_tec.pdf`],
  ["花王 募集・エントリーの要領", `${R}/fresh/entry.html`],
  ["花王 新卒採用 処遇・待遇", `${R}/fresh/treatment.html`],
  ["花王のキャリア採用データ", `${R}/career/data.html`],
  ["花王 応募方法・選考プロセス（キャリア採用）", `${R}/career/process.html`],
  ["花王 よくある質問", `${R}/about/faq.html`],
  ["花王株式会社 第120期 有価証券報告書（2025年12月期）", "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100XT6G.pdf"],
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
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "花王に第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            花王に第二新卒で入れる？2027年度の新卒採用は既卒3年まで、就労の有無を問わず応募可
          </h1>
          <p className="text-text-secondary leading-relaxed">
            <strong>花王には第二新卒でも応募できます。</strong>2027年度の新卒採用は、卒業後3年までの方も対象で、募集要項に「就労有無不問」と書かれています。在職中の方も、新卒と同じ枠で応募できる条件でした。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            2027年度の受付は終了しています。公式サイトは<strong>2028年新卒の募集要項を2026年12月中に公開する予定</strong>と案内しているため、次の応募資格と締切は公開後にご確認ください。
          </p>
          <p className="text-xs text-text-muted mt-3">{CHECKED}に、花王の公式採用サイトと有価証券報告書で確認した内容です。確認した時点で、2028年度の募集要項は公開されていませんでした。</p>
        </div>

        <h2>新卒採用とキャリア採用の違い</h2>
        <Table
          right={false}
          head={["項目", "新卒採用（2027年度の条件）", "キャリア採用"]}
          rows={[
            ["応募できる人", "2023年4月〜2027年3月に大学・大学院を卒業（予定）。既卒3年まで、就労の有無は不問", "募集職種で即戦力となる専門性を持つ方"],
            ["職種の選び方", "コースと職種を選んで応募。選考の途中での変更は不可", "求人票ごとに応募、またはキャリア登録をして連絡を待つ"],
            ["配属", "専門性・希望・適性などから総合的に決定", "求人票に記載の配属先"],
            ["給与", "初任給は学部卒264,400円・修士了284,900円", "面接時の評価をもとに個別に設定"],
            ["入社時期", "新卒と同じ", "内定から約2か月後（相談可）"],
          ]}
        />
        <p className="mb-10">
          社会人経験が1〜2年で、応募したい職種の経験がまだ浅い方は新卒採用、経理・法務・デジタルなどの実務経験を生かしたい方はキャリア採用が合います。
          新卒採用では前職の経験が給与に反映されるとは案内されていないため、現在の年収と初任給を比べたうえで判断してください。
        </p>

        <h2>2027年度の新卒採用の募集職種と受付期間</h2>
        <p>2028年度の日程はまだ公開されていません。準備を始める時期の参考として、前年度の日程をまとめました。</p>
        <Table
          right={false}
          head={["コース", "主な職種", "受付期間（2026年）"]}
          rows={[
            ["専門職", "会計財務（経理）・人財戦略（人事）・ブランド法務・デジタル戦略（ITエンジニア）", "2月9日〜18日 12:00"],
            ["グローバルビジネス職", "日用品マーケティング・日用品商品開発・化粧品マーケティング／商品開発・ケミカル営業・購買・品質保証", "3月1日〜10日 12:00"],
            ["研究職・生産技術職", "材料科学・商品開発研究・生産技術開発など（理系の大学院修了予定者など）", "1月14日に受付開始。締切は分野により2月25日または3月12日"],
          ]}
        />
        <p className="mb-10">
          受付期間は、専門職とグローバルビジネス職でどちらも10日間でした。期日までにエントリーシートの提出と適性検査の受検の両方を終える必要があるため、在職中の方は年内から準備しておくと安心です。
          専門職とグローバルビジネス職は同時に応募できませんが、技術系と事務系の両方に応募することは認められています。なお、2027年度は法務部・クリエイティブ職・PR戦略の募集がありませんでした。募集職種は年度によって変わります。
        </p>

        <h2>キャリア採用に入社した人の年齢</h2>
        <Table
          head={["入社時の年齢", "割合"]}
          rows={[["20代", "10%"], ["30代前半", "35%"], ["30代後半", "27%"], ["40代", "26%"]]}
        />
        <p className="text-xs text-text-muted mb-4">※2022〜2024年の入社者のうち、花王での就業が1年以上の方（2025年調べ・公式のキャリア採用データ）。合計は端数処理により100%になりません。</p>
        <p className="mb-4">
          キャリア採用で入社した人は30代が62%を占め、20代は10人に1人です。公式のよくある質問でも、キャリア採用では「即戦力となりうるスペシャリティを持つ人財」を募集すると説明しています。
          卒業後3年以内の方は、キャリア採用だけに絞らず、新卒採用の対象に入っているうちに両方を検討することをおすすめします。
        </p>
        <p className="mb-10">
          全採用数に占めるキャリア採用の比率は、2022年48%・2023年56%・2024年60%・2025年51%です（有価証券報告書・花王グループの集計）。2027年の目標は50%で、採用のおよそ半分を経験者が占める状態が続いています。
        </p>

        <h2>キャリア採用の選考の流れ</h2>
        <Table
          right={false}
          head={["段階", "内容", "期間の目安"]}
          rows={[
            ["応募", "公式サイトのキャリア登録、または人材紹介会社（転職エージェント等）を通じた応募", "—"],
            ["書類選考", "登録内容や履歴書・職務経歴書で選考。キャリア登録の場合は、選考に進む方だけに連絡", "2週間前後"],
            ["面接", "原則2回。期間中に適性検査を受検", "1か月前後"],
            ["内定・入社", "入社条件の提示に同意すると内定。入社日は相談可", "内定から約2か月後"],
          ]}
        />
        <p className="mb-10">
          人材紹介会社によって扱う花王の求人は異なると案内されています。現在公開中の求人の一覧は、当サイトから内容を確認できなかったため、第二新卒を歓迎する求人の有無と件数は掲載していません。
        </p>

        <h2>応募前に確認したい3つの点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10">
          <li><strong>卒業した年月</strong>：2027年度は2023年4月以降の卒業が条件でした。2028年度の対象となる卒業時期は、募集要項の公開後に確認してください。</li>
          <li><strong>入社までの期間</strong>：新卒採用の入社は翌年度の春になります。早く転職したい方は、キャリア採用や他社の第二新卒採用との併願が現実的です。</li>
          <li><strong>勤務地</strong>：配属先を限定した採用は行っておらず、本社のほか、すみだ・和歌山・栃木・鹿島などの事業場に配属される場合があります。</li>
        </ul>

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
