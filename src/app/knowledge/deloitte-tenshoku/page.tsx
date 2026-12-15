import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/deloitte-tenshoku/" },
  title: "デロイトへの転職｜公開求人643件を法人別・必須の経験年数別に集計・複数法人への同時応募は可能【2026年12月16日・公式採用サイトで確認】",
  description:
    "デロイト トーマツ グループへの転職について、公式採用サイトの公開求人643件を法人別・必須の経験年数別に集計しました。合同会社デロイト トーマツが284件で最多です。法人ごとの仕事と人員数、残業時間、選考の流れ、同時応募の可否、未経験可の求人の探し方も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "デロイトへの転職｜公開求人643件を法人別・必須の経験年数別に集計",
    description: "どの法人に応募するか、必須の経験年数、選考の流れ、同時応募の可否を公式情報で確認しています。",
  },
};

const CHECKED = "2026年12月16日";
const link = "text-teal font-bold hover:underline";

// 公式 Job search の公開求人643件（2026年12月16日 02:00更新）。必須欄に書かれた最短の経験年数で分類
// a=1〜2年 b=3〜4年 c=5年以上 x=年数の記載なし
const JOBS = [
  { k: "合同会社デロイト トーマツ（リスクアドバイザリー）", a: 8, b: 19, c: 3, x: 116 },
  { k: "有限責任監査法人トーマツ", a: 40, b: 23, c: 6, x: 45 },
  { k: "合同会社デロイト トーマツ（コンサルティング）", a: 7, b: 15, c: 7, x: 71 },
  { k: "デロイト トーマツ税理士法人", a: 23, b: 15, c: 26, x: 34 },
  { k: "デロイト トーマツ グループ合同会社", a: 8, b: 31, c: 10, x: 26 },
  { k: "合同会社デロイト トーマツ（ファイナンシャルアドバイザリー）", a: 3, b: 5, c: 3, x: 27 },
  { k: "デロイト トーマツ サイバー合同会社", a: 5, b: 2, c: 3, x: 18 },
  { k: "デロイト トーマツ ノード合同会社", a: 0, b: 1, c: 0, x: 15 },
  { k: "デロイト トーマツ ウェブサービス", a: 5, b: 2, c: 1, x: 1 },
  { k: "デロイト トーマツ ウェブレッジ", a: 2, b: 2, c: 0, x: 5 },
  { k: "DT弁護士法人", a: 0, b: 0, c: 1, x: 4 },
  { k: "デロイト トーマツ サービシーズ", a: 1, b: 1, c: 0, x: 3 },
];
const sum = (f: (j: (typeof JOBS)[number]) => number) => JOBS.reduce((s, j) => s + f(j), 0);
const rowTotal = (j: (typeof JOBS)[number]) => j.a + j.b + j.c + j.x;

const FIRMS = [
  { k: "合同会社デロイト トーマツ", d: "経営・業務・ITのコンサルティング、リスク管理、M&Aなどの財務助言", n: "約12,000名（子会社を含む）" },
  { k: "有限責任監査法人トーマツ", d: "会計監査・保証業務と、監査に関連する助言業務", n: "6,231人（2026年8月末）" },
  { k: "デロイト トーマツ税理士法人", d: "税務申告、国際税務、移転価格などの税務サービス", n: "1,160名（2026年5月末）" },
  { k: "デロイト トーマツ グループ合同会社", d: "グループの人事・経理・ITなどのコーポレート業務", n: "1,930名（2026年5月末）" },
  { k: "DT弁護士法人", d: "企業法務", n: "弁護士61名（2026年11月）" },
];

// 厚生労働省 女性の活躍推進企業データベース（2026年5月時点）
const WORK = [
  { k: "デロイト トーマツ税理士法人", ot: 24.5, mg: 35.7, g: 87.5 },
  { k: "有限責任監査法人トーマツ", ot: 20.6, mg: 26.4, g: 69.8 },
  { k: "合同会社デロイト トーマツ", ot: 11.5, mg: 18.4, g: 79.7 },
  { k: "デロイト トーマツ グループ合同会社", ot: 5.3, mg: 51.6, g: 77.9 },
  { k: "デロイト トーマツ サイバー合同会社", ot: 5.0, mg: 11.5, g: 73.8 },
];

const faq = [
  {
    q: "デロイトの複数の法人に同時に応募できますか？",
    a: "できます。公式の採用FAQでは、グループ内の複数法人への同時応募について「応募可能です。各々の法人のエントリーページよりご応募ください。」と案内しています。ある法人で不合格になったあとに、別の法人へ応募することも可能です。",
  },
  {
    q: "未経験でもデロイトに転職できますか？",
    a: "公式FAQでは、異業種・未経験からの応募も可能とされています。公開求人643件のうち「未経験」の語があるのは59件でした。ただし、資質の説明として使われている求人や、コンサルティングは未経験でもよいものの別の実務経験を求める求人も含まれます。",
  },
  {
    q: "デロイトに第二新卒の募集はありますか？",
    a: "公開求人643件のうち「第二新卒」の語があったのは1件で、公認会計士試験の短答式合格者などを対象にした経理業務の求人でした。第二新卒という枠を探すよりも、必須の経験年数が1〜2年の求人（102件）から探すほうが現実的です。",
  },
  {
    q: "公認会計士の資格がないと入れませんか？",
    a: "職種によります。監査法人トーマツの会計監査職の求人は、公認会計士または試験合格などが条件でした。一方、システム監査の求人には、資格を新たに取得する必要はないと書かれたものがあります。コンサルティングやコーポレート職では、資格を必須としない求人が多くあります。",
  },
  {
    q: "デロイトの平均年収は公表されていますか？",
    a: "当サイトが確認した公式ページ、公開求人、Impact Report 2025では、平均年収の公表は見当たりませんでした。求人で金額が書かれていたのも643件中12件だけで、主要な法人の求人には記載がありません。選考の中で職位と提示額を確認する必要があります。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const G = "https://www.deloitte.com/jp/ja/about/group/";
const sources = [
  { label: "デロイト トーマツ グループ キャリア採用サイト Job search（公開求人）", url: "https://deloittejapan.jposting.net/" },
  { label: "デロイト トーマツ グループ キャリア採用情報（選考プロセス・FAQ）", url: "https://www.deloitte.com/jp/ja/careers/experienced.html" },
  { label: "デロイト トーマツ グループ 3法人の合併の正式決定（2025年10月10日）", url: "https://www.deloitte.com/jp/ja/about/press-room/nr20251010.html" },
  { label: "合同会社デロイト トーマツ 法人概要", url: `${G}deloitte-tohmatsu-llc.html` },
  { label: "有限責任監査法人トーマツ 法人概要", url: `${G}deloitte-touche-tohmatsu.html` },
  { label: "デロイト トーマツ税理士法人 法人概要", url: `${G}deloitte-tohmatsu-tax.html` },
  { label: "デロイト トーマツ グループ合同会社 法人概要", url: `${G}deloitte-tohmatsu-group.html` },
  { label: "DT弁護士法人 法人概要", url: `${G}dt-legal-japan.html` },
  { label: "デロイト トーマツ グループ Impact Report 2025", url: "https://www.deloitte.com/content/dam/assets-zone1/jp/ja/docs/about/2025/dt-group-impact-report-2025.pdf" },
  { label: "厚生労働省「女性の活躍推進企業データベース」オープンデータ（2026年12月16日版）", url: "https://positive-ryouritsu.mhlw.go.jp/positivedb/opendata/" },
];
const td = "p-3 text-right whitespace-nowrap";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "デロイトへの転職" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            デロイトへの転職｜公開求人643件を法人別・必須の経験年数別に集計
          </h1>
          <p className="text-text-secondary leading-relaxed">
            デロイト トーマツ グループへの転職では、<strong>グループ全体ではなく、法人ごとに応募</strong>します。公式採用サイトの公開求人は643件で、最も多いのはコンサルティングなどを担う<strong>合同会社デロイト トーマツの284件</strong>です。
            必須の経験年数を書いている求人は278件で、そのうち最も多いのは3年以上の107件でした。<strong>複数の法人への同時応募は可能</strong>です。
          </p>
          <p className="text-xs text-text-muted mt-3">求人は採用サイトの2026年12月16日 2時更新分です。件数は毎日変わるため、応募の前に公式サイトでご確認ください。</p>
        </div>

        <h2>どの法人に応募するか</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">法人</th>
                <th className="p-3 text-left">主な仕事</th>
                <th className="p-3 text-left rounded-tr-lg">人員数</th>
              </tr>
            </thead>
            <tbody>
              {FIRMS.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3 font-bold text-navy">{x.k}</td>
                  <td className="p-3">{x.d}</td>
                  <td className="p-3">{x.n}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※人員数は各法人の概要ページの記載（{CHECKED}確認）。このほか、サイバーセキュリティやクラウドを専門にする法人があります。</p>
        <p className="mb-10">
          合同会社デロイト トーマツは、コンサルティング、ファイナンシャルアドバイザリー、リスクアドバイザリーの3法人が2025年12月1日に合併してできた会社です。採用サイトでは、合併前の区分が部門名として残っています。
          名前が似ている「デロイト トーマツ グループ合同会社」は、人事や経理などを担う別の法人です。応募の際は取り違えに注意が必要です。
        </p>

        <h2>法人別の求人数と必須の経験年数</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">法人（部門）</th>
                <th className={td}>1〜2年</th>
                <th className={td}>3〜4年</th>
                <th className={td}>5年以上</th>
                <th className={td}>記載なし</th>
                <th className={`${td} rounded-tr-lg`}>計</th>
              </tr>
            </thead>
            <tbody>
              {JOBS.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className={td}>{x.a}</td>
                  <td className={td}>{x.b}</td>
                  <td className={td}>{x.c}</td>
                  <td className={td}>{x.x}</td>
                  <td className={`${td} font-bold`}>{rowTotal(x)}</td>
                </tr>
              ))}
              <tr className="bg-warm-gray font-bold">
                <td className="p-3">計</td>
                <td className={td}>{sum((j) => j.a)}</td>
                <td className={td}>{sum((j) => j.b)}</td>
                <td className={td}>{sum((j) => j.c)}</td>
                <td className={td}>{sum((j) => j.x)}</td>
                <td className={td}>{sum(rowTotal)}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※公開求人643件の応募資格欄を当サイトで集計した値で、数件の誤差を含む可能性があります。職位ごとに年数が異なる求人は最も短い年数で数えています。説明会やインターンなどの案内が数件含まれます。</p>
        <p className="mb-10">
          年数の記載がない求人が{sum((j) => j.x)}件と半数を超えますが、経験が不要という意味ではありません。関連する業務の経験や専門知識を条件にしている求人が多くあります。
          経験1〜2年から応募できる求人の割合が高いのは、監査法人トーマツ（114件中40件）と税理士法人（98件中23件）です。コーポレート業務のグループ合同会社は、3年以上を求める求人が中心です。
        </p>

        <h2>未経験・第二新卒で応募できる求人</h2>
        <ul className="list-disc pl-6 space-y-2 mb-4 text-sm">
          <li>「未経験」の語がある求人は59件で、リスクアドバイザリー17件、監査法人トーマツ13件、税理士法人11件の順に多くあります。</li>
          <li>求人名に「未経験」と書かれているのは3件です。ITコンサルティング営業（ウェブレッジ）、量子・数理エンジニアリング（コンサルティング）、名古屋の移転価格コンサルティング（税理士法人）です。</li>
          <li>「第二新卒」の語がある求人は1件で、公認会計士試験の短答式合格者などが対象です。</li>
        </ul>
        <p className="mb-10">
          求人によっては「コンサル未経験」でも、事業会社でのプロジェクト経験などを条件にしています。「何が未経験でもよいのか」を応募資格欄で確認することが大切です。若手でコンサルティング業界を目指す方は、<Link href="/knowledge/dai2-shinsotsu-consul/" className={link}>第二新卒のコンサル転職</Link>で他社の条件も比べられます。
        </p>

        <h2>選考の流れと応募のルール</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li>面接は平均して2〜3回です。求人や経験によって、筆記試験、技術テスト、ケース面接が行われる場合があります。</li>
          <li>応募は求人ごとに、各法人のエントリーページから行います。</li>
          <li>複数法人への同時応募も、不合格後に別の法人へ応募することも可能です。</li>
          <li>同じ法人に再応募できるまでの期間は、確認した公式ページに記載が見当たりませんでした。再応募を考えている方は、応募先の法人に確認することをおすすめします。</li>
          <li>税理士法人は個別説明会を随時受け付けています。コンサルティング部門では、説明会と面接をまとめた選考会が開かれることがあります。</li>
        </ul>

        <h2>法人別の残業時間と女性管理職比率</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">法人</th>
                <th className={td}>平均残業（月）</th>
                <th className={td}>女性管理職</th>
                <th className={`${td} rounded-tr-lg`}>男女の賃金の差異</th>
              </tr>
            </thead>
            <tbody>
              {WORK.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className={td}>{x.ot.toFixed(1)}時間</td>
                  <td className={td}>{x.mg.toFixed(1)}%</td>
                  <td className={td}>{x.g.toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※各法人が厚生労働省のデータベースで公表している値（2026年5月時点）。賃金の差異は正規雇用の男性を100とした女性の割合です。</p>
        <p className="mb-10">
          同じグループでも、平均残業は月5.0時間から24.5時間まで差があります。平均値のため、繁忙期や担当する案件によって実際の時間は変わります。コンサルティング部門の働き方は<Link href="/knowledge/deloitte-consulting-gekimu/" className={link}>デロイト トーマツ コンサルティングは激務か</Link>、税理士法人の給与の情報は<Link href="/knowledge/deloitte-tax-nenshu/" className={link}>デロイト トーマツ税理士法人の年収</Link>で確認できます。
          採用の規模は大きく、2025年度（2024年6月〜2025年5月）のグループ全体の採用人数は新卒1,289人、中途2,050人でした。
        </p>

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
          <li><Link href="/knowledge/deloitte-consulting-gekimu/" className={link}>デロイト トーマツ コンサルティングは激務か</Link></li>
          <li><Link href="/knowledge/deloitte-tax-nenshu/" className={link}>デロイト トーマツ税理士法人の年収</Link></li>
          <li><Link href="/knowledge/kouninkaikeishi-tenshoku/" className={link}>公認会計士の転職</Link></li>
          <li><Link href="/knowledge/nenshu-ageru-houhou/" className={link}>年収を上げる方法</Link></li>
          <li><Link href="/industry/consulting/" className={link}>コンサル業界の転職</Link></li>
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
