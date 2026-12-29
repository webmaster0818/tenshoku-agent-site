import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/12jikan-roudou/" },
  title: "12時間労働は当たり前？月20日で残業80時間・週60時間以上働く人は4.3%【労働基準法と統計で確認】",
  description:
    "12時間労働が違法になる場合とならない場合を、労働基準法の条文で確認しました。実働12時間は1日4時間の残業に当たり、月12日で45時間を超えます。残業代の計算例と、失業給付の扱いも整理しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "12時間労働は当たり前？違法になる場合と残業時間の計算",
    description: "実働12時間の日が続いたときの残業時間、法律の上限、残業代の計算例を整理しています。",
  },
};

const CHECKED = "2026年12月30日";
const link = "text-teal font-bold hover:underline";

const faqData = [
  {
    q: "12時間労働は違法ですか？",
    a: "36協定がないまま法定の1日8時間を超えて働かせることは違法です。36協定があっても、時間外労働は原則として月45時間・年360時間までで、特別条項がある場合も年720時間以内、休日労働を含めて月100時間未満・2〜6か月平均80時間以内に収める必要があります。変形労働時間制であらかじめ決められた12時間勤務は、違法ではない場合があります。",
  },
  {
    q: "12時間労働を月に何日続けると残業45時間を超えますか？",
    a: "実働12時間の日は1日4時間の時間外労働になるため、12日で48時間となり月45時間を超えます。休憩1時間を含む拘束12時間なら1日3時間で、15日で45時間、16日で48時間です（当サイト計算）。",
  },
  {
    q: "12時間労働のとき、休憩は何時間必要ですか？",
    a: "労働基準法では、労働時間が8時間を超える場合に少なくとも1時間の休憩が必要です。12時間働く場合も、法律で定められた最低の休憩時間は1時間です。",
  },
  {
    q: "12時間労働の人はどのくらいいますか？",
    a: "1日12時間を週5日続けた場合に当たる週60時間以上働く雇用者は、2025年に4.3%でした。男性は6.5%、女性は1.6%です（令和8年版 労働経済の分析）。",
  },
  {
    q: "12時間労働が理由で辞めると会社都合になりますか？",
    a: "離職票の離職理由が自己都合でも、離職直前の6か月間の時間外労働が一定の基準を超えていれば、ハローワークで特定受給資格者と判断される場合があります。基準の一つは、連続する3か月で月45時間を超える時間外労働です。勤務時間の記録を用意して相談してください。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "e-Gov法令検索 労働基準法", url: "https://laws.e-gov.go.jp/law/322AC0000000049" },
  { label: "e-Gov法令検索 労働基準法施行規則", url: "https://laws.e-gov.go.jp/law/322M40000100023" },
  { label: "厚生労働省 令和8年版 労働経済の分析 第1部第3章（週60時間以上就労雇用者の状況）", url: "https://www.mhlw.go.jp/wp/hakusyo/roudou/26/dl/26-1-1-3.pdf" },
  { label: "厚生労働省 脳・心臓疾患の労災認定（過労死等の労災補償Ⅰ）", url: "https://www.mhlw.go.jp/content/001309213.pdf" },
  { label: "ハローワークインターネットサービス 特定受給資格者及び特定理由離職者の範囲の概要", url: "https://www.hellowork.mhlw.go.jp/insurance/insurance_range.html" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "12時間労働は当たり前か" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            12時間労働は当たり前？違法になる場合・残業時間・残業代を労働基準法と統計で確認
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "4時間", l: "実働12時間の日の時間外労働" },
              { v: "80時間", l: "月20日続けた場合の時間外労働" },
              { v: "4.3%", l: "週60時間以上働く雇用者の割合（2025年）" },
              { v: "12日", l: "月45時間の上限を超える日数" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            12時間労働は<strong>当たり前ではありません</strong>。法定労働時間は1日8時間で、実働12時間の日は4時間の残業に当たります。月20日続けると残業は80時間になり、36協定の原則の上限である月45時間を大きく超えます。1日12時間・週5日に当たる<strong>週60時間以上働く人は、2025年で4.3%</strong>です。
          </p>
          <p className="text-xs text-text-muted mt-3">法令と統計は、いずれも{CHECKED}に公的機関のサイトで確認しました。時間と金額の計算は当サイトによるものです。個別の違法性は、労働基準監督署などにご確認ください。</p>
        </div>

        <h2>毎日12時間働くと、残業時間は何時間になるか</h2>
        <p className="mb-4">
          労働基準法の法定労働時間は、休憩を除いて1日8時間・1週40時間です（第32条）。実働12時間の日は、4時間が時間外労働になります。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[480px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">1か月に12時間働く日数</th>
                <th className="p-3 text-right">時間外労働の合計</th>
                <th className="p-3 text-left rounded-tr-lg">法律上の上限・基準との関係</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">5日</td><td className="p-3 text-right whitespace-nowrap">20時間</td><td className="p-3">原則の上限（月45時間）の範囲内</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">11日</td><td className="p-3 text-right whitespace-nowrap">44時間</td><td className="p-3">原則の上限の範囲内</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">12日</td><td className="p-3 text-right whitespace-nowrap">48時間</td><td className="p-3">月45時間を超える。特別条項つきの36協定が必要</td></tr>
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy"><td className="p-3">20日</td><td className="p-3 text-right whitespace-nowrap">80時間</td><td className="p-3">過労死の認定基準の「2〜6か月平均で月80時間」に並ぶ水準</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">22日</td><td className="p-3 text-right whitespace-nowrap">88時間</td><td className="p-3">2か月続けると、2〜6か月平均80時間以内という法律の上限を超える</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">25日</td><td className="p-3 text-right whitespace-nowrap">100時間</td><td className="p-3">単月でも違法（月100時間未満が上限）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※1日の法定労働時間8時間を超えた分だけを当サイトで計算しました（1日4時間×日数）。休日労働や、週40時間を超えた分は含みません。実際の時間外労働はこの表より多くなる場合があります。</p>
        <p className="mb-10">
          休憩1時間を含めて「拘束12時間」の場合は、実働11時間で時間外労働は1日3時間です。20日で60時間となり、この場合も月45時間を超えます。求人票や雇用契約書では、拘束時間と実働時間のどちらを指しているかを確認してください。
        </p>
        <h2>12時間労働が違法になる場合・ならない場合</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[520px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">状況</th>
                <th className="p-3 text-left rounded-tr-lg">扱い</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">36協定（時間外労働の労使協定）がないのに、法定労働時間を超えて働かせている</td><td className="p-3">違法（労働基準法第32条・第36条）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">36協定はあるが、月45時間・年360時間を超えていて、特別条項がない</td><td className="p-3">違法。特別条項があっても、月45時間を超えられるのは年6か月まで</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">特別条項があり、年720時間以内・月100時間未満・2〜6か月平均80時間以内に収まっている</td><td className="p-3">違法ではない（100時間と80時間は休日労働を含む）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">1か月単位の変形労働時間制で、あらかじめ12時間勤務の日が決められている</td><td className="p-3">平均で週40時間以内なら、12時間の日も法定労働時間内として扱える</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">1年単位の変形労働時間制</td><td className="p-3">1日の限度は10時間のため、12時間を所定労働時間にすることはできない</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">管理監督者</td><td className="p-3">労働時間の上限の規定は適用されない（第41条）。役職名だけでは判断されない</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※労働基準法第32条・第32条の2・第32条の4・第36条・第41条、労働基準法施行規則第12条の4（{CHECKED}確認）。災害時などの例外や、業務の種類によって別の上限が定められている場合があります。</p>
        <p className="mb-4">
          特別条項を使っても、毎月20日の12時間労働を1年間続けることはできません。月80時間を6か月、残りの6か月を上限の45時間にすると年750時間になり、年720時間の上限を超えます。
        </p>
        <p className="mb-10">
          交替制の職場で12時間勤務が組まれている場合は、1か月単位の変形労働時間制が使われていることがあります。30日の月の法定労働時間の総枠は171.4時間のため、12時間勤務なら14日（168時間）までが目安です。出勤日数がこれより多い場合は、超えた分に割増賃金が必要です。
        </p>
        <h2>12時間働く人は少数派：週60時間以上は4.3%</h2>
        <p className="mb-4">
          1日12時間を週5日続けると、1週間の労働時間は60時間です。厚生労働省の「令和8年版 労働経済の分析」によると、週60時間以上働く雇用者の割合は2025年に<strong>4.3%</strong>（男性6.5%、女性1.6%）で、前年より0.3ポイント下がりました。長時間労働の人は減っており、12時間労働が当たり前とは言えません。
        </p>
        <p className="text-xs text-text-muted mb-4">※労働力調査をもとにした、休業者を除く非農林業の雇用者に占める割合です（{CHECKED}確認）。</p>
        <p className="mb-10">
          一般的な残業時間の水準は<Link href="/knowledge/zangyo-average/" className={link}>平均残業時間</Link>で確認できます。
        </p>
        <h2>健康への影響を判断する基準</h2>
        <p className="mb-4">
          厚生労働省の脳・心臓疾患の労災認定基準では、時間外労働が月45時間を超えて長くなるほど業務と発症の関連が強まるとされ、<strong>発症前1か月におおむね100時間、または2〜6か月間の平均で月80時間を超える</strong>場合は、関連が強いと評価されます。月20日の12時間労働はこの80時間に並びます。
        </p>
        <p className="mb-10">
          同じ基準では、終業から次の始業までの時間（勤務間インターバル）が、おおむね11時間未満の勤務があるかどうかも評価の対象です。実働12時間に休憩1時間を加えると拘束は13時間で、残りはちょうど11時間です。通勤に往復2時間かかる人は、食事や入浴を含めて自宅で過ごせる時間が9時間になります。月70時間台の残業については<Link href="/knowledge/zangyo-70jikan/" className={link}>残業70時間は違法か</Link>で説明しています。
        </p>
        <h2>12時間労働の残業代の計算例</h2>
        <p className="mb-4">
          時間外労働の割増率は25%以上、月60時間を超えた分は50%以上です（労働基準法第37条）。1時間あたりの賃金が2,000円の人が、12時間労働を月20日続けた場合の計算は次のとおりです。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[460px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">区分</th>
                <th className="p-3 text-right">時間</th>
                <th className="p-3 text-right">計算</th>
                <th className="p-3 text-right rounded-tr-lg">金額</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">月60時間まで</td><td className="p-3 text-right whitespace-nowrap">60時間</td><td className="p-3 text-right whitespace-nowrap">2,000円×1.25×60時間</td><td className="p-3 text-right whitespace-nowrap">150,000円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">月60時間を超えた分</td><td className="p-3 text-right whitespace-nowrap">20時間</td><td className="p-3 text-right whitespace-nowrap">2,000円×1.5×20時間</td><td className="p-3 text-right whitespace-nowrap">60,000円</td></tr>
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy"><td className="p-3">合計</td><td className="p-3 text-right whitespace-nowrap">80時間</td><td className="p-3 text-right whitespace-nowrap"></td><td className="p-3 text-right whitespace-nowrap">210,000円</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※当サイトの計算です。深夜（午後10時〜午前5時）に働いた場合は、25%以上の深夜割増が加わります。</p>
        <p className="mb-10">
          固定残業代がある会社でも、決められた時間を超えた分は追加の支払いが必要です。給与明細の残業時間と、実際の勤務時間の記録を比べてください。
        </p>
        <h2>12時間労働が続いているときにできること</h2>
        <ul className="mb-10">
          <li><strong>勤務時間を記録する</strong>：始業・終業の時刻を、入退館やパソコンの記録、メールの送信時刻などとあわせて残します。</li>
          <li><strong>36協定を確認する</strong>：36協定は職場での掲示や書面の交付などで従業員に周知する必要があります。特別条項の有無と上限の時間を確認します。</li>
          <li><strong>労働基準監督署などに相談する</strong>：残業代の未払いや上限を超える労働は、勤務先を管轄する労働基準監督署に相談できます。</li>
          <li><strong>退職する場合は失業給付の扱いを確認する</strong>：離職の直前6か月間に、時間外労働が連続する3か月で月45時間を超えた、いずれか1か月で100時間を超えた、または連続する2か月以上の平均で月80時間を超えた場合などは、特定受給資格者に当たる可能性があります。</li>
          <li><strong>残業時間を示している求人を探す</strong>：転職では、月平均の残業時間と休日数を比べます。探し方は<Link href="/knowledge/teiji-kaereru-shigoto/" className={link}>定時で帰れる仕事</Link>にまとめています。</li>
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
          <li><Link href="/knowledge/zangyo-70jikan/" className={link}>残業70時間は違法か</Link></li>
          <li><Link href="/knowledge/zangyo-average/" className={link}>平均残業時間</Link></li>
          <li><Link href="/knowledge/zangyo-shitakunai/" className={link}>残業したくないのはわがままか</Link></li>
          <li><Link href="/knowledge/teiji-kaereru-shigoto/" className={link}>定時で帰れる仕事</Link></li>
          <li><Link href="/knowledge/black-kigyo-tokucho/" className={link}>ブラック企業の特徴</Link></li>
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
