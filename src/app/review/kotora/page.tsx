import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "コトラの評判は？厚労省の就職者数766人・6か月以内の離職と掲載求人38,276件を公式情報で確認【2026年12月】",
  description:
    "金融・コンサル・ハイクラスの転職エージェント「コトラ」を、厚生労働省の人材サービス総合サイト（就職者数・6か月以内の離職者数）と公式サイトの求人件数で確認しました。運営会社・許可番号・料金も掲載しています。",
  alternates: { canonical: "/review/kotora/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "コトラの評判は？厚労省の就職者数と掲載求人件数を公式情報で確認【2026年12月】",
    description: "株式会社コトラが運営する金融・コンサル・ハイクラス向け転職エージェントを一次情報で確認しています。",
  },
};

const CHECKED = "2026年12月7日";
const link = "text-teal font-bold hover:underline";
const n = (v: number) => v.toLocaleString("ja-JP");

const TOTAL = 38276;
const OPEN = 1243;
const CLOSED = 37033;

// 厚生労働省 人材サービス総合サイト（許可番号 13-ユ-010833・令和8年11月1日現在の掲載）
// 就職者＝4か月以上の有期および無期（うち無期は全年度で同数）・離職者＝無期雇用のうち就職後6か月以内
const MHLW = [
  { y: "令和2年度", hired: 344, quit: 22, unknown: 0 },
  { y: "令和3年度", hired: 496, quit: 19, unknown: 0 },
  { y: "令和4年度", hired: 713, quit: 21, unknown: 0 },
  { y: "令和5年度", hired: 735, quit: 23, unknown: 0 },
  { y: "令和6年度", hired: 701, quit: 31, unknown: 0 },
  { y: "令和7年度", hired: 766, quit: 15, unknown: 0 },
];
const rate = (q: number, h: number) => `${((q / h) * 100).toFixed(1)}%`;

// 同サイト「手数料実績率」（令和7年度・取扱業務の職種別）
const FEES = [
  { k: "経営・金融・保険の専門的職業", v: "33.2%" },
  { k: "法人・団体管理職員", v: "34.9%" },
  { k: "総務・人事・企画事務の職業", v: "33.3%" },
  { k: "情報処理・通信技術者（ソフトウェア開発を除く）", v: "36.1%" },
  { k: "その他の総務等事務の職業", v: "32.4%" },
];

const faqData = [
  {
    q: "コトラの評判は良いですか、悪いですか？",
    a: "当サイトでは、出典を確認できない口コミの集計は掲載していません。客観的に確認できる事実として、厚生労働省の人材サービス総合サイトでは、コトラ（許可番号 13-ユ-010833）の令和7年度の就職者数は766人、そのうち無期雇用で就職後6か月以内に離職した人は15人（当サイト計算で約2.0%）と掲載されています。職業紹介優良事業者の認定（第2102007号）も受けています。",
  },
  {
    q: "コトラはどんな人向けの転職エージェントですか？",
    a: "公式サイトでは「金融、コンサル、経営層、IT/DXエンジニア、製造業の転職支援に特化した転職支援サービス」と説明されています。厚生労働省のサイトに登録された得意とする職種は「金融、コンサルティング、経営幹部・管理系」です。対象の年収帯は公式には示されていませんが、求人検索の年収条件は「800万以下」から「2000万以上」までの区分になっています。",
  },
  {
    q: "コトラの利用は無料ですか？",
    a: "無料です。公式サイトのサービス案内に「ご登録から求人のご紹介、面接対策、内定後のフォローに至るまで費用は一切かかりません」とあり、紹介手数料は採用企業から受け取る仕組みと説明されています。",
  },
  {
    q: "コトラの求人はどれくらいありますか？",
    a: `${CHECKED}時点で、公式サイトのトップページに掲載求人数${n(TOTAL)}件と表示されていました。求人検索で数えると、公開求人が${n(OPEN)}件、非公開求人が${n(CLOSED)}件です。公式サイトには「当社の取り扱うハイクラス求人のうち約8割が非公開案件」とも記載されています。`,
  },
  {
    q: "登録しても支援を受けられないことはありますか？",
    a: "あります。公式サイトのよくある質問に「これまでのご経験とご希望の内容によってはご支援が困難な場合もあります」と記載されています。金融・コンサル以外の経験の方は、総合型の転職エージェントもあわせて登録しておくと求人を比較しやすくなります。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const sources = [
  { label: "コトラ 公式サイト トップページ（掲載求人数・約8割が非公開案件）", url: "https://www.kotora.jp/" },
  { label: "コトラ サービス案内（料金・面談・支援の流れ）", url: "https://www.kotora.jp/service/" },
  { label: "コトラ 求人検索（公開求人・非公開求人の件数）", url: "https://www.kotora.jp/job/search.php" },
  { label: "株式会社コトラ 会社概要（許可番号・資本金・代表者・認定）", url: "https://kotora.co.jp/company/summary/" },
  { label: "株式会社コトラ 沿革（設立・事業開始・受賞歴）", url: "https://kotora.co.jp/company/history" },
  { label: "株式会社コトラ People Fact book 2025（従業員数・平均年齢・平均年間給与）", url: "https://kotora.co.jp/wp2022/wp-content/uploads/2026/06/Kotora_People%20Fact%20book%202025.pdf" },
  { label: "厚生労働省 人材サービス総合サイト 職業紹介事業検索（許可番号 13-ユ-010833 で検索）", url: "https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/GICB101010.do?screenId=GICB101010&action=initDisp" },
];

const th = "bg-gray-50 text-left px-3 py-2 border-b w-36 whitespace-nowrap";
const td = "px-3 py-2 border-b";
const thc = "p-3 text-right";

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <Breadcrumb items={[{ name: "エージェント一覧", href: "/review/" }, { name: "コトラの評判" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            コトラの評判は？厚労省の就職者数766人・6か月以内の離職と掲載求人38,276件を公式情報で確認【2026年12月】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "766人", l: "就職者数（令和7年度・厚生労働省 人材サービス総合サイト）" },
              { v: rate(15, 766), l: "うち無期雇用で6か月以内に離職した割合（当サイト計算）" },
              { v: `${n(TOTAL)}件`, l: `掲載求人数（公式サイトの表示・${CHECKED}）` },
              { v: "無料", l: "求職者の利用料（公式サイトのサービス案内）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            コトラは、<strong>株式会社コトラが運営する金融・コンサルティング・経営層・IT/DXエンジニア・製造業向けの転職エージェント</strong>です。2003年に人材紹介事業を始め、職業紹介優良事業者の認定を受けています。
            厚生労働省の人材サービス総合サイトでは、令和7年度の就職者数が<strong>766人</strong>、無期雇用で就職後6か月以内に離職した人が15人と掲載されており、当サイトで計算した割合は約2.0%です。
            公式サイトの掲載求人数は{CHECKED}時点で{n(TOTAL)}件で、そのうち{n(CLOSED)}件が非公開求人でした。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に、コトラの公式サイト・株式会社コトラの会社サイト・厚生労働省の人材サービス総合サイトで確認した内容です。当サイトでは口コミ・評価点の創作や、出典のない体験談の掲載はしていません。
          </p>
        </div>

        <h2>コトラの基本データ【{CHECKED}確認】</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className={th}>運営会社</th><td className={td}>株式会社コトラ（東京都港区麻布台・代表取締役社長 大西利佳子・資本金1億円）</td></tr>
              <tr><th className={th}>設立・事業開始</th><td className={td}>2002年10月設立、2003年3月に人材紹介事業・ヘッドハンティング事業を開始（沿革）</td></tr>
              <tr><th className={th}>許可・認定</th><td className={td}>有料職業紹介事業 13-ユ-010833／労働者派遣事業 派13-011201／職業紹介優良事業者 第2102007号（初回認定 2016年3月31日）／プライバシーマーク 第17003183号</td></tr>
              <tr><th className={th}>得意とする職種</th><td className={td}>金融、コンサルティング、経営幹部・管理系（厚生労働省 人材サービス総合サイトの登録内容）</td></tr>
              <tr><th className={th}>主要取引先</th><td className={td}>金融業界 約1,600社・コンサル・監査法人 約400社・事業会社 約2,000社（会社概要の記載）</td></tr>
              <tr><th className={th}>利用料</th><td className={td}>無料（紹介手数料は採用企業が負担）</td></tr>
              <tr><th className={th}>面談</th><td className={td}>基本的にオンライン。登録後の連絡は「原則1営業日以内」と案内されています</td></tr>
              <tr><th className={th}>従業員</th><td className={td}>91名・平均年齢40.3歳・平均年間給与1,148万円（2025年12月末現在・People Fact book 2025）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          沿革には、日経転職版 AGENT AWARDS OF EXCELLENCE 2022 エグゼクティブ部門などの受賞歴が掲載されています。当サイトでは主催者側の発表までは確認していないため、会社の記載として紹介しています。
        </p>

        <h2>厚生労働省のデータで見る就職者数と6か月以内の離職</h2>
        <p>
          有料職業紹介事業者は、職業安定法にもとづき、紹介で就職した人の数と、そのうち無期雇用で6か月以内に離職した人の数を公開することになっています。コトラの掲載内容は次のとおりです。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年度</th>
                <th className={thc}>就職者数</th>
                <th className={thc}>6か月以内の離職者</th>
                <th className={thc}>離職が判明せず</th>
                <th className="p-3 text-right rounded-tr-lg">離職者の割合（当サイト計算）</th>
              </tr>
            </thead>
            <tbody>
              {MHLW.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className={thc}>{n(x.hired)}人</td>
                  <td className={thc}>{x.quit}人</td>
                  <td className={thc}>{x.unknown}人</td>
                  <td className={thc}>{rate(x.quit, x.hired)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※厚生労働省 人材サービス総合サイト（許可番号 13-ユ-010833・令和8年11月1日現在の掲載・{CHECKED}確認）。就職者数は4か月以上の有期雇用と無期雇用の合計で、全年度とも無期雇用の人数と同じです。割合は「6か月以内の離職者÷就職者数」で当サイトが計算したもので、厚生労働省が公表している率ではありません。直近の年度は、就職から6か月がたっていない人が含まれる可能性があります。
        </p>
        <p className="mb-10">
          就職者数は令和2年度の344人から令和7年度の766人まで、5年で2倍以上に増えています。6か月以内の離職者の割合は、令和3年度以降2〜4%台で推移しました（当サイト計算）。「離職が判明せず」は全年度0人で、就職後の状況を把握したうえで報告されていることがわかります。
        </p>

        <h2>掲載求人数と非公開求人の割合</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">区分</th>
                <th className={thc}>件数</th>
                <th className="p-3 text-right rounded-tr-lg">全体に対する割合（当サイト計算）</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">掲載求人数（トップページの表示）</td><td className={thc}>{n(TOTAL)}件</td><td className={thc}>100%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">公開求人</td><td className={thc}>{n(OPEN)}件</td><td className={thc}>{rate(OPEN, TOTAL)}</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">非公開求人</td><td className={thc}>{n(CLOSED)}件</td><td className={thc}>{rate(CLOSED, TOTAL)}</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※コトラ 公式サイトのトップページ（最終更新日 2026/12/07）と求人検索の公開・非公開の条件で表示された件数（{CHECKED}確認）。公開求人と非公開求人の合計は掲載求人数と一致します。</p>
        <p className="mb-10">
          公式サイトでは「当社の取り扱うハイクラス求人のうち約8割が非公開案件」と説明されていますが、求人検索で数えると非公開求人は全体の{rate(CLOSED, TOTAL)}でした。非公開求人は企業名や詳細が伏せられているため、内容は登録後にコンサルタントから紹介を受けて確認することになります。
        </p>

        <h2>手数料実績率（厚生労働省のデータ）</h2>
        <p>手数料実績率は、紹介した人の年収に対して採用企業から受け取った手数料の割合です。求職者が支払うものではありませんが、取り扱う職種の傾向を知る手がかりになります。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">取扱業務の職種</th>
                <th className="p-3 text-right rounded-tr-lg">令和7年度の手数料実績率</th>
              </tr>
            </thead>
            <tbody>
              {FEES.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className={thc}>{x.v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">※厚生労働省 人材サービス総合サイト（{CHECKED}確認）。掲載されている職種は、取り扱いの多い順に事業者が報告したものです。</p>

        <h2>コトラが向いている人・ほかのサービスも検討したい人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">向いている人</h3>
            <ul className="list-disc pl-5 text-sm space-y-1">
              <li>銀行・証券・保険・投資銀行などの金融機関で経験を積んできた方</li>
              <li>コンサルティングファーム・監査法人への転職、またはそこからの転職を考えている方</li>
              <li>経営幹部・管理部門のポジションを探している方</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">ほかのサービスも検討したい人</h3>
            <ul className="list-disc pl-5 text-sm space-y-1">
              <li>コンサル業界に絞って相談したい方 →<Link href="/review/myvision/" className="text-teal underline">MyVision</Link></li>
              <li>外資系・管理職の求人も幅広く見たい方 →<Link href="/review/jac/" className="text-teal underline">JACリクルートメント</Link></li>
              <li>M&amp;A・ファンドの求人を探したい方 →<Link href="/review/yamato-hc/" className="text-teal underline">ヤマトヒューマンキャピタル</Link></li>
            </ul>
          </div>
        </div>

        <h2>コトラ よくある質問</h2>
        <div className="mb-10">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <h2>まとめ</h2>
        <p className="mb-10">
          コトラは、株式会社コトラが運営する金融・コンサル・経営層向けの無料の転職エージェントです。厚生労働省のデータでは令和7年度の就職者数が766人、6か月以内の離職者の割合は約2.0%（当サイト計算）で、{CHECKED}時点の掲載求人{n(TOTAL)}件のうち約97%が非公開求人でした。
          金融・コンサルの経験を活かしたい方は候補になりますが、経験と希望によっては支援を受けられない場合もあるため、他の転職エージェントと併用して比べるとよいでしょう。
        </p>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/industry/consulting/" className={link}>コンサル転職におすすめの転職エージェント</Link></li>
          <li><Link href="/review/myvision/" className={link}>MyVisionの評判</Link></li>
          <li><Link href="/review/jac/" className={link}>JACリクルートメントの評判</Link></li>
          <li><Link href="/review/yamato-hc/" className={link}>ヤマトヒューマンキャピタルの評判</Link></li>
          <li><Link href="/review/rex-advisors/" className={link}>レックスアドバイザーズの評判</Link></li>
          <li><Link href="/review/" className={link}>転職エージェント一覧</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも{CHECKED}に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="nofollow noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
