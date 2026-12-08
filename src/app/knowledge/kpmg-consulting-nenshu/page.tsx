import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/kpmg-consulting-nenshu/" },
  title: "KPMGコンサルティングの年収は？平均年収は非公表・新卒の標準年収額は学士644万円、中途求人の給与欄は103件すべて「報酬規定による」【公式募集要項で確認】",
  description:
    "KPMGコンサルティングの年収を公式の募集要項と厚生労働省のデータベースで確認しました。非上場のため平均年収の公表はなく、新卒の標準年収額は学士6,441,964円・戦略コンサルタント7,454,366円です。職位の体系、中途求人の給与欄、残業時間のデータも掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "KPMGコンサルティングの年収は？新卒の標準年収額と中途の給与の決まり方",
    description: "平均年収は非公表です。新卒の標準年収額（学士644万円）と職位体系、残業時間のデータを公式情報で確認しています。",
  },
};

const CHECKED = "2026年12月9日";
const link = "text-teal font-bold hover:underline";
const n = (v: number) => v.toLocaleString("ja-JP");

// 新卒採用募集要項（2027年4月以降に卒業予定の方）。理論標準業績賞与（2026年10月度支給実績をもとに算出）と月50時間相当の固定残業手当を含む
const NEWGRAD = [
  { k: "学士", v: 6441964 },
  { k: "修士・博士", v: 6641964 },
  { k: "戦略コンサルタント", v: 7454366 },
];
const JOBS = 104; // キャリア採用の求人詳細ページ（2026年12月9日に全件確認）
const JOBS_RULE = 103; // 給与欄が「経験、能力を考慮の上、当社の報酬規定による」
const JOBS_2ND = 20; // 本文に「第二新卒」とある求人

// 女性の活躍推進企業データベース（単体・2026年11月時点）一月当たりの平均残業時間
const OT = [
  { k: "専門職", v: 3.6 },
  { k: "専門職（SU）", v: 1.2 },
  { k: "事務職", v: 4.3 },
];

const faq = [
  {
    q: "KPMGコンサルティングの平均年収はいくらですか？",
    a: "KPMGコンサルティングは非上場で有価証券報告書の提出義務がなく、公式サイト・採用サイト・厚生労働省のデータベースのいずれにも平均年収の公表はありません（2026年12月9日確認）。公式に確認できる金額は、新卒の標準年収額（学士6,441,964円など）です。",
  },
  {
    q: "KPMGコンサルティングの新卒の年収はいくらですか？",
    a: "新卒採用募集要項では、標準年収額が学士6,441,964円、修士・博士6,641,964円、戦略コンサルタント7,454,366円です。賞与算定期間の全期間に在籍した場合の理論標準業績賞与（2026年10月度支給実績をもとに算出）と、1か月あたり50時間相当分の固定残業手当を含みます。",
  },
  {
    q: "KPMGコンサルティングの中途採用の年収はどう決まりますか？",
    a: `採用サイトに掲載されたキャリア採用の求人${JOBS}件を確認したところ、給与欄がある${JOBS_RULE}件はすべて「経験、能力を考慮の上、当社の報酬規定による」で、年収の金額や幅を書いた求人はありませんでした。中途入社者は「スキルや経験に応じた職位からキャリアをスタート」すると説明されています。`,
  },
  {
    q: "KPMGコンサルティングの残業時間はどれくらいですか？",
    a: "女性の活躍推進企業データベース（2026年11月時点）では、一月当たりの平均残業時間は専門職3.6時間、事務職4.3時間です。この値には管理監督者や裁量労働制の対象者は含まれないため、コンサルタント全体の働き方を表す数字ではない点に注意が必要です。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "KPMGコンサルティング 新卒採用募集要項（標準年収額・勤務時間・休暇）", url: "https://recruit.kpmg-consulting.jp/new-graduate/job-description" },
  { label: "KPMGコンサルティング 採用サイト キャリアパス（職位体系）", url: "https://recruit.kpmg-consulting.jp/career/careerpass" },
  { label: "KPMGコンサルティング 採用サイト 募集職種一覧（キャリア採用）", url: "https://recruit.kpmg-consulting.jp/job-description/" },
  { label: "KPMGコンサルティング 会社概要", url: "https://kpmg.com/jp/ja/about/kc/corporate-profile.html" },
  { label: "厚生労働省 女性の活躍推進企業データベース KPMGコンサルティング株式会社", url: "https://positive-ryouritsu.mhlw.go.jp/positivedb/detail?id=17310" },
  { label: "厚生労働省 両立支援のひろば KPMGコンサルティング株式会社", url: "https://ryouritsu.mhlw.go.jp/hiroba/search_dtl.php?cn=121411" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "KPMGコンサルティングの年収" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            KPMGコンサルティングの年収は？平均年収は非公表・新卒の標準年収額は学士644万円、中途求人の給与欄は103件すべて「報酬規定による」【公式募集要項で確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "非公表", l: "平均年収（非上場・有価証券報告書なし）" },
              { v: "644万円", l: "新卒の標準年収額（学士）" },
              { v: "745万円", l: "新卒の標準年収額（戦略コンサルタント）" },
              { v: "2,447名", l: "従業員数（2026年7月1日現在）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            KPMGコンサルティングは非上場のため有価証券報告書がなく、<strong>平均年収は公表されていません</strong>。公式に確認できる金額は新卒採用の標準年収額で、学士6,441,964円、修士・博士6,641,964円、戦略コンサルタント7,454,366円です（業績賞与と月50時間相当の固定残業手当を含む）。
            キャリア（中途）採用は、給与欄のある求人{JOBS_RULE}件がいずれも「当社の報酬規定による」で、年収は職位と経験で個別に決まります。
          </p>
          <p className="text-xs text-text-muted mt-3">
            KPMGコンサルティングの採用サイト・会社概要、厚生労働省の女性の活躍推進企業データベース・両立支援のひろばは、いずれも{CHECKED}に確認しました。
          </p>
        </div>

        <h2>新卒の標準年収額（公式の募集要項）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">区分</th>
                <th className="p-3 text-right">標準年収額</th>
                <th className="p-3 text-right rounded-tr-lg">12で割った額（当サイト計算）</th>
              </tr>
            </thead>
            <tbody>
              {NEWGRAD.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{n(x.v)}円</td>
                  <td className="p-3 text-right whitespace-nowrap">約{n(Math.round(x.v / 12))}円</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※KPMGコンサルティング 新卒採用募集要項（国内大卒・海外大卒／2027年4月以降に卒業予定の方・{CHECKED}確認）。「賞与算定期間全期間にわたり在籍していた場合の理論標準業績賞与を含む（2026年10月度支給実績をもとに算出）」「1ヵ月あたり50時間相当分の固定残業手当を含む」。12で割った額は賞与を含めた平均で、毎月の給与額ではありません。
        </p>
        <p className="mb-10">
          募集要項には月給（基本給）の金額は書かれておらず、標準年収額だけが示されています。この額には業績賞与と、月50時間分の固定残業手当が含まれます。賞与は業績賞与、昇給は年1回、有給休暇は初年度10日・最大年20日です。
          勤務はフレックスタイム制（フレキシブルタイム7:00〜22:00、コアタイム11:00〜15:00、1日の標準労働時間7時間）です。
          同じ新卒の条件でも、当サイトで確認したデロイト トーマツの基準給与（学士5,803,200円・固定時間外月40時間分を含む）とは含まれる残業時間と賞与の扱いが違うため、金額だけで単純に比べることはできません（詳しくは<Link href="/knowledge/deloitte-consulting-gekimu/" className={link}>デロイト トーマツ コンサルティングは激務か</Link>）。
        </p>

        <h2>中途採用の年収は職位で決まる</h2>
        <p className="mb-4">
          採用サイトの募集職種一覧に載っていたキャリア採用の求人詳細ページ{JOBS}件を当サイトで全件確認したところ、給与欄がある{JOBS_RULE}件はすべて<strong>「経験、能力を考慮の上、当社の報酬規定による」</strong>でした。残る1件は人材登録（Talent Community）の案内で給与欄がありません。年収の金額や幅を書いた求人は0件です。
          本文に「第二新卒」とある求人も{JOBS_2ND}件ありましたが、給与欄は同じ記載でした。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">コース</th>
                <th className="p-3 text-left rounded-tr-lg">職位（上位から）</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">コンサルティング</td><td className="p-3">Partner／Associate Partner → Senior Manager／Manager → Principal → Lead Specialist／Specialist → Senior Consultant → Consultant／Business Analyst（新卒のみ）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">戦略</td><td className="p-3">Partner／Associate Partner → Senior Strategy Manager／Strategy Manager → Senior Strategy Associate／Strategy Associate → Junior Strategy Associate</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※KPMGコンサルティング 採用サイト「キャリアパス」（{CHECKED}確認）。職位ごとの給与額は公表されていません。</p>
        <p className="mb-10">
          キャリアパスのページでは「原則として、新卒入社の場合はビジネスアナリスト、中途入社の場合はスキルや経験に応じた職位からキャリアをスタート」すると説明されています。中途で入社する場合の年収は、どの職位で採用されるかによって決まると考えられます。
          内定時に提示される職位と年収の内訳（業績賞与・固定残業手当の有無）を確認し、現在の年収と同じ条件で比べることが大切です。コンサルティングファームへの転職の進め方は<Link href="/knowledge/dai2-shinsotsu-consul/" className={link}>第二新卒でコンサルに転職できるか</Link>にもまとめています。
        </p>

        <h2>残業時間・勤続年数・男女の賃金の差異（厚生労働省のデータベース）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">雇用管理区分</th>
                <th className="p-3 text-right rounded-tr-lg">一月当たりの平均残業時間</th>
              </tr>
            </thead>
            <tbody>
              {OT.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right">{x.v}時間</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※厚生労働省 女性の活躍推進企業データベース（KPMGコンサルティング株式会社・単体・データ集計時点 2026年11月）。管理監督者・裁量労働制の対象者は含みません。対象期間の記載はありません。</p>
        <p className="mb-10">
          同じデータベースでは、平均継続勤務年数（無期雇用）が専門職で男性3.41年・女性3.14年、事務職で男性4.50年・女性4.84年です。男女の賃金の差異（2025年7月1日〜2026年6月30日）は全労働者79.7%、正規雇用80.2%で、「正規社員の賃金を同職位で比較した場合の差異は、91.6%～102.3%」と注記されています。管理職に占める女性の割合は20.1%です。
          平均残業時間が月3〜4時間台と小さいのは、管理監督者と裁量労働制の対象者を除いた値だからです。新卒の標準年収額に月50時間分の固定残業手当が含まれていることと合わせ、実際の残業時間は配属や案件によって異なると考えておくのが安全です。
          両立支援のひろば（2025年7月〜2026年6月）では、男性の育児休業取得率等が91%と公表されています。
        </p>

        <h2>会社の基本情報</h2>
        <div className="overflow-x-auto mb-10">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr className="border-b border-gray-100"><th className="p-3 text-left bg-gray-50">法人名</th><td className="p-3">KPMGコンサルティング株式会社（法人番号 8010001144647）</td></tr>
              <tr className="border-b border-gray-100"><th className="p-3 text-left bg-gray-50">設立</th><td className="p-3">2014年（KPMGビジネスアドバイザリーとKPMGマネジメントコンサルティングを統合して事業開始）</td></tr>
              <tr className="border-b border-gray-100"><th className="p-3 text-left bg-gray-50">本社</th><td className="p-3">東京都千代田区大手町1-9-7（大阪・名古屋・京都・福岡に事務所）</td></tr>
              <tr className="border-b border-gray-100"><th className="p-3 text-left bg-gray-50">従業員数</th><td className="p-3">2,447名（2026年7月1日現在・会社概要）。両立支援のひろばでは2,216人（2026年7月現在）と掲載されており、集計範囲が異なるとみられます</td></tr>
              <tr className="border-b border-gray-100"><th className="p-3 text-left bg-gray-50">上場</th><td className="p-3">非上場（有価証券報告書の提出なし）</td></tr>
            </tbody>
          </table>
        </div>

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
          <li><Link href="/knowledge/dai2-shinsotsu-consul/" className={link}>第二新卒でコンサルに転職できるか</Link></li>
          <li><Link href="/review/axis-consulting/" className={link}>アクシスコンサルティングの評判</Link></li>
          <li><Link href="/knowledge/rakuten-dai2-shinsotsu/" className={link}>楽天に第二新卒で入れるか</Link></li>
          <li><Link href="/type/high-class/" className={link}>ハイクラス向け転職エージェントおすすめ</Link></li>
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
