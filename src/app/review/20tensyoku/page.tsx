import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/review/20tensyoku/" },
  title: "20代の転職相談所はどんな転職エージェント？求人6,804件と厚労省の就職者数で確認【2026年12月】",
  description:
    "ブラッシュアップ・ジャパンが運営する「20代の転職相談所」の求人6,804件を勤務地・職種・対象者別に集計しました。東京都・大阪府の割合、第二新卒・既卒向け求人の件数、厚生労働省に登録された就職者数と6か月以内の離職者の割合を確認できます。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "20代の転職相談所はどんな転職エージェント？求人6,804件と厚労省の就職者数で確認",
    description: "求人を勤務地・職種・対象者別に集計し、厚生労働省の登録情報で就職者数と早期離職の割合を確認しています。",
  },
};

const CHECKED = "2026年12月27日";
const TOTAL = 6804;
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

// 公式サイトの求人検索で条件を1つずつ指定したときの件数（2026年12月27日）
const TARGET: [string, number][] = [
  ["第二新卒", 6698],
  ["既卒", 5162],
  ["新卒", 577],
];
const AREA: [string, number][] = [
  ["東京都", 3682],
  ["大阪府", 1246],
  ["愛知県", 586],
  ["神奈川県", 580],
  ["埼玉県", 270],
  ["兵庫県", 263],
  ["千葉県", 139],
  ["京都府", 125],
  ["福岡県", 120],
  ["静岡県", 84],
];
const JOB: [string, number][] = [
  ["営業系", 3151],
  ["設計・開発系", 1327],
  ["SE・IT系", 1280],
  ["企画・マーケティング系", 1161],
  ["一般事務系", 1057],
  ["秘書・アシスタント系", 725],
  ["総務系", 457],
  ["販売・接客系", 430],
  ["編集・クリエイター系", 344],
  ["経理系", 329],
  ["人事系", 206],
  ["その他", 1788],
];
// 厚生労働省 人材サービス総合サイト ブラッシュアップ・ジャパン株式会社（13-ユ-080389）令和8年12月1日現在
const MHLW: [string, number, number, number][] = [
  ["令和2年度", 511, 511, 23],
  ["令和3年度", 494, 494, 28],
  ["令和4年度", 618, 618, 37],
  ["令和5年度", 524, 524, 35],
  ["令和6年度", 363, 363, 27],
];
const MHLW_URL =
  "https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/GICB102030.do?screenId=GICB102030&action=detail&detkey_Detail=13-%E3%83%A6-080389%2C1+++++";

const faq = [
  { q: "20代の転職相談所の評判はどうですか？", a: "当サイトでは、出典を確認できない口コミや評価点は掲載していません。公式サイトの求人検索では2026年12月27日時点で6,804件が表示され、勤務地は東京都3,682件（54.1%）、大阪府1,246件（18.3%）の順でした。厚生労働省の登録情報では、令和6年度の就職者は363人、6か月以内の離職者は27人（7.4%）です。" },
  { q: "運営会社はどこですか？", a: "ブラッシュアップ・ジャパン株式会社（2001年9月設立・東京都千代田区）です。有料職業紹介事業の許可番号は13-ユ-080389で、同社は既卒・第二新卒向けの「いい就職ドットコム」も運営しています。" },
  { q: "利用料はかかりますか？", a: "かかりません。公式サイトのよくある質問では、全てのサービスを無料で利用でき、運営費用は登録企業の採用予算でまかなっていると説明しています。" },
  { q: "既卒やフリーターでも使えますか？", a: "使えます。対象者別の検索では、既卒向けの求人が5,162件（75.9%）、第二新卒向けが6,698件（98.4%）ありました。なお、厚生労働省の登録情報では取扱職種が「専門的・技術的職業、管理的職業、事務的職業、販売の職業」となっており、製造・サービス職などは紹介の対象に含まれていません。" },
  { q: "面談はどこで受けられますか？", a: "東京（千代田区四番町）・大阪（北区芝田）・名古屋（西区名駅）に相談所があります。公式サイトの利用者の声にはオンライン面談の記載もあります。電話の受付時間は平日9時30分〜18時30分です。" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "20代の転職相談所 公式サイト（拠点・会員登録者数・電話受付時間）", url: "https://20tensyoku.jp/" },
  { label: "20代の転職相談所 求人検索（全件・対象者別・勤務地別・職種別）", url: "https://20tensyoku.jp/search/job.php" },
  { label: "20代の転職相談所 よくあるご質問（費用）", url: "https://20tensyoku.jp/faq/" },
  { label: "ブラッシュアップ・ジャパン株式会社 会社概要", url: "https://www.brushup-jp.com/company/gaiyou/" },
  { label: "厚生労働省 人材サービス総合サイト 職業紹介事業詳細（ブラッシュアップ・ジャパン株式会社・13-ユ-080389）", url: MHLW_URL },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "転職サービス解説", href: "/review/" }, { name: "20代の転職相談所" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">20代の転職相談所はどんな転職エージェント？求人6,804件と厚労省の就職者数で確認</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "6,804件", l: "求人検索に表示された件数" },
              { v: "72.4%", l: "東京都・大阪府の求人の割合" },
              { v: "363人", l: "令和6年度の就職者数（厚労省）" },
              { v: "7.4%", l: "6か月以内の離職者の割合（令和6年度）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">20代の転職相談所は、ブラッシュアップ・ジャパン株式会社が運営する<strong>20代・第二新卒・既卒向けの転職エージェント</strong>です。求人6,804件を当サイトで集計すると、<strong>東京都と大阪府で約7割</strong>を占め、職種は営業系が最多です。厚生労働省の登録情報では、年間の就職者は<strong>360〜620人前後</strong>で、6か月以内の離職者の割合は<strong>4〜7%台</strong>で推移しています。</p>
          <p className="text-xs text-text-muted mt-3">公式サイトの求人検索で条件を1つずつ指定したときの件数と、厚生労働省「人材サービス総合サイト」の登録内容を{CHECKED}に確認し、割合は当サイトで計算しました。出典を確認できない口コミ・評価点は掲載していません。</p>
        </div>

        <h2>20代の転職相談所の基本データ</h2>
        <Table
          head={["項目", "内容"]}
          align="ll"
          rows={[
            ["運営会社", "ブラッシュアップ・ジャパン株式会社（2001年9月設立・資本金1,250万円）"],
            ["有料職業紹介事業の許可", "13-ユ-080389（平成13年11月1日受理）"],
            ["取扱職種（厚労省の登録）", "専門的・技術的職業、管理的職業、事務的職業、販売の職業"],
            ["料金", "求職者は無料（登録企業の採用予算で運営）"],
            ["拠点", "東京（千代田区）・大阪（北区）・名古屋（西区）"],
            ["会員登録者数", "25万人（公式サイトの表記）"],
            ["電話受付", "平日9時30分〜18時30分"],
          ]}
        />
        <p className="text-xs text-text-muted mb-10">※20代の転職相談所 公式サイト、ブラッシュアップ・ジャパン株式会社 会社概要、厚生労働省 人材サービス総合サイト（{CHECKED}確認）。会員登録者数25万人は、会社概要では同社の「いい就職ドットコム」とあわせた記載になっており、20代の転職相談所単独の人数かどうかは公表されていません。</p>

        <h2>対象者別の求人数</h2>
        <Table head={["対象者", "求人数", "全体に占める割合"]} align="lrr" rows={TARGET.map(([a, c]) => [a, `${n(c)}件`, pct(c)])} />
        <p className="text-xs text-text-muted mb-4">※対象者を1つずつ指定したときの件数（{CHECKED}確認）。1つの求人が複数の対象者に該当します。求人検索の画面では件数を「求人企業」と表記しています。</p>
        <p className="mb-10">
          第二新卒向けの求人が6,698件（98.4%）とほぼ全件で、既卒向けも5,162件（75.9%）あります。卒業後に正社員経験がない人でも応募できる求人が多い構成です。新卒向けは577件（8.5%）にとどまります。
        </p>

        <h2>勤務地別の求人数</h2>
        <Table head={["勤務地", "求人数", "全体に占める割合"]} align="lrr" rows={AREA.map(([a, c]) => [a, `${n(c)}件`, pct(c)])} />
        <p className="text-xs text-text-muted mb-4">※都道府県を1つずつ指定したときの件数のうち上位10都府県（{CHECKED}確認）。1つの求人に複数の勤務地が付く場合があります。</p>
        <p className="mb-10">
          東京都が3,682件（54.1%）、大阪府が1,246件（18.3%）で、相談所のある東京・大阪・名古屋の3都府県（愛知県586件）に求人が集まっています。一方、47都道府県のうち19県は20件未満で、山形県・高知県は各8件でした。地方での転職を考えている場合は、地域に拠点のあるエージェントとの併用をおすすめします。
        </p>

        <h2>職種別の求人数</h2>
        <Table head={["職種", "求人数", "全体に占める割合"]} align="lrr" rows={JOB.map(([a, c]) => [a, `${n(c)}件`, pct(c)])} />
        <p className="text-xs text-text-muted mb-4">※職種を1つずつ指定したときの件数（{CHECKED}確認）。1つの求人が複数の職種に該当するため、合計は全体の件数を上回ります。</p>
        <p className="mb-10">
          営業系が3,151件（46.3%）で最も多く、設計・開発系（1,327件）、SE・IT系（1,280件）、企画・マーケティング系（1,161件）が続きます。一般事務系（1,057件）や秘書・アシスタント系（725件）など事務職の求人もあります。
          販売・接客系は430件で、厚生労働省に登録された取扱職種に「サービスの職業」が含まれていない点とあわせて、接客・サービス職を中心に探す場合は他のサービスも比べてください。
        </p>

        <h2>厚生労働省の登録情報で見る就職者数と早期離職</h2>
        <p className="mb-4">
          有料職業紹介事業者は、就職者数と、無期雇用で就職した人のうち6か月以内に離職した人数を、厚生労働省の人材サービス総合サイトに毎年登録しています。ブラッシュアップ・ジャパン株式会社（許可番号13-ユ-080389）の登録内容は次のとおりです。
        </p>
        <Table
          head={["情報登録年度", "就職者数", "うち無期雇用", "6か月以内の離職者", "離職者の割合（当サイト算出）"]}
          align="lrrrr"
          rows={MHLW.map(([y, a, b, d]) => [y, `${n(a)}人`, `${n(b)}人`, `${d}人`, `${((d / b) * 100).toFixed(1)}%`])}
        />
        <p className="text-xs text-text-muted mb-4">※厚生労働省「人材サービス総合サイト」職業紹介事業詳細（令和8年12月1日現在の掲載情報を{CHECKED}に確認）。就職者数は4か月以上の有期・無期雇用の合計で、4か月未満の有期雇用は各年度0人日です。離職者の割合は「6か月以内の離職者÷うち無期雇用」で当サイトが算出しました。令和6年度の「離職が判明せず」は「-」表示、令和7年度は未登録です。</p>
        <p className="mb-10">
          就職者はすべて無期雇用で、令和4年度の618人をピークに令和6年度は363人に減っています。6か月以内の離職者の割合は令和2年度の4.5%から令和6年度の7.4%へ少しずつ上がっています。
          許可番号は会社全体で1つのため、上の数値には「いい就職ドットコム」など同社の他の職業紹介も含まれると考えられます。
        </p>

        <h2>使う前に確認したい点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li><strong>三大都市圏が中心</strong>：求人の約7割が東京都・大阪府です。地方の求人は県によって数件〜数十件です。</li>
          <li><strong>取扱職種の範囲</strong>：厚生労働省の登録では、サービス職・製造職などは取扱職種に含まれていません。</li>
          <li><strong>同じ20代向けのサービスと比べる</strong>：<Link href="/review/mynavi-job20s/" className={link}>マイナビジョブ20&apos;s</Link>、<Link href="/review/uzuz/" className={link}>UZUZ</Link>、<Link href="/review/careerstart/" className={link}>キャリアスタート</Link>も厚生労働省の登録情報など同じ基準で比べられます。</li>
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
          <li><Link href="/review/careerstart/" className={link}>キャリアスタートはどんな転職エージェント？</Link></li>
          <li><Link href="/review/mynavi-job20s/" className={link}>マイナビジョブ20&apos;sの評判</Link></li>
          <li><Link href="/review/daini-agent-neo/" className={link}>第二新卒エージェントneoの口コミ・評判</Link></li>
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
