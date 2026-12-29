import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/kekkon-tenshoku-timing/" },
  title: "結婚と転職のタイミングはどちらが先？有給6か月・育休1年・失業給付の条件で比べる【法令と統計で確認】",
  description:
    "結婚と転職の順番を、有給休暇（入社6か月）・育児休業（1年未満の除外）・失業給付の条件で比べました。結婚で引っ越して通えなくなった退職の扱いと、結婚前後の就業継続79.8%の統計も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "結婚と転職のタイミングはどちらが先？制度の条件で比べる",
    description: "有給休暇・育児休業・失業給付の条件から、結婚前後の転職時期の決め方を整理しています。",
  },
};

const CHECKED = "2026年12月30日";
const link = "text-teal font-bold hover:underline";

const faqData = [
  {
    q: "結婚と転職はどちらを先にするべきですか？",
    a: "一律の正解はありません。式まで半年以上あり住む地域が変わらない場合は結婚前、引っ越しで通勤できなくなる場合は転居の時期に合わせる方法が目安です。入社6か月で法定の有給休暇が付き、入社1年未満は労使協定で育児休業の対象外になる場合がある点を基準に判断します。",
  },
  {
    q: "結婚を機に退職すると失業給付はすぐもらえますか？",
    a: "結婚に伴う住所の変更で通勤が不可能または困難になって離職した場合は、特定理由離職者に当たる可能性があり、認められれば給付制限がありません。通勤に支障がない結婚退職は通常の自己都合退職として扱われ、7日間の待期の後に原則1か月の給付制限があります。判断はハローワークが行います。",
  },
  {
    q: "入社してすぐ結婚休暇は取れますか？",
    a: "結婚休暇は法律で定められた制度ではなく、会社の就業規則によります。法定の年次有給休暇は、入社から6か月間続けて勤務し、全労働日の8割以上出勤した人に10日付きます。内定後に就業規則の休暇の欄を確認してください。",
  },
  {
    q: "結婚を理由に仕事を辞める人はどのくらいいますか？",
    a: "第16回出生動向基本調査では、2015〜2019年に結婚した夫婦の妻のうち、結婚の前後で就業を続けた人が79.8%、結婚退職が14.0%でした。令和7年の雇用動向調査では、離職者のうち結婚を理由とする人は0.5%です。",
  },
  {
    q: "結婚の予定を会社に伝えないと問題になりますか？",
    a: "採用選考で結婚の予定を伝える義務を定めた法令は、当サイトが確認した範囲では見当たりませんでした。入社直後に休暇や転居の予定がある場合は、内定後の条件確認の段階で日程を伝えると調整しやすくなります。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "国立社会保障・人口問題研究所 第16回出生動向基本調査 結果の概要", url: "https://www.ipss.go.jp/ps-doukou/j/doukou16/JNFS16gaiyo.pdf" },
  { label: "厚生労働省 令和7年 雇用動向調査結果の概況", url: "https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/dl/gaikyou.pdf" },
  { label: "厚生労働省 令和7年 転職者実態調査の概況", url: "https://www.mhlw.go.jp/toukei/list/dl/6-18c-r07-gaikyo.pdf" },
  { label: "厚生労働省 令和7年 人口動態統計月報年計（概数）結果の概要", url: "https://www.mhlw.go.jp/toukei/saikin/hw/jinkou/geppo/nengai25/dl/kekka.pdf" },
  { label: "ハローワークインターネットサービス 特定受給資格者及び特定理由離職者の範囲の概要", url: "https://www.hellowork.mhlw.go.jp/insurance/insurance_range.html" },
  { label: "厚生労働省 雇用保険の給付制限の案内（令和7年4月以降）", url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000160564_00045.html" },
  { label: "厚生労働省 Q&A〜育児休業等給付〜", url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000158500.html" },
  { label: "厚生労働省 性差別禁止指針（平成18年厚生労働省告示第614号）", url: "https://www.mhlw.go.jp/file/06-Seisakujouhou-11900000-Koyoukintoujidoukateikyoku/0000209450.pdf" },
  { label: "e-Gov法令検索 労働基準法", url: "https://laws.e-gov.go.jp/law/322AC0000000049" },
  { label: "e-Gov法令検索 育児・介護休業法", url: "https://laws.e-gov.go.jp/law/403AC0000000076" },
  { label: "e-Gov法令検索 雇用保険法", url: "https://laws.e-gov.go.jp/law/349AC0000000116" },
  { label: "e-Gov法令検索 健康保険法", url: "https://laws.e-gov.go.jp/law/211AC0000000070" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "結婚と転職のタイミング" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            結婚と転職のタイミングはどちらが先？有給・育休・失業給付の条件で比べる
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "6か月", l: "法定の有給休暇が付くまでの勤続期間" },
              { v: "1年", l: "労使協定で育児休業の対象外にできる勤続期間の上限" },
              { v: "79.8%", l: "結婚の前後で就業を続けた妻（2015〜19年に結婚）" },
              { v: "4.2%", l: "25〜29歳女性の離職者のうち結婚が理由の人" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            結婚と転職のどちらを先にするかは、<strong>入社から6か月で付く有給休暇</strong>と、<strong>入社1年未満は育児休業の対象外にできる</strong>という2つの区切りから考えると決めやすくなります。住む地域が変わらず、式まで半年以上あるなら結婚前の転職、引っ越しで今の職場に通えなくなるなら転居に合わせた転職が目安です。
          </p>
          <p className="text-xs text-text-muted mt-3">法令と統計は、いずれも{CHECKED}に公的機関のサイトで確認しました。個別の受給の可否は、勤務先・ハローワーク・加入している健康保険にご確認ください。体験談は掲載していません。</p>
        </div>

        <h2>妻の約8割は、結婚の前後で仕事を続けている</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">結婚した年</th>
                <th className="p-3 text-right">就業継続</th>
                <th className="p-3 text-right rounded-tr-lg">結婚退職</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">1985〜89年</td><td className="p-3 text-right whitespace-nowrap">56.6%</td><td className="p-3 text-right whitespace-nowrap">37.3%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">1995〜99年</td><td className="p-3 text-right whitespace-nowrap">58.3%</td><td className="p-3 text-right whitespace-nowrap">31.2%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">2005〜09年</td><td className="p-3 text-right whitespace-nowrap">65.5%</td><td className="p-3 text-right whitespace-nowrap">24.1%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">2010〜14年</td><td className="p-3 text-right whitespace-nowrap">73.5%</td><td className="p-3 text-right whitespace-nowrap">17.6%</td></tr>
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy"><td className="p-3">2015〜19年</td><td className="p-3 text-right whitespace-nowrap">79.8%</td><td className="p-3 text-right whitespace-nowrap">14.0%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※国立社会保障・人口問題研究所「第16回出生動向基本調査」図表9-2（{CHECKED}確認）。初婚どうしの夫婦の妻について、結婚を決めたときと結婚直後の就業を比べたものです。仕事が変わっていても、両時点で就業していれば「就業継続」に含まれます。夫の値はこの図にありません。</p>
        <p className="mb-4">
          厚生労働省の「令和7年 雇用動向調査」では、離職者のうち結婚を理由とする人は全体で0.5%、割合が最も高い25〜29歳の女性でも4.2%です。結婚だけを理由に仕事を辞める人は少数派で、転職の時期は、結婚の予定よりも制度の条件と働く場所から決める考え方が合っています。
        </p>
        <p className="mb-10">
          一方、転職した人に理由を3つまで聞いた「令和7年 転職者実態調査」では、「結婚・出産・育児のため」に前の会社を辞めた人が25〜29歳で9.7%、30〜34歳で11.2%、35〜39歳で11.4%います。令和7年の平均初婚年齢は夫31.0歳・妻29.7歳で、この年代は転職と結婚の検討が重なりやすい時期です。
        </p>
        <h2>勤続期間で変わる制度：入社1年が一つの区切り</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[620px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">制度</th>
                <th className="p-3 text-left">必要な期間</th>
                <th className="p-3 text-left rounded-tr-lg">結婚前後の転職で起きること</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">年次有給休暇（労働基準法第39条）</td><td className="p-3">入社から6か月の継続勤務と8割以上の出勤で10日</td><td className="p-3">入社半年以内に結婚式や新婚旅行があると、法定の有給休暇を使えない。会社独自の結婚休暇や入社時の有給付与の有無を確認する</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">育児休業（育児・介護休業法第6条）</td><td className="p-3">労使協定がある会社では、入社1年未満の人を対象外にできる</td><td className="p-3">入社後すぐに子どもを考える場合は、協定で除外されていないかを確認する</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">育児休業給付金（雇用保険）</td><td className="p-3">休業開始前の2年間に、11日以上働いた月などが12か月以上</td><td className="p-3">退職から再就職までの空白が長いと、月数が足りなくなる場合がある</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">退職後の出産手当金・出産育児一時金（健康保険法第104条・第106条）</td><td className="p-3">退職日までに1年以上続けて被保険者であること</td><td className="p-3">入社1年未満で退職すると、退職後の給付を受けられない場合がある</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※e-Gov法令検索、厚生労働省「Q&A〜育児休業等給付〜」（{CHECKED}確認）。会社の就業規則で、法律より有利な条件が定められている場合があります。</p>
        <p className="mb-10">
          例えば4月1日に入社した場合、法定の有給休暇10日が付くのは10月1日、労使協定による育児休業の除外の対象から外れるのは翌年の4月1日です。結婚式の予定日と、子どもを考える時期をこの2つの日付に重ねると、転職を先にするか後にするかを決めやすくなります。妊娠や不妊治療を考えている場合の条件は、<Link href="/knowledge/ninkatsu-tenshoku/" className={link}>妊活中の転職で確認すること</Link>で詳しく説明しています。
        </p>
        <h2>結婚前と結婚後、どちらに転職するか</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[560px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">状況</th>
                <th className="p-3 text-left">向いている時期</th>
                <th className="p-3 text-left rounded-tr-lg">理由</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">結婚後も同じ地域に住み、式まで半年以上ある</td><td className="p-3">結婚前</td><td className="p-3">入社から6か月で有給休暇が付き、式の準備や旅行に使える</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">結婚で引っ越し、今の職場に通えなくなる</td><td className="p-3">引っ越しの時期に合わせる</td><td className="p-3">住所の変更で通勤が難しくなった退職は、失業給付の条件が軽くなる場合がある</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">結婚後すぐに子どもを考えている</td><td className="p-3">子どもを考える時期の1年以上前、または育児休業からの復帰後</td><td className="p-3">入社1年未満は育児休業の対象外となる会社がある</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">式や引っ越しの準備で忙しい</td><td className="p-3">手続きが落ち着いた結婚後</td><td className="p-3">面接の日程や、引き継ぎと準備の重なりを避けられる</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※制度の条件をもとに、当サイトが整理した目安です。家計や勤務先の事情により、適した時期は変わります。</p>
        <p className="mb-10">
          在職中に転職先を決めておくと、収入と社会保険の空白を短くできます。結婚準備と並行して進める場合は、<Link href="/knowledge/when-to-start/" className={link}>転職活動を始める時期</Link>も参考にしてください。
        </p>
        <h2>結婚で引っ越す場合の失業給付</h2>
        <p className="mb-4">
          ハローワークは「結婚に伴う住所の変更」により通勤が不可能または困難になって離職した人を、<strong>特定理由離職者</strong>の範囲に挙げています。通常の自己都合退職との違いは次のとおりです。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[520px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className="p-3 text-left">通常の自己都合退職</th>
                <th className="p-3 text-left rounded-tr-lg">結婚による転居で通勤困難になった退職</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">必要な雇用保険の加入</td><td className="p-3">離職前の2年間に12か月以上</td><td className="p-3">離職前の1年間に6か月以上でも可</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">給付制限</td><td className="p-3">7日間の待期の後、原則1か月（過去5年間に2回以上の自己都合退職などは3か月）</td><td className="p-3">正当な理由があると認められれば、給付制限はない</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※雇用保険法第13条・第33条、ハローワークインターネットサービス「特定受給資格者及び特定理由離職者の範囲の概要」、厚生労働省の給付制限の案内（{CHECKED}確認）。退職日が令和7年4月1日以降の場合の内容です。</p>
        <p className="mb-10">
          該当するかどうかはハローワークが判断します。結婚の時期、転居した日、通勤にかかる時間が分かる書類をそろえ、退職前に住所地のハローワークへ確認してください。
        </p>
        <h2>面接で結婚の予定を聞かれたとき</h2>
        <p className="mb-4">
          厚生労働省の指針は、採用面接で結婚の予定の有無や、子どもが生まれた場合の継続就労の希望を、男女のどちらか一方にだけ質問することを、男女雇用機会均等法に反する取扱いの例に挙げています。答える義務を定めた法令は、当サイトが確認した範囲では見当たりませんでした。
        </p>
        <p className="mb-10">
          結婚式や引っ越しの日程が入社時期や勤務地に影響する場合は、内定後の条件確認の段階で「入社後の◯月に◯日間の休暇を希望している」のように、日程だけを伝える方法があります。転勤の範囲は、求人票や労働条件通知書の「変更の範囲」の欄で確認できます。
        </p>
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
          <li><Link href="/knowledge/ninkatsu-tenshoku/" className={link}>妊活中の転職で確認すること</Link></li>
          <li><Link href="/knowledge/30dai-josei-tenshoku/" className={link}>30代女性の転職</Link></li>
          <li><Link href="/knowledge/shigoto-yamedoki/" className={link}>仕事の辞めどき</Link></li>
          <li><Link href="/knowledge/when-to-start/" className={link}>転職活動を始める時期</Link></li>
          <li><Link href="/review/tokihana-career/" className={link}>トキハナキャリア（結婚・ライフステージの転職支援）</Link></li>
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
