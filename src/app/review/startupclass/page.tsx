import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/review/startupclass/" },
  title: "スタクラ（旧アマテラス）はどんな転職サービス？掲載求人2,326件を職種・勤務地で集計【2026年12月】",
  description:
    "スタートアップ専門の転職・副業サイト「スタクラ」（旧アマテラス）の掲載求人2,326件を職種別・勤務地別に集計しました。東京都の割合、業務委託（副業）の求人数、企業の審査基準、厚生労働省に登録された人材紹介の就職者数を確認できます。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "スタクラ（旧アマテラス）はどんな転職サービス？掲載求人2,326件を集計",
    description: "掲載求人を職種別・勤務地別に集計し、企業の審査基準と厚生労働省の登録情報を確認しています。",
  },
};

const CHECKED = "2026年12月27日";
const TOTAL = 2326;
const link = "text-teal font-bold hover:underline";
const n = (x: number) => x.toLocaleString("ja-JP");
const pct = (x: number) => `${((x / TOTAL) * 100).toFixed(1)}%`;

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

// 公式サイトの職種別・勤務地別の求人一覧ページに表示された件数（2026年12月27日）
const JOB: [string, number][] = [
  ["営業", 931],
  ["事業開発・営業企画", 732],
  ["エンジニア", 557],
  ["PM・PdM", 303],
  ["コンサルタント", 273],
  ["経営幹部", 258],
  ["管理部門", 245],
  ["マーケティング・広報", 201],
  ["研究・開発", 186],
  ["企画・リサーチ", 123],
  ["専門職", 57],
  ["デザイナー", 44],
];
const AREA: [string, number][] = [
  ["東京都", 1893],
  ["神奈川県", 85],
  ["大阪府", 71],
  ["京都府", 65],
  ["愛知県", 37],
  ["福岡県", 30],
  ["北海道", 20],
  ["宮城県", 18],
  ["茨城県", 16],
  ["滋賀県", 14],
  ["千葉県", 10],
];
// 厚生労働省 人材サービス総合サイト 株式会社スタートアップクラス（13-ユ-305094）令和8年12月1日現在
const MHLW: [string, number, number, number, number][] = [
  ["令和2年度", 51, 31, 0, 0],
  ["令和3年度", 21, 18, 184, 0],
  ["令和4年度", 0, 0, 0, 0],
  ["令和5年度", 5, 5, 14, 0],
  ["令和6年度", 8, 8, 10, 0],
];
const MHLW_URL =
  "https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/GICB102030.do?screenId=GICB102030&action=detail&detkey_Detail=13-%E3%83%A6-305094%2C1+++++";

const faq = [
  { q: "スタクラの評判はどうですか？", a: "当サイトでは、出典を確認できない口コミや評価点は掲載していません。公式サイトの掲載求人を集計すると、2026年12月27日時点で2,326件あり、職種では営業931件・事業開発・営業企画732件・エンジニア557件の順でした。勤務地に東京都を含む求人が1,893件（81.4%）を占めます。" },
  { q: "スタクラとアマテラスは同じサービスですか？", a: "同じサービスです。公式のお知らせ（2025年1月9日公開）によると、運営会社が株式会社アマテラスから株式会社スタートアップクラスに社名を変え、サービス名を「スタクラ」に変更しました。" },
  { q: "副業や業務委託の求人もありますか？", a: "あります。公式サイトの「業務委託（副業・フリーランス）」の求人一覧には、2026年12月27日時点で270件（全体の11.6%）が掲載されていました。会社沿革によると、2020年3月に副業・フリーランス向けにサービスを広げています。" },
  { q: "どのような企業が掲載されていますか？", a: "公式サイトによると、事業内容・ビジネスモデル・社会貢献性などの観点から独自に審査した企業を掲載しており、登録企業の約80%がシード・アーリー・ミドル（シリーズA）ステージ、約80%が社員数50名以下です。大企業の下請けや受託業務のみの企業は紹介しないとしています。" },
  { q: "利用料はかかりますか？", a: "公式サイトの新規会員登録は無料と表示されています。運営会社は有料職業紹介事業の許可（13-ユ-305094）を受けており、厚生労働省の登録情報では手数料「有」となっていますが、これは採用企業が支払う紹介手数料を指すものです。" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "スタクラ 求人一覧（掲載求人総数・職種別・勤務地別の求人一覧）", url: "https://startupclass.co.jp/online/jobs/" },
  { label: "スタクラ 業務委託（副業・フリーランス）の求人一覧", url: "https://startupclass.co.jp/online/jobs/categories/contract/" },
  { label: "株式会社スタートアップクラス 会社概要・沿革", url: "https://startupclass.co.jp/corporate/" },
  { label: "スタクラが選ばれる理由（企業の審査プロセス・登録企業のステージ）", url: "https://startupclass.co.jp/chooseus/" },
  { label: "株式会社アマテラスは、株式会社スタートアップクラスに社名を変更しました（2025年1月9日）", url: "https://startupclass.co.jp/news/%e4%bc%9a%e7%a4%be%e5%90%8d%e3%81%8a%e3%82%88%e3%81%b3%e3%82%b5%e3%83%bc%e3%83%93%e3%82%b9%e5%90%8d%e5%a4%89%e6%9b%b4%e3%81%ae%e3%81%8a%e7%9f%a5%e3%82%89%e3%81%9b/" },
  { label: "厚生労働省 人材サービス総合サイト 職業紹介事業詳細（株式会社スタートアップクラス・13-ユ-305094）", url: MHLW_URL },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "転職サービス解説", href: "/review/" }, { name: "スタクラ（旧アマテラス）" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">スタクラ（旧アマテラス）はどんな転職サービス？掲載求人2,326件を職種・勤務地で集計</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "2,326件", l: "掲載求人の総数" },
              { v: "81.4%", l: "勤務地に東京都を含む求人の割合" },
              { v: "270件", l: "業務委託（副業・フリーランス）の求人" },
              { v: "約80%", l: "シード〜シリーズAの登録企業（公式）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">スタクラは、株式会社スタートアップクラス（旧社名：株式会社アマテラス）が運営する<strong>スタートアップ・ベンチャー企業に特化した転職・副業サイト</strong>です。掲載求人2,326件を当サイトで集計すると、<strong>営業と事業開発・営業企画が上位</strong>で、勤務地は<strong>東京都を含む求人が約8割</strong>です。業務委託（副業・フリーランス）の求人も270件あります。</p>
          <p className="text-xs text-text-muted mt-3">公式サイトの職種別・勤務地別の求人一覧に表示された件数を{CHECKED}に確認し、割合は当サイトで計算しました。出典を確認できない口コミ・評価点は掲載していません。</p>
        </div>

        <h2>スタクラの基本データ</h2>
        <Table
          head={["項目", "内容"]}
          align="ll"
          rows={[
            ["運営会社", "株式会社スタートアップクラス（旧社名：株式会社アマテラス・2011年4月5日設立）"],
            ["名称の変更", "2025年1月に「アマテラス」から「スタクラ」に変更"],
            ["対象", "スタートアップ・ベンチャー企業への転職・副業を考えている人"],
            ["掲載求人数", "2,326件（うち業務委託270件）"],
            ["有料職業紹介事業の許可", "13-ユ-305094（平成23年7月1日受理）"],
            ["従業員数", "43名（業務委託・インターン含む・2026年9月現在）"],
            ["拠点", "東京オフィス（港区赤坂）・名古屋ブランチ（STATION Ai）"],
          ]}
        />
        <p className="text-xs text-text-muted mb-10">※株式会社スタートアップクラス 会社概要、厚生労働省 人材サービス総合サイト（{CHECKED}確認）。</p>

        <h2>職種別の掲載求人数</h2>
        <Table head={["職種", "求人数", "全体に占める割合"]} align="lrr" rows={JOB.map(([a, c]) => [a, `${n(c)}件`, pct(c)])} />
        <p className="text-xs text-text-muted mb-4">※職種別の求人一覧ページの件数（{CHECKED}確認）。1つの求人が複数の職種に該当するため、12職種の合計（3,910件）は全体の件数を上回ります。</p>
        <p className="mb-10">
          最も多いのは営業（931件・40.0%）、次いで事業開発・営業企画（732件・31.5%）です。PM・PdM（303件）や経営幹部（258件）の求人もあり、事業の立ち上げや経営に近い立場の募集が多い点が特徴です。
          エンジニアは557件（23.9%）で、IT・Web系の求人が中心の転職サイトと比べると、ビジネス職の比率が高い構成です。
        </p>

        <h2>勤務地別の掲載求人数</h2>
        <Table head={["勤務地", "求人数", "全体に占める割合"]} align="lrr" rows={AREA.map(([a, c]) => [a, `${n(c)}件`, pct(c)])} />
        <p className="text-xs text-text-muted mb-4">※公式サイトに勤務地別の一覧ページがある都道府県のみ掲載（{CHECKED}確認）。1つの求人に複数の勤務地が付く場合があります。</p>
        <p className="mb-10">
          東京都を含む求人が1,893件（81.4%）で、2位の神奈川県（85件）以下とは大きな差があります。大阪府71件、京都府65件、愛知県37件と、大都市圏以外の求人は少数です。東京都以外での転職を考えている場合は、地域の求人を扱う転職エージェントとの併用が向いています。
          なお、業務委託（副業・フリーランス）の求人が270件あり、勤務地にかかわらず副業として関わる方法もあります。
        </p>

        <h2>掲載企業の審査基準</h2>
        <p className="mb-4">公式サイトでは、次の5つの観点で企業を審査し、通過した企業だけを掲載するとしています。</p>
        <ul className="list-disc pl-6 space-y-1 mb-4 text-sm">
          <li>社会課題の解決に取り組んでいるか</li>
          <li>競争優位性となる強み（コア・コンピタンス）を持っているか</li>
          <li>既存のルールを壊し、新しい産業を生み出しているか</li>
          <li>対象とする市場規模が1,000億円以上あるか</li>
          <li>継続して利益を生む仕組み（マネタイズ）があるか</li>
        </ul>
        <p className="mb-10">
          反対に、大企業の下請けや受託業務のみの会社、事業に新規性・社会貢献性がない会社は紹介しないとしています。登録企業は約80%がシード・アーリー・ミドル（シリーズA）ステージ、約80%が社員数50名以下です。
          創業初期の企業が中心のため、給与水準や福利厚生、事業の継続性は企業ごとの差が大きいと考えられます。応募前に資金調達の状況や組織の規模を確認してください。
        </p>

        <h2>厚生労働省の登録情報で見る人材紹介の就職者数</h2>
        <p className="mb-4">
          有料職業紹介事業者は、就職者数と、無期雇用で就職した人のうち6か月以内に離職した人数を、厚生労働省の人材サービス総合サイトに毎年登録しています。株式会社スタートアップクラス（許可番号13-ユ-305094）の登録内容は次のとおりです。
        </p>
        <Table
          head={["情報登録年度", "就職者数（4か月以上の有期・無期）", "うち無期雇用", "4か月未満の有期（人日）", "6か月以内の離職者"]}
          align="lrrrr"
          rows={MHLW.map(([y, a, b, c, d]) => [y, `${a}人`, `${b}人`, `${c}人日`, `${d}人`])}
        />
        <p className="text-xs text-text-muted mb-4">※厚生労働省「人材サービス総合サイト」職業紹介事業詳細（令和8年12月1日現在の掲載情報を{CHECKED}に確認）。令和7年度は「-」表示で、確認時点では登録されていません。</p>
        <p className="mb-10">
          人材紹介としての就職者数は年に数人から数十人規模で、6か月以内の離職者は各年度0人と登録されています。スタクラの求人の多くは、登録者がサイト上で企業と直接やり取りする形で掲載されていると考えられ、上の数値は運営会社が人材紹介として仲介した分に限られる点に注意してください。
          サイト経由の転職者数の合計は公表されていません。
        </p>

        <h2>使う前に確認したい点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li><strong>ビジネス職が中心</strong>：営業・事業開発の求人が多く、エンジニア専門の求人数を重視する場合は<Link href="/review/green/" className={link}>Green</Link>などIT・Web系に強いサイトも比べてください。</li>
          <li><strong>東京都に集中</strong>：求人の約8割が東京都です。地方での転職では件数が限られます。</li>
          <li><strong>企業の規模</strong>：社員数50名以下の企業が中心です。大企業との待遇の違いは、当サイトの<Link href="/knowledge/venture-shushoku/" className={link}>ベンチャー企業に就職する前に確かめたいこと</Link>で公的統計をもとに比べています。</li>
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
          <li><Link href="/knowledge/venture-shushoku/" className={link}>ベンチャー企業に就職する前に確かめたいこと</Link></li>
          <li><Link href="/review/green/" className={link}>転職サイトGreenの評判</Link></li>
          <li><Link href="/review/wantedly/" className={link}>Wantedly（ウォンテッドリー）の評判</Link></li>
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
