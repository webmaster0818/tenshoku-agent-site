import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/zeirishi-kamoku-goukaku-tenshoku/" },
  title: "税理士の科目合格で転職できる？大手税理士法人の求人98件の応募資格と令和8年度の合格者データで確認",
  description:
    "税理士試験の科目合格で応募できる求人を、デロイト トーマツ税理士法人の中途採用98件で確認しました。科目数を示す20件中18件が2科目以上です。令和8年度の年齢別・科目別の合格者数も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "税理士の科目合格で転職できる？求人98件の応募資格で確認",
    description: "大手税理士法人の求人98件での科目合格の扱いと、令和8年度の税理士試験の結果を整理しています。",
  },
};

const CHECKED = "2026年12月30日";
const link = "text-teal font-bold hover:underline";

const faqData = [
  {
    q: "税理士試験は何科目合格していれば転職できますか？",
    a: "一律の基準はありません。デロイト トーマツ税理士法人の中途採用98件では、科目数を示して税理士試験の科目合格を挙げる求人20件のうち18件が2科目以上でした（2026年12月30日確認）。同法人には科目合格を不要とする求人もあり、必要な科目数は求人ごとに異なります。",
  },
  {
    q: "実務経験がなくても科目合格だけで応募できますか？",
    a: "応募できる求人があります。デロイト トーマツ税理士法人の地域企業向け税務職14件は、「法人税経験1年以上」と「税理士試験2科目以上合格」のいずれかを満たす人を対象としています。選考では志望動機やパソコンの基本操作なども確認されます。",
  },
  {
    q: "科目合格に有効期限はありますか？",
    a: "税理士法第7条には、合格した科目の免除について期限の定めがありません。基準以上の成績を得た科目は、申請により、その後に行われる試験で免除されます。",
  },
  {
    q: "科目合格者は税理士を名乗れますか？",
    a: "名乗れません。税理士になるには、5科目の合格などで資格を得たうえで、通算2年以上の実務経験を満たし、日本税理士会連合会の税理士名簿に登録する必要があります。",
  },
  {
    q: "令和8年度の税理士試験で一部科目に合格した人は何人ですか？",
    a: "5,805人です。受験者は36,544人、5科目に到達した人は530人で、合格率は17.3%でした（国税庁 令和8年度（第76回）税理士試験結果表）。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "デロイト トーマツ税理士法人 募集要項（中途採用の求人一覧）", url: "https://pgst05.jposting.net/u/job.phtml" },
  { label: "国税庁 令和8年度（第76回）税理士試験結果表", url: "https://www.nta.go.jp/taxes/zeirishi/zeirishishiken/pdf/0026012-134.pdf" },
  { label: "国税庁 令和7年度（第75回）税理士試験結果表", url: "https://www.nta.go.jp/taxes/zeirishi/zeirishishiken/shikenkekka/75/pdf/0025011-071-15.pdf" },
  { label: "国税庁 税理士試験に関するQ&A（受験資格について）", url: "https://www.nta.go.jp/taxes/zeirishi/zeirishishiken/qa/qa03.htm" },
  { label: "国税庁 税理士の登録", url: "https://www.nta.go.jp/taxes/zeirishi/zeirishiseido/toroku/touroku.htm" },
  { label: "e-Gov法令検索 税理士法", url: "https://laws.e-gov.go.jp/law/326AC1000000237" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "税理士の科目合格と転職" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            税理士の科目合格で転職できる？求人98件の応募資格と令和8年度の合格者データ
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "2科目以上", l: "科目数を示す求人20件のうち18件の条件" },
              { v: "34件", l: "税理士試験の科目合格者を応募資格に挙げる求人（98件中）" },
              { v: "5,805人", l: "令和8年度の一部科目合格者" },
              { v: "17.3%", l: "令和8年度の合格率（一部科目を含む）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            税理士試験は、5科目がそろう前の<strong>科目合格の段階でも転職できます</strong>。デロイト トーマツ税理士法人の中途採用98件を確認したところ、34件が科目合格者を応募の条件や歓迎の対象に挙げていました。科目数の目安は<strong>2科目以上</strong>で、法人税の実務経験1年以上の代わりに2科目の合格で応募できる求人もあります。
          </p>
          <p className="text-xs text-text-muted mt-3">求人の応募資格と国税庁の試験結果は、いずれも{CHECKED}に公式サイトで確認しました。件数の分類と割合は当サイトの集計です。口コミや体験談は掲載していません。</p>
        </div>

        <h2>デロイト トーマツ税理士法人の求人98件に見る、科目合格の扱い</h2>
        <p className="mb-4">
          大手税理士法人の一つで、中途採用の求人を公式サイトに公開しているデロイト トーマツ税理士法人について、募集要項の一覧にある98件の応募資格をすべて確認し、税理士試験の科目合格がどう書かれているかを当サイトで分類しました。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[560px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">応募資格での科目合格の書かれ方</th>
                <th className="p-3 text-right">件数</th>
                <th className="p-3 text-left rounded-tr-lg">主な職種</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">2科目以上の合格を条件の一つに挙げる</td><td className="p-3 text-right whitespace-nowrap">18件</td><td className="p-3">地域企業向け税務14件、国内・国際税務（東京・大阪・名古屋）、国際税務・M&A税務</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">3科目以上の合格（法人税法は必須）を条件の一つに挙げる</td><td className="p-3 text-right whitespace-nowrap">1件</td><td className="p-3">国際税務・M&A税務のマネジャー職</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">相続税法・所得税法・法人税法のうち1科目以上を必須とする</td><td className="p-3 text-right whitespace-nowrap">1件</td><td className="p-3">国際資産税コンサルティング</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">科目合格者を対象や歓迎に挙げる（科目数の記載なし）</td><td className="p-3 text-right whitespace-nowrap">14件</td><td className="p-3">会計・税務アウトソーシング、オープンポジションなど</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">税理士試験の科目合格は不要と明記する</td><td className="p-3 text-right whitespace-nowrap">2件</td><td className="p-3">申告書の作成補助（静岡）、地域企業向け税務（松山）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">税理士試験の科目合格についての記載なし</td><td className="p-3 text-right whitespace-nowrap">62件</td><td className="p-3">マネジャー職、移転価格、人事労務、IT・DXなど</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※デロイト トーマツ税理士法人 募集要項（中途採用の求人一覧）の98件を{CHECKED}に確認し、当サイトで分類しました。「記載なし」には、税理士の有資格者を条件や歓迎に挙げる求人と、中国の税理士資格の科目合格を挙げる求人2件を含みます。1つの法人の例で、税理士業界全体の割合ではありません。</p>
        <p className="mb-4">
          科目合格に触れている求人のうち、科目数を示しているものは<strong>20件中18件が「2科目以上」</strong>でした。地域企業向けの税務職14件は「法人税の実務経験1年以上」と「税理士試験2科目以上の合格」のどちらかを満たせばよい書き方で、実務経験がなくても2科目の合格で応募できます。
        </p>
        <p className="mb-10">
          一方、マネジャー職では、有資格者であることや法人税務の経験5年以上などを求める求人が多く、科目合格だけで応募できるものは限られます。同法人の会社概要や年収の公表状況は<Link href="/knowledge/deloitte-tax-nenshu/" className={link}>デロイト トーマツ税理士法人の年収</Link>にまとめています。
        </p>
        <h2>合格者のほとんどは「一部科目合格」：令和8年度（第76回）の結果</h2>
        <p className="mb-4">
          国税庁の「令和8年度（第76回）税理士試験結果表」では、受験者36,544人のうち5科目に到達した人は530人、一部の科目に合格した人は5,805人です。その年に合格した人の91.6%は、まだ5科目がそろっていない段階にいます。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[440px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年齢</th>
                <th className="p-3 text-right">受験者</th>
                <th className="p-3 text-right">5科目到達</th>
                <th className="p-3 text-right">一部科目合格</th>
                <th className="p-3 text-right rounded-tr-lg">合格率</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">20歳以下</td><td className="p-3 text-right whitespace-nowrap">1,715人</td><td className="p-3 text-right whitespace-nowrap">0人</td><td className="p-3 text-right whitespace-nowrap">579人</td><td className="p-3 text-right whitespace-nowrap">33.8%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">21〜25歳</td><td className="p-3 text-right whitespace-nowrap">6,861人</td><td className="p-3 text-right whitespace-nowrap">64人</td><td className="p-3 text-right whitespace-nowrap">1,473人</td><td className="p-3 text-right whitespace-nowrap">22.4%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">26〜30歳</td><td className="p-3 text-right whitespace-nowrap">6,715人</td><td className="p-3 text-right whitespace-nowrap">79人</td><td className="p-3 text-right whitespace-nowrap">1,219人</td><td className="p-3 text-right whitespace-nowrap">19.3%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">31〜35歳</td><td className="p-3 text-right whitespace-nowrap">5,046人</td><td className="p-3 text-right whitespace-nowrap">91人</td><td className="p-3 text-right whitespace-nowrap">955人</td><td className="p-3 text-right whitespace-nowrap">20.7%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">36〜40歳</td><td className="p-3 text-right whitespace-nowrap">4,466人</td><td className="p-3 text-right whitespace-nowrap">95人</td><td className="p-3 text-right whitespace-nowrap">671人</td><td className="p-3 text-right whitespace-nowrap">17.2%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">41歳以上</td><td className="p-3 text-right whitespace-nowrap">11,741人</td><td className="p-3 text-right whitespace-nowrap">201人</td><td className="p-3 text-right whitespace-nowrap">908人</td><td className="p-3 text-right whitespace-nowrap">9.4%</td></tr>
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy"><td className="p-3">合計</td><td className="p-3 text-right whitespace-nowrap">36,544人</td><td className="p-3 text-right whitespace-nowrap">530人</td><td className="p-3 text-right whitespace-nowrap">5,805人</td><td className="p-3 text-right whitespace-nowrap">17.3%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※国税庁「令和8年度（第76回）税理士試験結果表（学歴別・年齢別）」（{CHECKED}確認）。合格率は、5科目到達者と一部科目合格者の合計を受験者数で割った値です。</p>
        <p className="mb-10">
          一部科目合格者のうち30歳以下は3,271人（56.3%）、41歳以上は908人（15.6%）です。前年度（第75回）の合格率は21.6%で、令和8年度は4.3ポイント下がりました。年齢ごとの就業者数や年収は<Link href="/knowledge/zeirishi-tenshoku-nansai/" className={link}>税理士の転職は何歳までか</Link>で確認できます。
        </p>
        <h2>科目別の合格率：最初の2科目に選ばれやすい簿記論・財務諸表論</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[440px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">科目</th>
                <th className="p-3 text-right">受験者</th>
                <th className="p-3 text-right">合格者</th>
                <th className="p-3 text-right">令和8年度</th>
                <th className="p-3 text-right rounded-tr-lg">令和7年度</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">簿記論</td><td className="p-3 text-right whitespace-nowrap">19,390人</td><td className="p-3 text-right whitespace-nowrap">2,517人</td><td className="p-3 text-right whitespace-nowrap">13.0%</td><td className="p-3 text-right whitespace-nowrap">11.1%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">財務諸表論</td><td className="p-3 text-right whitespace-nowrap">13,927人</td><td className="p-3 text-right whitespace-nowrap">2,479人</td><td className="p-3 text-right whitespace-nowrap">17.8%</td><td className="p-3 text-right whitespace-nowrap">31.9%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">所得税法</td><td className="p-3 text-right whitespace-nowrap">1,125人</td><td className="p-3 text-right whitespace-nowrap">177人</td><td className="p-3 text-right whitespace-nowrap">15.7%</td><td className="p-3 text-right whitespace-nowrap">13.0%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">法人税法</td><td className="p-3 text-right whitespace-nowrap">3,676人</td><td className="p-3 text-right whitespace-nowrap">538人</td><td className="p-3 text-right whitespace-nowrap">14.6%</td><td className="p-3 text-right whitespace-nowrap">13.5%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">相続税法</td><td className="p-3 text-right whitespace-nowrap">2,378人</td><td className="p-3 text-right whitespace-nowrap">359人</td><td className="p-3 text-right whitespace-nowrap">15.1%</td><td className="p-3 text-right whitespace-nowrap">13.8%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">消費税法</td><td className="p-3 text-right whitespace-nowrap">7,320人</td><td className="p-3 text-right whitespace-nowrap">916人</td><td className="p-3 text-right whitespace-nowrap">12.5%</td><td className="p-3 text-right whitespace-nowrap">10.1%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">酒税法</td><td className="p-3 text-right whitespace-nowrap">677人</td><td className="p-3 text-right whitespace-nowrap">80人</td><td className="p-3 text-right whitespace-nowrap">11.8%</td><td className="p-3 text-right whitespace-nowrap">12.2%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">国税徴収法</td><td className="p-3 text-right whitespace-nowrap">1,692人</td><td className="p-3 text-right whitespace-nowrap">247人</td><td className="p-3 text-right whitespace-nowrap">14.6%</td><td className="p-3 text-right whitespace-nowrap">13.8%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">住民税</td><td className="p-3 text-right whitespace-nowrap">505人</td><td className="p-3 text-right whitespace-nowrap">89人</td><td className="p-3 text-right whitespace-nowrap">17.6%</td><td className="p-3 text-right whitespace-nowrap">17.8%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">事業税</td><td className="p-3 text-right whitespace-nowrap">341人</td><td className="p-3 text-right whitespace-nowrap">38人</td><td className="p-3 text-right whitespace-nowrap">11.1%</td><td className="p-3 text-right whitespace-nowrap">12.3%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">固定資産税</td><td className="p-3 text-right whitespace-nowrap">955人</td><td className="p-3 text-right whitespace-nowrap">156人</td><td className="p-3 text-right whitespace-nowrap">16.3%</td><td className="p-3 text-right whitespace-nowrap">15.5%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※国税庁「令和8年度（第76回）税理士試験結果表（科目別）」（{CHECKED}確認）。受験者・合格者は延べ人数です。</p>
        <p className="mb-10">
          財務諸表論の合格率は前年度の31.9%から17.8%へ下がっており、同じ科目でも年度による差があります。簿記論と財務諸表論は令和5年度（第73回）から受験資格の制限がなくなったため、税務の経験がない人も先に受験できます。税法の科目には学歴・職歴・資格などの受験資格があり、日商簿記1級の合格もその一つです。詳しくは<Link href="/knowledge/boki1-tenshoku/" className={link}>簿記1級と転職</Link>で説明しています。
        </p>
        <h2>科目合格の段階で転職するときに確認すること</h2>
        <ul className="mb-10">
          <li><strong>合格した科目は次の試験で免除される</strong>：税理士法第7条では、一定の基準以上の成績を得た科目は、申請によりその後の試験で免除されます。条文に免除の期限は書かれていないため、転職で受験を休んでも合格した科目は残ります。</li>
          <li><strong>登録に必要な実務経験を積めるか</strong>：税理士の登録には、5科目の合格に加えて、租税または会計に関する事務に通算2年以上従事した期間が必要です（税理士法第3条）。応募先の業務が実務経験に当たるかは、税理士会に確認できます。</li>
          <li><strong>法人税法の合格や申告の経験を評価する職種か</strong>：上の98件では、国内・国際税務の求人が「税理士試験法人税法合格者」や法人税の経験を挙げ、資産税の求人は相続税法・所得税法・法人税法を対象にしています。合格科目と業務の組み合わせを見て応募先を選びます。</li>
          <li><strong>勉強を続けられる条件か</strong>：同法人の98件のうち37件は、休日の欄に資格試験の受験のための「試験休暇」を記載しています。試験前の休暇、繁忙期の残業時間、在宅勤務の可否は、応募前に確認してください。</li>
        </ul>

        <h2>よくある質問</h2>
        <div className="mb-10">
          {faqData.map((x) => (
            <details key={x.q} className="faq-item">
              <summary>{x.q}</summary>
              <div className="faq-answer">{x.a}</div>
            </details>
          ))}
        </div>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/knowledge/zeirishi-tenshoku-nansai/" className={link}>税理士の転職は何歳までか</Link></li>
          <li><Link href="/knowledge/deloitte-tax-nenshu/" className={link}>デロイト トーマツ税理士法人の年収</Link></li>
          <li><Link href="/knowledge/boki1-tenshoku/" className={link}>簿記1級と転職</Link></li>
          <li><Link href="/review/rex-advisors/" className={link}>レックスアドバイザーズ（会計・税務の転職支援）</Link></li>
          <li><Link href="/knowledge/kouninkaikeishi-tenshoku/" className={link}>公認会計士の転職</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも{CHECKED}に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url + s.label}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
