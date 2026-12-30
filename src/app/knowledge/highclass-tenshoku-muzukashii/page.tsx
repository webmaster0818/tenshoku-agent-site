import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/highclass-tenshoku-muzukashii/" },
  title: "ハイクラス転職は難しい？管理職の就職は紹介9.7件に1件・欠員率0.7%を公的統計で確認【2026年】",
  description:
    "ハイクラス転職が難しい理由を公的統計で確認しました。管理職の就職は紹介9.7件につき1件で、欠員率は0.7%と11の職業区分で最も低い水準です。年収800万円超の割合や年代別の賃金の増減、準備も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ハイクラス転職は難しい？管理職の求人と欠員率で確認",
    description: "管理職の求人・紹介・就職の件数、欠員率、年代別の賃金の増減を公的統計で整理しています。",
  },
};

const CHECKED = "2026年12月31日";
const link = "text-teal font-bold hover:underline";

const faqData = [
  {
    q: "ハイクラス転職は難しいですか？",
    a: "求人の数と欠員の少なさから見て、一般の転職より難しいといえます。ハローワークの管理的職業では、2026年10月に就職1件あたり9.7件の紹介があり、職業全体の4.2件の2倍を超えます。ただし、民間の転職サービスの求人は含まない数値です。",
  },
  {
    q: "ハイクラス転職の年収の目安はいくらですか？",
    a: "公的な定義はなく、サービスごとに異なります。参考として、国税庁の統計では年間の給与が600万円を超える人は25.8%、800万円を超える人は12.6%、1,000万円を超える人は6.6%です。",
  },
  {
    q: "管理職の経験がないと応募できませんか？",
    a: "求人によります。専門職として募集する求人では、管理職の経験を条件にしない場合があります。管理職の求人では、部下の人数や予算の規模など、経験の範囲を問われることが多いと考えられます。",
  },
  {
    q: "50代でもハイクラス転職はできますか？",
    a: "可能ですが、年収の条件は慎重に確認する必要があります。令和7年の雇用動向調査では、50〜54歳の転職者のうち賃金が増えた人は29.4%、減った人は42.0%でした。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "厚生労働省 一般職業紹介状況（令和8年10月分）", url: "https://www.mhlw.go.jp/stf/newpage_77601.html" },
  { label: "同 参考統計表（参考統計表7-2 職業別・常用（除パート））", url: "https://www.mhlw.go.jp/content/11602000/001771927.pdf" },
  { label: "e-Stat 雇用動向調査 令和7年上期 第42-2表（未充足求人数）", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040490245" },
  { label: "e-Stat 雇用動向調査 令和7年上期 第42-3表（欠員率）", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040490246" },
  { label: "国税庁 令和7年分 民間給与実態統計調査（第16表）", url: "https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/pdf/2025_001.pdf" },
  { label: "厚生労働省 令和7年 雇用動向調査結果の概況", url: "https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/dl/gaikyou.pdf" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "ハイクラス転職は難しい？" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ハイクラス転職は難しい？管理職の求人の少なさと年代別の賃金の変化
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "9.7件", l: "管理職の就職1件あたりの紹介（令和8年10月）" },
              { v: "0.7%", l: "管理職の欠員率（令和7年6月末）" },
              { v: "12.6%", l: "年間の給与が800万円を超える人" },
              { v: "−12.6pt", l: "50〜54歳の賃金「増加−減少」" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            ハイクラス転職は、一般の転職より難しいといえます。ハローワークの統計では、<strong>管理職の就職1件につき紹介が9.7件</strong>あり、職業全体の4.2件の2倍を超えます。企業の欠員率も管理職は0.7%と低く、条件に合う求人が出る機会は限られます。一方、40代までは転職で賃金が増えた人のほうが多く、求人が出る時期を待てる準備をしておくことが有効です。
          </p>
          <p className="text-xs text-text-muted mt-3">統計は{CHECKED}に公表資料で確認しました。割合・就職1件あたりの紹介件数は当サイトの計算です。体験談は掲載していません。</p>
        </div>

        <h2>理由1：管理職の求人は全体の0.38%で、欠員も少ない</h2>
        <p className="mb-4">
          「ハイクラス」に公的な定義はありません。ここでは、統計で確認できる「管理的職業従事者」（会社の管理職や役員など）を手がかりにします。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[600px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職業</th>
                <th className="p-3 text-right">有効求人</th>
                <th className="p-3 text-right">有効求人倍率</th>
                <th className="p-3 text-right">紹介件数</th>
                <th className="p-3 text-right">就職件数</th>
                <th className="p-3 text-right rounded-tr-lg">就職1件あたりの紹介</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy"><td className="p-3">管理的職業従事者</td><td className="p-3 text-right whitespace-nowrap">5,131人</td><td className="p-3 text-right whitespace-nowrap">1.03倍</td><td className="p-3 text-right whitespace-nowrap">1,000件</td><td className="p-3 text-right whitespace-nowrap">103件</td><td className="p-3 text-right whitespace-nowrap">9.7件</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">営業職業従事者</td><td className="p-3 text-right whitespace-nowrap">69,328人</td><td className="p-3 text-right whitespace-nowrap">2.17倍</td><td className="p-3 text-right whitespace-nowrap">7,444件</td><td className="p-3 text-right whitespace-nowrap">957件</td><td className="p-3 text-right whitespace-nowrap">7.8件</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">会計事務従事者</td><td className="p-3 text-right whitespace-nowrap">12,303人</td><td className="p-3 text-right whitespace-nowrap">0.53倍</td><td className="p-3 text-right whitespace-nowrap">7,892件</td><td className="p-3 text-right whitespace-nowrap">906件</td><td className="p-3 text-right whitespace-nowrap">8.7件</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">職業計</td><td className="p-3 text-right whitespace-nowrap">1,353,609人</td><td className="p-3 text-right whitespace-nowrap">1.20倍</td><td className="p-3 text-right whitespace-nowrap">172,189件</td><td className="p-3 text-right whitespace-nowrap">40,575件</td><td className="p-3 text-right whitespace-nowrap">4.2件</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※厚生労働省「一般職業紹介状況（令和8年10月分）」参考統計表7-2（全国・常用（除パート）・原数値、{CHECKED}確認）。ハローワークを通じた求人・求職の統計で、転職サイトや転職エージェントの求人は含みません。就職1件あたりの紹介は、紹介件数÷就職件数です。管理職の求人は民間の転職サービスを通じた募集も多く、ハローワークの数値は市場の一部です。</p>
        <p className="mb-4">
          管理的職業の有効求人倍率は1.03倍で、求職者より求人がわずかに多い水準です。それでも、<strong>就職1件につき紹介は9.7件</strong>あり、職業全体（4.2件）の2倍を超えます。求人の数が全体の0.38%と少なく、経験の条件が合う求人に限ると選択肢がさらに絞られることが背景にあると考えられます。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職業（企業規模計）</th>
                <th className="p-3 text-right">欠員率</th>
                <th className="p-3 text-right rounded-tr-lg">未充足求人</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy"><td className="p-3">管理的職業従事者</td><td className="p-3 text-right whitespace-nowrap">0.7%</td><td className="p-3 text-right whitespace-nowrap">3.66万人</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">事務従事者</td><td className="p-3 text-right whitespace-nowrap">1.5%</td><td className="p-3 text-right whitespace-nowrap">14.68万人</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">販売従事者</td><td className="p-3 text-right whitespace-nowrap">2.5%</td><td className="p-3 text-right whitespace-nowrap">14.13万人</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">専門的・技術的職業従事者</td><td className="p-3 text-right whitespace-nowrap">2.6%</td><td className="p-3 text-right whitespace-nowrap">32.32万人</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">職業計</td><td className="p-3 text-right whitespace-nowrap">2.6%</td><td className="p-3 text-right whitespace-nowrap">135.95万人</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※厚生労働省「雇用動向調査」令和7年上期 第42-2表・第42-3表（令和7年6月末日現在、{CHECKED}確認）。欠員率は、常用労働者数に対する未充足求人数の割合です。</p>
        <p className="mb-10">
          企業に空いているポストの割合を示す欠員率も、管理職は0.7%で、調査の11の職業区分のうち最も低くなっています。従業員1,000人以上の企業に限ると0.5%です。管理職のポストは社内の昇進でも補充されるため、社外から採用する機会は限られると考えられます。
        </p>
        <h2>理由2：年収800万円を超える人は12.6%</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年間の給与</th>
                <th className="p-3 text-right">全体</th>
                <th className="p-3 text-right">男性</th>
                <th className="p-3 text-right rounded-tr-lg">女性</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">600万円超</td><td className="p-3 text-right whitespace-nowrap">25.8%</td><td className="p-3 text-right whitespace-nowrap">37.4%</td><td className="p-3 text-right whitespace-nowrap">10.5%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">800万円超</td><td className="p-3 text-right whitespace-nowrap">12.6%</td><td className="p-3 text-right whitespace-nowrap">19.2%</td><td className="p-3 text-right whitespace-nowrap">3.9%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">1,000万円超</td><td className="p-3 text-right whitespace-nowrap">6.6%</td><td className="p-3 text-right whitespace-nowrap">10.2%</td><td className="p-3 text-right whitespace-nowrap">1.8%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※国税庁「令和7年分 民間給与実態統計調査」第16表（1年を通じて勤務した給与所得者5,163万人、{CHECKED}確認）から当サイトが合計しました。</p>
        <p className="mb-10">
          ハイクラス向けをうたうサービスでは、年収600万円や800万円などを目安にすることがあります。800万円を超える人は給与所得者の約8人に1人で、同じ水準の求人には、同程度以上の年収や役職の経験を持つ人が応募すると考えられます。職種ごとの平均は<Link href="/knowledge/nenshu-800man-shokugyo/" className={link}>年収800万円の職業</Link>で確認できます。
        </p>
        <h2>理由3：50歳以上は、転職で賃金が減る人のほうが多い</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[440px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年齢</th>
                <th className="p-3 text-right">増加</th>
                <th className="p-3 text-right">うち1割以上</th>
                <th className="p-3 text-right">減少</th>
                <th className="p-3 text-right rounded-tr-lg">増加−減少</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">30〜34歳</td><td className="p-3 text-right whitespace-nowrap">48.6%</td><td className="p-3 text-right whitespace-nowrap">32.8%</td><td className="p-3 text-right whitespace-nowrap">29.0%</td><td className="p-3 text-right whitespace-nowrap">+19.6</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">35〜39歳</td><td className="p-3 text-right whitespace-nowrap">43.5%</td><td className="p-3 text-right whitespace-nowrap">32.8%</td><td className="p-3 text-right whitespace-nowrap">23.9%</td><td className="p-3 text-right whitespace-nowrap">+19.6</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">40〜44歳</td><td className="p-3 text-right whitespace-nowrap">44.9%</td><td className="p-3 text-right whitespace-nowrap">29.9%</td><td className="p-3 text-right whitespace-nowrap">27.4%</td><td className="p-3 text-right whitespace-nowrap">+17.5</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">45〜49歳</td><td className="p-3 text-right whitespace-nowrap">41.1%</td><td className="p-3 text-right whitespace-nowrap">30.0%</td><td className="p-3 text-right whitespace-nowrap">30.1%</td><td className="p-3 text-right whitespace-nowrap">+11.0</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">50〜54歳</td><td className="p-3 text-right whitespace-nowrap">29.4%</td><td className="p-3 text-right whitespace-nowrap">18.4%</td><td className="p-3 text-right whitespace-nowrap">42.0%</td><td className="p-3 text-right whitespace-nowrap">−12.6</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">55〜59歳</td><td className="p-3 text-right whitespace-nowrap">25.5%</td><td className="p-3 text-right whitespace-nowrap">16.8%</td><td className="p-3 text-right whitespace-nowrap">38.9%</td><td className="p-3 text-right whitespace-nowrap">−13.4</td></tr>
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy"><td className="p-3">年齢計</td><td className="p-3 text-right whitespace-nowrap">40.8%</td><td className="p-3 text-right whitespace-nowrap">28.2%</td><td className="p-3 text-right whitespace-nowrap">31.0%</td><td className="p-3 text-right whitespace-nowrap">+9.8</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※厚生労働省「令和7年 雇用動向調査」表6（転職入職者の賃金変動、{CHECKED}確認）。増加−減少の単位はポイントです。パートタイムを含む全体の値で、ハイクラス転職だけの数値ではありません。</p>
        <p className="mb-10">
          30代から40代後半までは、賃金が増えた人が減った人を上回ります。50〜54歳では逆転し、減った人が42.0%です。年収を維持または上げる転職を目指す場合、<strong>40代までと50代以降では難しさが変わる</strong>といえます。
        </p>
        <h2>難しさを下げるための準備</h2>
        <ul className="mb-10">
          <li><strong>実績を数字と範囲で示す</strong>：売上や費用の改善額に加え、部下の人数、予算の規模、決裁の範囲を職務経歴書に書きます。役職名だけでは、会社による権限の違いが伝わりません。</li>
          <li><strong>求人票の役割と自分の経験を一つずつ照らし合わせる</strong>：募集の背景（欠員の補充か、新規事業か）と、入社後に求められる成果を確認します。</li>
          <li><strong>探す期間に余裕を持つ</strong>：条件に合う求人が出る時期は選べません。在職中から登録し、求人が出るのを待てる状態にしておく方法があります。</li>
          <li><strong>複数の経路を使う</strong>：ハイクラス向けのサービスの種類は<Link href="/type/high-class/" className={link}>ハイクラス向け転職エージェント</Link>で比較しています。</li>
          <li><strong>年収の内訳を確認する</strong>：基本給・賞与・業績連動分・退職金を分けて、現職と同じ基準で比べます。</li>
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
          <li><Link href="/type/high-class/" className={link}>ハイクラス向け転職エージェント</Link></li>
          <li><Link href="/review/bizreach/" className={link}>ビズリーチの評判</Link></li>
          <li><Link href="/review/jac/" className={link}>JACリクルートメントの評判</Link></li>
          <li><Link href="/knowledge/nenshu-800man-shokugyo/" className={link}>年収800万円の職業</Link></li>
          <li><Link href="/knowledge/cfo-tenshoku/" className={link}>CFOの転職</Link></li>
          <li><Link href="/knowledge/tenshoku-nenshu-agaru/" className={link}>転職で年収は上がるのか</Link></li>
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
