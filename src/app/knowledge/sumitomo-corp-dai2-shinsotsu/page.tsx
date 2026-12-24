import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/sumitomo-corp-dai2-shinsotsu/" },
  title: "住友商事に第二新卒で入れる？新卒採用は「就労経験がないこと」が条件・キャリア採用13件の応募条件を集計【公式で確認】",
  description:
    "住友商事に第二新卒で応募できるかを公式の募集要項で確認しました。2028年度の新卒採用は就労経験がないことが条件で、職歴がある人はキャリア採用（四大卒・就労経験あり）が窓口です。公開中のキャリア採用13件の必須経験・英語力を当サイトで集計し、過去5年の採用人数も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "住友商事に第二新卒で入れる？新卒採用とキャリア採用13件の条件を公式で確認",
    description: "新卒採用とキャリア採用の応募条件、公開求人13件の必須経験と英語力、採用人数の推移を公式資料で確認しています。",
  },
};

const CHECKED = "2026年12月24日";
const link = "text-teal font-bold hover:underline";

// 住友商事 キャリア採用の公開求人（job.axol.jp/hy/c/sumitomocorp/job/list・2026年12月24日に全14件を取得し、キャリア登録の案内1件を除く13件を当サイトで分類）
// years＝MUST要件に書かれた経験年数（無ければ null）、eng＝英語力の扱い（MUST／WANT／記載なし）
const JOBS = [
  { k: "法務ガバナンス部（法務コンプライアンス／文書ガバナンス）", must: "企業法務の経験", years: "原則5年以上", eng: "WANT（TOEIC860点以上相当）" },
  { k: "主計部", must: "経理領域（制度会計・税務を含む）の経験", years: "8年以上", eng: "MUST（TOEIC L/R 730以上）" },
  { k: "IT企画推進部", must: "ITプロジェクトのPM相当の実務経験、またはIT企業・コンサルでの実務＋マネジメント経験", years: "2年以上／5年以上", eng: "MUST（TOEIC730点以上）" },
  { k: "デジタル戦略推進部（DXセンター）", must: "デジタル・AI領域の実務経験", years: "3年以上（目安）", eng: "MUST（TOEIC730点以上）" },
  { k: "コモディティビジネスSBU", must: "金融・市況商品トレーディングの実務経験", years: "3年超", eng: "MUST（TOEIC730点以上）" },
  { k: "エレクトロニクスSBU 電子・機能材ユニット", must: "社会人経験、半導体業界の営業、貿易実務、リーダー経験", years: "社会人10年程度以上（貿易実務3年以上）", eng: "MUST（ビジネスレベル）" },
  { k: "グローバル都市開発SBU 海外不動産事業ユニット", must: "海外での不動産開発の物件取得・事業推進経験", years: null, eng: "MUST（TOEIC730点以上）" },
  { k: "不動産SBU", must: "不動産事業の開発実務・事業推進の経験", years: null, eng: "WANT（TOEIC730点以上・未達でも意欲があれば可）" },
  { k: "不動産SBU ビル事業ユニット", must: "オフィスビル・ホテル（住宅も可）の開発実務・事業推進の経験", years: null, eng: "WANT（TOEIC730点以上・未達でも意欲があれば可）" },
  { k: "デジタルSBU", must: "デジタル・IT領域の事業投資やM&AのPM経験", years: null, eng: "WANT（TOEIC800点以上）" },
  { k: "自動車流通販売SBU 自動車流通DXユニット", must: "PMBOK準拠のPM経験（3件以上）、PgMO経験", years: null, eng: "記載なし" },
  { k: "国内エネルギーソリューションSBU 洋上風力発電事業ユニット", must: "再エネ発電事業の実務経験", years: null, eng: "WANT（TOEIC800点以上目安）" },
  { k: "プロジェクト・プロモーション＆マネジメントユニット", must: "インフラ・エネルギー関連プロジェクトや分散型エネルギー等の知見・経験", years: null, eng: "WANT（TOEIC800点以上）" },
];
const WITH_YEARS = JOBS.filter((x) => x.years !== null).length;
const ENG_MUST = JOBS.filter((x) => x.eng.startsWith("MUST")).length;
const ENG_WANT = JOBS.filter((x) => x.eng.startsWith("WANT")).length;

// 住友商事 統合報告・サステナビリティサイト「人的資本」（新卒/キャリア採用人数・医療従事職含む）
const HIRES = [
  { y: "2021年度", n: 106, c: 20, r: "16%" },
  { y: "2022年度", n: 101, c: 75, r: "43%" },
  { y: "2023年度", n: 100, c: 88, r: "47%" },
  { y: "2024年度", n: 98, c: 64, r: "40%" },
  { y: "2025年度", n: 100, c: 52, r: "34%" },
];

const faq = [
  { q: "住友商事に第二新卒の採用枠はありますか？", a: "「第二新卒」という名前の採用枠は、2026年12月24日に確認した採用サイトには見当たりませんでした。2028年度入社の新卒採用は「就労経験（実務経験）がないこと」が応募条件のため、正社員などで働いた経験がある人はキャリア採用が窓口になります。" },
  { q: "既卒でも住友商事の新卒採用に応募できますか？", a: "2028年度入社の募集要項では、2028年3月末までに四年制大学または大学院を卒業・修了（見込みを含む）していて、就労経験がないことが条件です。卒業時期の下限は書かれていないため、就労経験のない既卒者は応募の対象と読めます。最終的な可否は採用窓口でご確認ください。" },
  { q: "社会人2〜3年目でも住友商事のキャリア採用に応募できますか？", a: "応募資格は「四年制大学または大学院を卒業していること」「就労経験（実務経験）のあること」の2つで、年齢制限もありません。ただし、公開中の13件はすべて特定分野の実務経験をMUST要件にしており、経験年数を明記した6件は2年以上〜10年程度以上を求めています。社会人2〜3年目では、経験年数の書かれていない求人で専門の経験が合うかが目安になります。" },
  { q: "住友商事のキャリア採用は年に何人ですか？", a: "住友商事の公表資料では、キャリア採用は2021年度20人、2022年度75人、2023年度88人、2024年度64人、2025年度52人です。新卒を含む採用者に占めるキャリア採用の比率は2025年度で34%です。" },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "住友商事 新卒採用 募集要項（2028年度入社）", url: "https://sumitomocorp-recruiting.com/recruit/new-graduate/description/" },
  { label: "住友商事 新卒採用 FAQ", url: "https://sumitomocorp-recruiting.com/recruit/new-graduate-faq/" },
  { label: "住友商事 キャリア採用 募集要項", url: "https://sumitomocorp-recruiting.com/recruit/career/" },
  { label: "住友商事 キャリア採用 FAQ", url: "https://sumitomocorp-recruiting.com/recruit/career-faq/" },
  { label: "住友商事 キャリア採用 職種一覧（公開求人）", url: "https://job.axol.jp/hy/c/sumitomocorp/job/list" },
  { label: "住友商事 統合報告・サステナビリティ「人的資本」（新卒/キャリア採用人数）", url: "https://sumitomocorp.disclosure.site/ja/themes/31" },
  { label: "厚生労働省 女性の活躍推進企業データベース オープンデータ（2026年12月23日版）", url: "https://positive-ryouritsu.mhlw.go.jp/positivedb/opendata/" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "住友商事に第二新卒で入れるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">住友商事に第二新卒で入れる？新卒採用は「就労経験がないこと」が条件・キャリア採用13件の応募条件を集計【公式で確認】</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "就労経験なし", l: "2028年度入社 新卒採用の応募条件" },
              { v: `${JOBS.length}件`, l: "公開中のキャリア採用（12/24時点）" },
              { v: `${WITH_YEARS}件`, l: "MUST要件に経験年数の明記がある求人" },
              { v: "52人", l: "2025年度のキャリア採用人数" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            住友商事の2028年度入社の新卒採用は、応募条件に<strong>「就労経験（実務経験）がないこと」</strong>が入っています。正社員などで働いた経験がある第二新卒は、新卒採用ではなく<strong>キャリア採用</strong>（四年制大学・大学院卒で就労経験がある人）が窓口です。
            ただし、2026年12月24日時点で公開されていたキャリア採用13件は、いずれも特定分野の実務経験をMUST要件にしており、職種未経験から応募できる求人はありませんでした（当サイト集計）。
          </p>
          <p className="text-xs text-text-muted mt-3">住友商事の採用サイト・公開求人・統合報告サイトを{CHECKED}に確認しました。募集する組織と条件は随時変わります。</p>
        </div>

        <h2>第二新卒が使える窓口の比較</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left min-w-[7rem]">採用の区分</th>
                <th className="p-3 text-left min-w-[10rem]">応募条件</th>
                <th className="p-3 text-left min-w-[8rem]">第二新卒の応募</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="p-3 font-bold">新卒採用（2028年度入社・プロフェッショナル職）</td>
                <td className="p-3">2028年3月末までに四年制大学・大学院を卒業・修了（見込み含む）、かつ就労経験（実務経験）がないこと</td>
                <td className="p-3">就労経験があると対象外。就労経験のない既卒者は条件上対象</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3 font-bold">キャリア採用（プロフェッショナル職）</td>
                <td className="p-3">四年制大学・大学院を卒業、かつ就労経験（実務経験）があること。年齢制限なし</td>
                <td className="p-3">応募はできるが、各求人のMUST要件（専門の実務経験）を満たす必要がある</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3 font-bold">キャリア登録</td>
                <td className="p-3">経歴を登録し、合う組織の募集があったときに採用担当から案内を受ける仕組み（有効期限1年）</td>
                <td className="p-3">登録はできる。連絡は募集職種に合うと判断された人だけ</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">※住友商事 新卒採用 募集要項（2026年12月現在）、キャリア採用 募集要項（2026年4月現在）。新卒採用の採用予定数は100名程度です。</p>

        <h2>公開中のキャリア採用13件の応募条件（当サイト集計）</h2>
        <p className="mb-4">
          住友商事の公開求人ページに掲載されていた14件から、キャリア登録の案内1件を除く13件のMUST要件（必須条件）と英語力の扱いを、当サイトで読み取って整理しました。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left min-w-[10rem]">募集組織</th>
                <th className="p-3 text-left min-w-[12rem]">MUST要件の主な経験</th>
                <th className="p-3 text-left min-w-[7rem]">経験年数</th>
                <th className="p-3 text-left min-w-[8rem]">英語力</th>
              </tr>
            </thead>
            <tbody>
              {JOBS.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3">{x.must}</td>
                  <td className="p-3">{x.years ?? "明記なし"}</td>
                  <td className="p-3">{x.eng}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※{CHECKED}時点の公開求人。「MUST」は応募資格のMUST要件、「WANT」は歓迎要件に英語力が書かれているものです。要件の要約は当サイトによるもので、正確な条件は各求人ページでご確認ください。</p>
        <ul className="mb-4 space-y-1">
          <li>経験年数を明記した求人は{WITH_YEARS}件で、最も短いのはIT企画推進部の「プロジェクトマネージャー相当の実務経験2年以上」、最も長いのは電子・機能材ユニットの「社会人経験10年程度以上」です。</li>
          <li>残る{JOBS.length - WITH_YEARS}件も年数は書かれていませんが、不動産開発・再エネ発電事業・PMなど特定分野の実務経験がMUST要件です。「未経験歓迎」と書かれた求人はありませんでした。</li>
          <li>英語力は{ENG_MUST}件がMUST要件（多くはTOEIC730点以上）、{ENG_WANT}件が歓迎要件、1件が記載なしでした。</li>
        </ul>
        <p className="mb-10">
          社会人2〜3年目で応募を考える場合は、経験年数が書かれていない求人のうち、自分の担当業務とMUST要件の分野が一致するものが現実的な候補です。
          合う求人が無いときは、キャリア登録をしておくと、経歴に合う組織の募集が出たときに案内を受けられます。
        </p>

        <h2>新卒採用とキャリア採用の人数の推移</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left">年度</th>
                <th className="p-3 text-right">新卒</th>
                <th className="p-3 text-right">キャリア</th>
                <th className="p-3 text-right">キャリア採用比率</th>
              </tr>
            </thead>
            <tbody>
              {HIRES.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className="p-3 text-right">{x.n}人</td>
                  <td className="p-3 text-right font-bold text-navy">{x.c}人</td>
                  <td className="p-3 text-right">{x.r}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※住友商事 統合報告・サステナビリティサイト「人的資本」。医療従事職を含みます。キャリア採用比率は各年度に採用した正規雇用労働者に占めるキャリア採用者の比率です。</p>
        <p className="mb-10">
          キャリア採用は2023年度の88人をピークに、2025年度は52人でした。同社は、2026年4月時点で全管理職に占めるキャリア採用者の割合が15%（約430名）と公表しています。
          新卒の採用は毎年100人前後で、2028年度入社の採用予定数も100名程度です。
        </p>

        <h2>処遇と働き方</h2>
        <p className="mb-4">
          キャリア採用の募集要項に記載された初任給は学卒335,000円・院卒375,000円で、「経験・能力を考慮のうえ、当社規定により決定」とされています。
          新卒採用の初任給は、2027年4月以降の入社者から学卒360,000円・院了400,000円です。どちらもスーパーフレックスタイム制度で、完全週休2日制（土・日・祝日）です。
        </p>
        <p className="mb-10">
          厚生労働省の女性の活躍推進企業データベース（2026年4月時点のデータ）では、プロフェッショナル職（P1・P2）の月平均残業時間は9.9時間、プロフェッショナル職の年次有給休暇の取得率は73%（2025年度）です。
          新卒（2026年4月入社）の競争倍率は男性74倍・女性62倍と公表されています。会社全体の平均年収は<Link href="/company/sumitomo-corp/" className={link}>住友商事の企業ページ</Link>にまとめています。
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
          <li><Link href="/company/sumitomo-corp/" className={link}>住友商事の企業ページ</Link></li>
          <li><Link href="/knowledge/mitsubishi-corp-dai2-shinsotsu/" className={link}>三菱商事に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/mitsui-bussan-dai2-shinsotsu/" className={link}>三井物産に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/itochu-dai2-shinsotsu/" className={link}>伊藤忠商事に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/marubeni-dai2-shinsotsu/" className={link}>丸紅に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>大手企業の第二新卒採用</Link></li>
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
