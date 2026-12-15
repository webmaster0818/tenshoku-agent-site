import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/deloitte-tax-nenshu/" },
  title: "デロイト トーマツ税理士法人の年収は？平均年収・初任給は非公表、中途求人98件にも金額の記載なし・公表されている残業と賃金差異【公式情報・厚労省データベースで確認】",
  description:
    "デロイト トーマツ税理士法人の年収を、公式の法人概要・募集要項と厚生労働省のデータベースで確認しました。平均年収と初任給は公表されておらず、中途求人98件にも給与の金額はありません。残業時間・男女の賃金差異と、税理士・公認会計士の統計上の年収を掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "デロイト トーマツ税理士法人の年収は？公表されている情報と統計上の目安",
    description: "平均年収・初任給は非公表です。中途求人の給与の書き方、残業時間、税理士・公認会計士の統計上の年収を掲載しています。",
  },
};

const CHECKED = "2026年12月10日";
const link = "text-teal font-bold hover:underline";
const n = (v: number) => v.toLocaleString("ja-JP");

const JOBS = 98; // 公式の募集要項サイトの求人（2026年12月10日に全件確認）

// 令和7年賃金構造基本統計調査 職種（小分類）第1表「公認会計士，税理士」（産業計・千円）
// 年収相当＝きまって支給する現金給与額×12＋年間賞与その他特別給与額（当サイト計算）
const WAGE = [
  { k: "男女計・企業規模計（10人以上）", age: 42.2, tenure: 8.5, monthly: 571.3, bonus: 1252.5 },
  { k: "男女計・1,000人以上", age: 35.5, tenure: 8.3, monthly: 519.9, bonus: 1762.2 },
  { k: "男女計・100〜999人", age: 39.1, tenure: 5.4, monthly: 569.2, bonus: 1452.9 },
  { k: "男女計・10〜99人", age: 46.4, tenure: 9.7, monthly: 595.6, bonus: 940.1 },
  { k: "男性・企業規模計", age: 41.5, tenure: 9.0, monthly: 597.7, bonus: 1338.7 },
  { k: "女性・企業規模計", age: 44.0, tenure: 6.9, monthly: 492.8, bonus: 996.2 },
];
const annual = (m: number, b: number) => Math.round((m * 12 + b) * 10) / 10;

const faq = [
  {
    q: "デロイト トーマツ税理士法人の平均年収はいくらですか？",
    a: "公表されていません。税理士法人で有価証券報告書の提出義務がなく、公式サイト・採用ページにも平均年収の記載はありません（2026年12月10日確認）。参考として、令和7年賃金構造基本統計調査の「公認会計士，税理士」（企業規模1,000人以上）の年収相当は約800.1万円です（当サイト計算・法人の値ではありません）。",
  },
  {
    q: "中途採用の給与はどのように決まりますか？",
    a: `公式の募集要項サイトに掲載された${JOBS}件の求人を当サイトで全件確認したところ、給与の金額を書いた求人はありませんでした。多くの求人は給与の項目自体がなく、給与の項目がある名古屋の求人は「資格・経験・能力を考慮のうえ、優遇します」という書き方です。待遇の欄には、昇給年1回や賞与（求人により年1回または年2回）、残業手当の支給などが書かれています。具体的な金額は選考の中で確認することになります。`,
  },
  {
    q: "残業はどれくらいありますか？",
    a: "女性の活躍推進企業データベース（2026年5月末時点）では、対象正社員の一月当たりの平均残業時間は24.5時間です。一般事業主行動計画（2026年6月〜2031年5月）では、時間外・休日労働時間の平均を各月30時間未満とする目標を掲げています。個別の求人には「平均残業時間15〜30h/月」「繁忙期は50時間超」などの記載もあり、チームや時期で差があります。",
  },
  {
    q: "デロイト トーマツ税理士法人は2025年の合併で無くなりましたか？",
    a: "無くなっていません。2025年12月に合併して合同会社デロイト トーマツになったのは、デロイト トーマツ コンサルティング・ファイナンシャルアドバイザリー・リスクアドバイザリーの3社です。デロイト トーマツ税理士法人は、グループ会社一覧の「税務・法務領域」に引き続き掲載されています。",
  },
  {
    q: "どれくらいの人数が働いていますか？",
    a: "公式の法人概要では、人員数1,160名（2026年5月末）・全国18都市の拠点です。厚生労働省の両立支援のひろばでは、企業規模1,221人（男性699人・女性522人、2026年6月1日時点）と登録されています。数え方の範囲が異なるとみられます。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "デロイト トーマツ税理士法人 法人概要", url: "https://www.deloitte.com/jp/ja/about/group/deloitte-tohmatsu-tax.html" },
  { label: "デロイト トーマツ税理士法人 沿革", url: "https://www.deloitte.com/jp/ja/about/group/deloitte-tohmatsu-tax/history.html" },
  { label: "デロイト トーマツ グループ 沿革（2025年12月の合併）", url: "https://www.deloitte.com/jp/ja/about/story/purpose-values/about-deloitte-japan-history.html" },
  { label: "デロイト トーマツ グループ 組織（グループ会社一覧）", url: "https://www.deloitte.com/jp/ja/about/group.html" },
  { label: "デロイト トーマツ税理士法人 採用情報（新卒）", url: "https://www.deloitte.com/jp/ja/careers/deloitte-tohmatsu-tax-students.html" },
  { label: "デロイト トーマツ税理士法人 募集要項（中途採用の求人一覧）", url: "https://pgst05.jposting.net/u/job.phtml" },
  { label: "厚生労働省 女性の活躍推進企業データベース（デロイト トーマツ税理士法人）", url: "https://positive-ryouritsu.mhlw.go.jp/positivedb/detail?id=11706" },
  { label: "厚生労働省 両立支援のひろば（デロイト トーマツ税理士法人）", url: "https://ryouritsu.mhlw.go.jp/hiroba/search_dtl.php?cn=32701" },
  { label: "厚生労働省 令和7年賃金構造基本統計調査 職種（小分類）第1表（e-Stat）", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421123" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "デロイト トーマツ税理士法人の年収" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            デロイト トーマツ税理士法人の年収は？平均年収・初任給は非公表、中途求人98件にも金額の記載なし・公表されている残業と賃金差異【公式情報・厚労省データベースで確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "非公表", l: "平均年収・新卒の初任給" },
              { v: `0件／${JOBS}件`, l: `給与の金額を書いた中途求人（${CHECKED}）` },
              { v: "24.5時間", l: "対象正社員の月平均残業（厚労省DB・2026年5月末）" },
              { v: "約800万円", l: "参考：公認会計士・税理士の年収相当（1,000人以上・統計）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            デロイト トーマツ税理士法人は<strong>平均年収・新卒の初任給を公表していません</strong>。公式の募集要項サイトの中途求人{JOBS}件を全件確認しても、給与の金額を書いた求人はありませんでした（給与の項目がある求人も「資格・経験・能力を考慮のうえ、優遇します」という書き方）。
            公表されている数字は、厚生労働省のデータベースに登録された残業時間（対象正社員 月24.5時間）や男女の賃金の差異（全労働者82.8%）などです。年収の目安を知りたい場合は、賃金構造基本統計調査の「公認会計士，税理士」（企業規模1,000人以上で年収相当 約800.1万円・当サイト計算）が参考になりますが、法人の実際の給与水準ではありません。
          </p>
          <p className="text-xs text-text-muted mt-3">
            公式サイト・募集要項・厚生労働省のデータベースと統計は、いずれも{CHECKED}に確認しました。
          </p>
        </div>

        <h2>法人の概要と2025年12月の合併との関係</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr className="border-b border-gray-100"><th className="p-3 text-left bg-warm-gray w-40">設立</th><td className="p-3">2002年5月（税理士法人トーマツとして設立。2015年10月1日に現在の名称へ変更）</td></tr>
              <tr className="border-b border-gray-100"><th className="p-3 text-left bg-warm-gray">代表者</th><td className="p-3">理事長 小柴 正光</td></tr>
              <tr className="border-b border-gray-100"><th className="p-3 text-left bg-warm-gray">人員数</th><td className="p-3">1,160名（2026年5月末・法人概要）</td></tr>
              <tr className="border-b border-gray-100"><th className="p-3 text-left bg-warm-gray">拠点</th><td className="p-3">全国18都市（本部：東京都千代田区丸の内 丸の内二重橋ビルディング）。採用ページでは「国内17拠点」と記載</td></tr>
              <tr className="border-b border-gray-100"><th className="p-3 text-left bg-warm-gray">職位</th><td className="p-3">アソシエイト → シニアアソシエイト → マネジャー → パートナー（公式のキャリア紹介資料）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※デロイト トーマツ税理士法人 法人概要・沿革、採用ページ（{CHECKED}確認）。拠点数は法人概要（18都市）と採用ページ（17拠点）で記載が異なります。</p>
        <p className="mb-10">
          デロイト トーマツ グループの沿革によると、2025年12月にデロイト トーマツ コンサルティング、ファイナンシャルアドバイザリー、リスクアドバイザリーの3社が合併して合同会社デロイト トーマツが発足しました。税理士法人はこの合併に含まれておらず、グループ会社一覧の「税務・法務領域」に独立した法人として掲載されています。
          合併後の合同会社デロイト トーマツの残業・給与は<Link href="/knowledge/deloitte-consulting-gekimu/" className={link}>デロイト トーマツ コンサルティングは激務か</Link>で扱っており、税理士法人とは別の法人の数字です。
        </p>

        <h2>中途求人{JOBS}件の給与の書き方</h2>
        <p className="mb-4">
          公式の募集要項サイト（デロイト トーマツ税理士法人 募集要項）の求人{JOBS}件をすべて開いて確認したところ、給与・年収の金額を書いた求人は0件でした（{CHECKED}時点）。記載の例は次のとおりです。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className="p-3 text-left rounded-tr-lg">求人の記載（抜粋）</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">給与</td><td className="p-3">多くの求人は給与の項目がなし。項目がある名古屋の求人は「資格・経験・能力を考慮のうえ、優遇します」</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">賞与・昇給</td><td className="p-3">アソシエイトの求人「賞与2回、残業手当支給、昇給年1回、退職金制度」、マネジャーなどの求人「賞与1回、昇給年1回、退職金制度」</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">手当</td><td className="p-3">「時間外勤務手当、休日出勤手当、通勤手当(当社規定による)」（名古屋の求人）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">勤務時間</td><td className="p-3">「9:30〜17:30（実働７時間）」など。所定労働時間7時間の記載がある求人は98件中49件</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">残業（チーム別の記載）</td><td className="p-3">「平均残業時間15〜30h/月」（6件）・「平均残業時間：30時間/月」（2件）・「毎月20〜30時間程度は発生します。（年末調整等の年次業務の繁忙期は50時間超）」（2件）など</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※デロイト トーマツ税理士法人 募集要項（{CHECKED}に全{JOBS}件を確認）。求人は随時入れ替わります。</p>
        <p className="mb-10">
          アソシエイトの求人では賞与が年2回で残業手当の支給が明記され、マネジャーの求人では賞与が年1回と、職位によって給与の構成が違うことが分かります。所定労働時間を1日7時間とする求人が多いため、残業時間を他社と比べるときは所定時間の違いにも注意が必要です。
          新卒採用のページにも初任給・基本給の記載はなく、待遇の欄は福利厚生と休日・休暇だけでした。
          なお、大阪の求人などには「各種社会保険完備」と書かれています。求人で社会保険の記載を確認する意味は<Link href="/knowledge/shakai-hoken-nashi-seishain/" className={link}>社会保険なしの正社員は違法か</Link>で解説しています。
        </p>

        <h2>厚生労働省のデータベースに登録された数字</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className="p-3 text-left rounded-tr-lg">登録されている値</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">一月当たりの平均残業時間</td><td className="p-3">対象正社員 24.5時間（雇用管理区分別：CS 25時間・OS 8.6時間）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">男女の賃金の差異（女性÷男性）</td><td className="p-3">全労働者 82.8%・正規雇用 87.5%・非正規雇用 37.2%（2025年6月〜2026年5月）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">平均継続勤務年数</td><td className="p-3">CS 男性5.3年・女性6.3年／OS 男性9.2年・女性3.7年</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">管理職に占める女性の割合</td><td className="p-3">35.7%（141人／管理職全体395人）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">採用の競争倍率（CS）</td><td className="p-3">男性18.8倍・女性16.9倍</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">育児休業等の取得率</td><td className="p-3">男性94%・女性108%（2025年6月〜2026年5月・両立支援のひろば）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※厚生労働省 女性の活躍推進企業データベース（単体・2026年5月時点）、両立支援のひろば（{CHECKED}確認）。CS・OSの区分の定義はデータベース上に書かれていないため、当サイトでは言い換えていません。えるぼし認定は認定段階3です。</p>
        <p className="mb-10">
          平均勤続年数（CS）は男性5.3年・女性6.3年と、10年未満です。一般事業主行動計画（計画期間 2026年6月1日〜2031年5月31日）では「職員の時間外・休日労働時間の計画期間内の平均を各月 30 時間未満とする」ことを目標にしています。
        </p>

        <h2>参考：統計で見る「公認会計士，税理士」の年収</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">区分</th>
                <th className="p-3 text-right">平均年齢</th>
                <th className="p-3 text-right">勤続年数</th>
                <th className="p-3 text-right">月給（きまって支給）</th>
                <th className="p-3 text-right">年間賞与</th>
                <th className="p-3 text-right rounded-tr-lg">年収相当</th>
              </tr>
            </thead>
            <tbody>
              {WAGE.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right">{x.age.toFixed(1)}歳</td>
                  <td className="p-3 text-right">{x.tenure.toFixed(1)}年</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.monthly.toFixed(1)}千円</td>
                  <td className="p-3 text-right whitespace-nowrap">{n(x.bonus)}千円</td>
                  <td className="p-3 text-right whitespace-nowrap font-bold">約{(annual(x.monthly, x.bonus) / 10).toFixed(1)}万円</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※厚生労働省「令和7年賃金構造基本統計調査」職種（小分類）第1表（産業計）。年収相当は、きまって支給する現金給与額×12か月＋年間賞与その他特別給与額で当サイトが計算しました。公認会計士と税理士を合わせた職種の値で、資格を持たない職員は含まれません。</p>
        <p className="mb-10">
          企業規模1,000人以上の「公認会計士，税理士」は、平均年齢35.5歳で年収相当 約800.1万円と、全規模平均（42.2歳・約810.8万円）より若い年齢で同じ程度の水準でした。賞与の割合が大きいのが特徴です。
          ただし、この数字は資格保有者の職種の平均で、デロイト トーマツ税理士法人の給与ではありません。法人の職員には税理士資格を持たないスタッフも多く含まれます。
          税理士・会計士の転職全般は<Link href="/knowledge/kouninkaikeishi-tenshoku/" className={link}>公認会計士の転職</Link>、会計・税務に特化したエージェントは<Link href="/review/zeicari/" className={link}>ゼイキャリ</Link>・<Link href="/review/rex-advisors/" className={link}>レックスアドバイザーズ</Link>の解説ページにまとめています。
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
          <li><Link href="/knowledge/kpmg-consulting-nenshu/" className={link}>KPMGコンサルティングの年収</Link></li>
          <li><Link href="/knowledge/deloitte-tenshoku/" className={link}>デロイトへの転職</Link></li>
          <li><Link href="/knowledge/kouninkaikeishi-tenshoku/" className={link}>公認会計士の転職</Link></li>
          <li><Link href="/knowledge/boki1-tenshoku/" className={link}>簿記1級は転職に有利か</Link></li>
          <li><Link href="/review/zeicari/" className={link}>ゼイキャリの特徴と公式データ</Link></li>
          <li><Link href="/review/rex-advisors/" className={link}>レックスアドバイザーズの評判</Link></li>
          <li><Link href="/review/professional-bank/" className={link}>プロフェッショナルバンクの評判</Link></li>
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
