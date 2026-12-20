import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/review/ten-ki/" },
  title: "転機の評判は？経営者との直接面談93.6%の条件、公開オファー例44件の年収、連絡が来ない場合の扱いを確認【2026年12月】",
  description:
    "ハイクラス向けの移籍支援サービス「転機」（レイサス株式会社）を公式サイトと厚生労働省の公開情報で確認しました。公開オファー例44件の年収と役職の集計、移籍実績8例、良い評判と悪い評判、登録しても連絡が来ない場合の扱いを掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "転機の評判は？公開オファー例44件の年収と口コミを確認【2026年12月】",
    description: "レイサス株式会社が運営するハイクラス向け移籍支援サービス「転機」を一次情報で確認しています。",
  },
};

const CHECKED = "2026年12月17日";
const B = "https://ten-ki.jp";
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

// 公式「オファー例」44件のうち、顧問案件を除く32件の想定年収（万円・公式一覧の表示）
const SALARY = [1800, 2500, 1500, 3500, 2000, 1500, 2500, 1800, 1500, 1300, 3000, 1500, 1800, 1200, 1500, 1200, 2500, 1200, 1300, 1500, 2200, 1800, 1300, 1800, 2000, 1500, 2000, 1500, 1500, 1100, 1300, 1200];
const ADVISOR = 12;
const ALL = SALARY.length + ADVISOR;
const cnt = (lo: number, hi: number) => SALARY.filter((v) => v >= lo && v < hi).length;
const sorted = [...SALARY].sort((a, b) => a - b);
const median = (sorted[15] + sorted[16]) / 2;
const n = (v: number) => v.toLocaleString("ja-JP");
const share = (v: number) => `${((v / SALARY.length) * 100).toFixed(1)}%`;

// 公式「移籍実績」の8例 [年代, 移籍前, 年収, 移籍後, 年収]（万円）
const CASES: [string, string, number, string, number][] = [
  ["50代", "執行役員", 2000, "専務執行役員", 2400],
  ["60代", "執行役員", 2500, "常務執行役員", 3000],
  ["50代", "部長", 1300, "IPO準備室長", 1700],
  ["50代", "副部長", 1800, "執行役員", 2880],
  ["40代", "専務取締役", 1200, "取締役副社長", 2000],
  ["50代", "CTO", 1300, "上席執行役員", 1700],
  ["60代", "部長", 1700, "部長", 1850],
  ["40代", "副本部長", 1450, "執行役員", 1710],
];

const faq = [
  {
    q: "転機の利用に料金はかかりますか？",
    a: "公式のよくあるご質問では「ご利用に料金は一切発生いたしません」と案内しています。利用規約には、将来的に有料プランを用意する場合があること、利用者が同意しない限り請求は行わないことも書かれています。",
  },
  {
    q: "転機に登録しても連絡が来ないのはなぜですか？",
    a: "経歴や要望に合う案件がない場合は連絡をしないと、公式サイトに明記されています。紹介できる案件が見つかってから、メールまたは電話で案内する仕組みです。連絡がないことは、登録の不備を意味するものではありません。",
  },
  {
    q: "転機では必ず経営者と面談できますか？",
    a: "必ずではありません。公式は、経営者との直接面談の実施率を93.6%（2018年1月〜2025年10月実績）と公表しています。口コミには、最高責任者には会えなかったという声もあるため、面談の前に相手の役職を担当エージェントに確認してください。",
  },
  {
    q: "転機の対象になるのはどのような人ですか？",
    a: "公式サイトは、社長・取締役・事業責任者として活躍中の方、またはその経験がある方を対象としています。確認した公式ページに、年齢や年収の条件は書かれていませんでした。掲載されている移籍実績の8例は、すべて40代〜60代です。",
  },
];
const related: [string, string][] = [
  ["ハイクラス向けの転職エージェント", "/type/high-class/"],
  ["CFOへの転職", "/knowledge/cfo-tenshoku/"],
  ["ビズリーチの評判", "/review/bizreach/"],
  ["JACリクルートメントの評判", "/review/jac/"],
  ["プロフェッショナルバンクの評判", "/review/professional-bank/"],
  ["顧問バンクはどんなサービス？（顧問として登録する条件）", "/review/komon-bank/"],
];
const sources: [string, string][] = [
  ["転機 公式サイト", `${B}/`],
  ["転機 サービス紹介", `${B}/other/about`],
  ["転機 オファー例", `${B}/job`],
  ["転機 移籍実績例", `${B}/other/success`],
  ["転機 よくあるご質問", `${B}/other/faq`],
  ["転機 運営会社", `${B}/other/company`],
  ["転機 ご利用規約", `${B}/other/agreement`],
  ["厚生労働省 人材サービス総合サイト（許可番号 13-ユ-305910 で検索）", "https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/GICB101010.do?screenId=GICB101010&action=initDisp"],
  ["イーデス転職「転機の評判・口コミは？」（2026年11月18日更新）", "https://www.a-tm.co.jp/top/job-change/tenshoku-agent/ten-ki/"],
];
const th = "bg-gray-50 text-left px-3 py-2 border-b w-36 whitespace-nowrap";
const td = "px-3 py-2 border-b";

export default function Page() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "エージェント一覧", href: "/review/" }, { name: "転機の評判" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            転機の評判は？公開オファー例44件の年収と、連絡が来ない場合の扱いを確認【2026年12月】
          </h1>
          <p className="text-text-secondary leading-relaxed">
            転機は、<strong>役員・部長クラスの経験がある方に向いた移籍支援サービス</strong>です。人事担当者ではなく経営者と面談できる点を特徴とし、公開されているオファー例の想定年収は1,100万〜3,500万円です。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            一方、口コミには「面談の後、案件を紹介されなかった」「最高責任者には会えなかった」という声があります。公式も<strong>合う案件がなければ連絡しない</strong>と案内しているため、ほかのサービスとの併用をおすすめします。
          </p>
          <p className="text-xs text-text-muted mt-3">{CHECKED}に、公式サイト・厚生労働省の公開情報・口コミを掲載する第三者のサイトで確認した内容です。</p>
        </div>

        <h2>転機の基本データ</h2>
        <div className="overflow-x-auto mb-10">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className={th}>運営会社</th><td className={td}>レイサス株式会社（1997年10月1日創業・東京都中央区京橋）</td></tr>
              <tr><th className={th}>許可</th><td className={td}>有料職業紹介事業 13-ユ-305910（2013年4月1日許可）</td></tr>
              <tr><th className={th}>グループの規模</th><td className={td}>売上高634億円（2026年9月期）・従業員3,185名</td></tr>
              <tr><th className={th}>対象</th><td className={td}>社長・取締役・事業責任者として活躍中の方、またはその経験がある方</td></tr>
              <tr><th className={th}>料金</th><td className={td}>無料</td></tr>
              <tr><th className={th}>返戻金制度</th><td className={td}>なし（厚生労働省サイトの登録内容。早期離職時に求人企業へ手数料を返す制度）</td></tr>
              <tr><th className={th}>移籍後の役職</th><td className={td}>取締役以上31.5%・部長職以上53.7%（公式・2024年実績）</td></tr>
            </tbody>
          </table>
        </div>

        <h2>公開オファー例{ALL}件の年収と内容</h2>
        <p>公式サイトの「オファー例」に掲載されている{ALL}件を、当サイトで1件ずつ数えました。役員・部長クラスの案件が{SALARY.length}件、顧問案件が{ADVISOR}件です。</p>
        <Table
          head={["想定年収（顧問案件を除く）", "件数", "割合"]}
          rows={[
            ["1,100万〜1,400万円台", `${cnt(1100, 1500)}件`, share(cnt(1100, 1500))],
            ["1,500万〜1,900万円台", `${cnt(1500, 2000)}件`, share(cnt(1500, 2000))],
            ["2,000万〜2,400万円台", `${cnt(2000, 2500)}件`, share(cnt(2000, 2500))],
            ["2,500万円以上", `${cnt(2500, 9999)}件`, share(cnt(2500, 9999))],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※公式の一覧に表示された金額による集計です。トップページでは同じ案件が「2500〜3000万円」のように幅で示されているため、一覧の金額は下限とみられます。公式は、一部の情報を伏せた案件を含む「一例」としており、現在募集中の件数を示すものではありません。</p>
        <p className="mb-10">
          中央値は{n(median)}万円で、2,000万円以上の案件は{share(cnt(2000, 9999))}です。売上高300億円以下の企業の案件が多く、大企業の部長職というより、中堅企業の経営幹部を担う案件が中心です。
          顧問案件は月2回または月4回からの支援で、月額報酬は15万〜150万円の範囲です。現在の仕事を続けながら知見を生かしたい方の選択肢になります。
        </p>

        <h2>公式の移籍実績8例</h2>
        <Table
          head={["年代", "移籍前", "年収", "移籍後", "年収", "増加額"]}
          rows={CASES.map((x) => [x[0], x[1], `${n(x[2])}万円`, x[3], `${n(x[4])}万円`, `＋${n(x[4] - x[2])}万円`])}
        />
        <p className="mb-10">
          8例すべてで年収が上がり、増加額は150万〜1,080万円です。ただし、公式が選んで掲載した事例のため、利用者全体の平均ではありません。
          年代は40代が2例、50代が4例、60代が2例で、移籍前の時点で部長級以上の役職に就いていた方がほとんどです。
        </p>

        <h2>転機の良い評判と悪い評判</h2>
        <p>第三者のサイト「イーデス転職」が掲載している口コミ（別サイトからの引用と、同サイトの独自調査）の内容を、当サイトで要約しました。</p>
        <Table
          right={false}
          head={["良い評判", "悪い評判"]}
          rows={[
            ["経営者と直接話し、求められる役割や会社の方向性まで確認できた", "2時間近い面談の後、問い合わせても連絡がなく、案件を紹介されなかった"],
            ["2社の面接に役員と代表取締役が出席し、1社に移って年収も上がった", "最高責任者には会えず、部長や役職のない社員との面談だった"],
            ["ほかのサービスで紹介が減る中、希望に近い案件の紹介が続いた", "相応の経歴がないと、経営者との面談までたどり着くのが難しい"],
            ["中高年向けの案件が多い（50代）", "案件が都市部に偏りがちで、地方の枠を増やしてほしい（50代）"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※口コミの投稿時期は記載されていません。イーデス転職は転機への登録リンクを掲載しているサイトです。件数が少なく、評判全体の傾向を示すものではありません。</p>
        <p className="mb-10">
          評判が分かれる主な点は、案件の紹介があるかどうかです。経営幹部の経験があり、条件に合う案件が出た方からは高く評価される一方、合う案件がない場合は連絡が途切れたように感じやすい仕組みといえます。
        </p>

        <h2>厚生労働省サイトの就職者数は「0」と表示</h2>
        <p className="mb-10">
          職業紹介事業者は、就職者数などを厚生労働省の人材サービス総合サイトで公開しています。レイサス株式会社の欄は、令和2年度から令和7年度まで、就職者数がいずれも「0」と表示されていました（2026年12月1日現在の情報）。
          公式サイトが公表している移籍実績とは一致しませんが、<strong>理由は確認できていません</strong>。実績を重視する方は、直近の成約件数や、希望する業種・役職での実績を、担当エージェントに直接確認してください。
        </p>

        <h2>登録から入社までの流れと注意点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10">
          <li><strong>流れ</strong>：登録 → 面談の案内（メールまたは電話） → エージェントとの面談 → 経営者との面談 → 内定承諾 → 入社の順です。面談にはエージェントが同席し、条件の交渉も代行します。</li>
          <li><strong>連絡は合う案件がある場合だけ</strong>：希望する条件を伝える「移籍検討条件のリクエスト」もありますが、合う案件が見つかったときに提案される仕組みです。</li>
          <li><strong>特定の企業に知られたくない場合</strong>：登録情報を見せたくない企業があれば、事務局への個別の連絡が必要です。現在の勤務先や取引先は、登録後早めに伝えてください。</li>
          <li><strong>退会</strong>：マイページから手続きでき、完了まで5営業日程度かかる場合があります。</li>
          <li><strong>不審な連絡</strong>：公式は、社名をかたって副業を紹介するメッセージへの注意を呼びかけています。保証金や登録料を請求することはないと案内しています。</li>
        </ul>

        <h2>転機が向いている方・向いていない方</h2>
        <Table
          right={false}
          head={["向いている方", "向いていない方"]}
          rows={[
            ["役員・事業責任者・部長などの経験がある", "役職の経験がなく、これから管理職を目指す"],
            ["中堅企業の経営幹部や後継者候補に関心がある", "多くの求人を自分で検索して比べたい"],
            ["急がず、条件に合う案件を待てる", "転職の時期が決まっていて、早く進めたい"],
          ]}
        />
        <p className="mb-10">
          期限を決めて転職したい方は、求人を検索できるサービスを主に使い、転機は経営幹部の案件を待つための併用先と考えると使いやすくなります。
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
