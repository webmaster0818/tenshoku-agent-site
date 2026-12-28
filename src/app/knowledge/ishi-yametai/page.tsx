import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/ishi-yametai/" },
  title: "医者を辞めたいときの選択肢｜勤務医の労働時間・年収・転職先を厚生労働省の統計で確認【2026年】",
  description:
    "医者を辞めたいと感じたときの選択肢を、医師の勤務実態調査（令和7年）、医師・歯科医師・薬剤師統計（令和6年）、賃金構造基本統計調査（令和7年）と医師の働き方改革の上限規制で確認しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "医者を辞めたいときの選択肢｜厚生労働省の統計で確認",
    description: "勤務医の労働時間・勤務先・年収と、辞める前に確認したい制度を厚生労働省の資料で整理しています。",
  },
};

const CHECKED = "2026年11月29日";
const link = "text-teal font-bold hover:underline";

// 厚生労働省 令和8年度医師の働き方改革の推進等に関する検討会（第2回）参考資料 p.6（病院・常勤勤務医の週労働時間の区分別割合・%）
const hours = [
  { k: "40時間未満", h28: 16.1, r4: 22.5, r7: 31.1 },
  { k: "40〜50時間", h28: 21.0, r4: 32.7, r7: 34.6 },
  { k: "50〜60時間", h28: 23.7, r4: 23.7, r7: 19.3 },
  { k: "60〜70時間", h28: 18.4, r4: 12.1, r7: 8.5 },
  { k: "70〜80時間", h28: 11.1, r4: 5.4, r7: 4.1 },
  { k: "80〜90時間", h28: 5.6, r4: 2.3, r7: 1.5 },
  { k: "90〜100時間", h28: 2.5, r4: 0.9, r7: 0.6 },
  { k: "100時間以上", h28: 1.6, r4: 0.5, r7: 0.3 },
];
const sum = (key: "h28" | "r4" | "r7", from: number) =>
  hours.slice(from).reduce((a, x) => a + x[key], 0);
const over60 = { h28: sum("h28", 3), r4: sum("r4", 3), r7: sum("r7", 3) };
const over80 = { r4: sum("r4", 5), r7: sum("r7", 5) };

// 賃金構造基本統計調査 令和7年（職種）第1表「医師」一般労働者・産業計（千円）
const wage = [
  { k: "企業規模計（男女計）", s: 1027.7, b: 1164.1, ot: 19 },
  { k: "1,000人以上", s: 885.0, b: 1336.4, ot: 25 },
  { k: "100〜999人", s: 1210.9, b: 1016.7, ot: 11 },
  { k: "10〜99人", s: 1494.7, b: 230.3, ot: 2 },
];
const annual = (s: number, b: number) => (s * 12 + b) / 10; // 万円

const faq = [
  {
    q: "医者を辞めたいと考える医師は多いのですか？",
    a: "医師に限って退職や転職の理由を集計した公的統計は、当サイトでは確認できていません。参考になる数値として、厚生労働省の医師の勤務実態調査では、週60時間以上働く病院の常勤勤務医の割合が平成28年の39.2%から令和7年の15.0%まで下がっています。",
  },
  {
    q: "勤務医の労働時間の上限は何時間ですか？",
    a: "2024年4月から、医師の時間外・休日労働は原則（A水準）で年960時間が上限です。救急医療などを担う医療機関で都道府県の指定を受けたB水準・連携B水準、研修医などのC水準では年1,860時間で、いずれの水準でも月100時間未満の上限がかかります（例外あり）。",
  },
  {
    q: "病院を辞めて診療所に移ると年収は下がりますか？",
    a: "賃金構造基本統計調査（令和7年）の医師の年収の目安（所定内給与×12＋年間賞与・当サイト計算）は、企業規模1,000人以上で約1,195.6万円、10〜99人で約1,816.7万円で、規模の小さい事業所の方が高い結果です。ただし、勤務先の種類（病院・診療所）別の集計ではなく、雇われている医師だけが対象のため、目安としてご覧ください。",
  },
  {
    q: "医師の転職で紹介会社を使うときの注意点はありますか？",
    a: "職業紹介事業者は、厚生労働省の人材サービス総合サイトで就職者数・6か月以内の離職者数・手数料などを公開する義務があります。お祝い金などの名目で社会通念上相当な程度を超える金銭を渡して求職を勧めることは、職業安定法の指針で禁止されています。利用前にこれらの情報をご確認ください。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "厚生労働省 令和8年度医師の働き方改革の推進等に関する検討会（第2回・令和8年9月10日）参考資料（令和7年 医師の勤務実態調査）", url: "https://www.mhlw.go.jp/content/10803000/001747711.pdf" },
  { label: "厚生労働省「建設業・ドライバー・医師等の時間外労働の上限規制」", url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/gyosyu/topics/01.html" },
  { label: "厚生労働省 いきいき働く医療機関サポートWeb「医師の勤務間インターバルの仕組みについて」", url: "https://iryou-kinmukankyou.mhlw.go.jp/files/Attachment/535/%E5%8B%A4%E5%8B%99%E9%96%93%E3%82%A4%E3%83%B3%E3%82%BF%E3%83%BC%E3%83%90%E3%83%AB.pdf" },
  { label: "厚生労働省「令和6年 医師・歯科医師・薬剤師統計の概況」結果の概要", url: "https://www.mhlw.go.jp/toukei/saikin/hw/ishi/24/dl/R06_kekka-1.pdf" },
  { label: "e-Stat 令和7年 賃金構造基本統計調査（職種）第1表", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116" },
  { label: "厚生労働省「全国及びブロック別 職種別離職率」（医療・介護・保育分野・令和5年度実績）", url: "https://www.mhlw.go.jp/content/11600000/001754262.pdf" },
  { label: "厚生労働省「職業紹介事業者の皆様へ（お祝い金・転職勧奨の禁止）」", url: "https://www.mhlw.go.jp/content/000965449.pdf" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "医者を辞めたいときの選択肢" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            医者を辞めたいときの選択肢｜勤務医の労働時間・年収・転職先を統計で確認
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "15.0%", l: "週60時間以上働く病院の常勤勤務医（令和7年）" },
              { v: "年960時間", l: "時間外・休日労働の上限（A水準）" },
              { v: "111,699人", l: "診療所で働く医師（令和6年末）" },
              { v: "4.8%", l: "紹介で就職した医師の6か月以内の離職率（平均値）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            医者を辞めたいと感じたときの選択肢は、<strong>医師を続けたまま勤務先や働き方を変える</strong>方法と、<strong>医師以外の仕事に移る</strong>方法に分かれます。
            厚生労働省の統計では、医療施設で働く医師331,092人のうち診療所で働く医師が111,699人（令和6年末）いるほか、病院の常勤勤務医の労働時間は2024年4月の上限規制の前後で短くなっています。
            辞めるかどうかを決める前に、今の勤務先の水準（A・B・C）と労働時間が上限内かを確認し、転職先の候補と比べる方法をおすすめします。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に、厚生労働省とe-Statの資料で数値を確認しています。個別の勤務条件は勤務先や医療機関によって異なります。
          </p>
        </div>

        <h2>勤務医の労働時間は短くなっている：週労働時間の分布</h2>
        <p>厚生労働省の医師の勤務実態調査で、病院の常勤勤務医の週労働時間（兼業先を含む）の分布は次のとおりです。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">週労働時間</th>
                <th className="p-3 text-right">平成28年</th>
                <th className="p-3 text-right">令和4年</th>
                <th className="p-3 text-right rounded-tr-lg">令和7年</th>
              </tr>
            </thead>
            <tbody>
              {hours.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right">{x.h28.toFixed(1)}%</td>
                  <td className="p-3 text-right">{x.r4.toFixed(1)}%</td>
                  <td className="p-3 text-right">{x.r7.toFixed(1)}%</td>
                </tr>
              ))}
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy">
                <td className="p-3">60時間以上の合計（年960時間超に相当）</td>
                <td className="p-3 text-right">{over60.h28.toFixed(1)}%</td>
                <td className="p-3 text-right">{over60.r4.toFixed(1)}%</td>
                <td className="p-3 text-right">{over60.r7.toFixed(1)}%</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※出典：<a href="https://www.mhlw.go.jp/content/10803000/001747711.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">厚生労働省 医師の働き方改革の推進等に関する検討会 参考資料</a> p.6。令和7年調査は令和7年10月6日〜12日に実施され、分析対象の病院・常勤勤務医は13,205人です。60時間以上の合計は当サイトで足し上げたもので、資料に記載された値（平成28年39.2%・令和7年15.0%）と一致しています。{CHECKED}確認。
        </p>
        <p className="mb-10">
          週80時間以上の割合は、令和4年の{over80.r4.toFixed(1)}%から令和7年の{over80.r7.toFixed(1)}%に下がっています（当サイト計算）。週80時間は、資料の換算式（（週労働時間−40時間）×48週）で年1,920時間にあたり、B・C水準の上限（年1,860時間）を上回る水準の目安です。
          一方で、令和7年でも週60時間以上の割合は外科25.1%、救急科23.7%、産婦人科22.8%と、診療科によって差があります（同資料 p.8）。
          長時間労働が理由で辞めたいと考えている場合は、診療科や医療機関を変えることで状況が変わる可能性があります。
        </p>

        <h2>医師の働き方改革の上限：今の勤務が上限内かを確認する</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">水準</th>
                <th className="p-3 text-left">対象</th>
                <th className="p-3 text-left rounded-tr-lg">時間外・休日労働の上限（年）</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">A水準</td><td className="p-3">下記以外の医師</td><td className="p-3">960時間</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">連携B水準</td><td className="p-3">医師の派遣を通じて地域医療を確保する医療機関</td><td className="p-3">通算1,860時間（各医療機関では960時間）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">B水準</td><td className="p-3">救急医療など地域医療の確保に必要な医療機関</td><td className="p-3">1,860時間</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">C-1・C-2水準</td><td className="p-3">臨床研修医・専攻医、高度な技能の修得をする医師</td><td className="p-3">1,860時間</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          どの水準でも月100時間未満の上限がかかり（例外あり）、時間外・休日労働が月100時間以上になる見込みの医師は面接指導を受けることになっています。
          B・連携B・C水準の医療機関では、始業から24時間以内に9時間の休息（15時間の連続勤務制限）、宿日直許可のない宿直明けは46時間以内に18時間の休息（28時間の連続勤務制限）の勤務間インターバルが義務で、A水準では努力義務です。
          B・連携B水準は2035年度末を目標に解消する方向とされています。今の勤務がこれらを超えている場合は、辞める前に都道府県の医療勤務環境改善支援センターや労働基準監督署への相談も選択肢になります。
        </p>

        <h2>医師の勤務先の内訳：病院と診療所</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">勤務先（医療施設従事医師）</th>
                <th className="p-3 text-right">医師数</th>
                <th className="p-3 text-right rounded-tr-lg">平均年齢</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">病院（医育機関附属の病院を除く）</td><td className="p-3 text-right">161,113人</td><td className="p-3 text-right">47.9歳</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">医育機関附属の病院</td><td className="p-3 text-right">58,280人</td><td className="p-3 text-right">39.7歳</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">診療所</td><td className="p-3 text-right">111,699人</td><td className="p-3 text-right">60.1歳</td></tr>
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy"><td className="p-3">医療施設の合計</td><td className="p-3 text-right">331,092人</td><td className="p-3 text-right">－</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※出典：<a href="https://www.mhlw.go.jp/toukei/saikin/hw/ishi/24/dl/R06_kekka-1.pdf" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">厚生労働省「令和6年 医師・歯科医師・薬剤師統計の概況」</a>（令和6年12月31日現在）。{CHECKED}確認。
        </p>
        <p className="mb-10">
          届出医師数は347,772人で、その95.2%が医療施設で働いています。診療所の医師111,699人のうち、開設者・代表者は70,046人、勤務者は41,653人で、勤務者は前回調査（令和4年）から12.6%増えています。
          病院を辞めて診療所の勤務医になる、非常勤で働くといった、医師を続けたまま働き方を変える選択肢は統計上も広がっています。
          休業から復職した医師の就業状況でも、常勤が減り非常勤と診療所の勤務者が増えています（同じ検討会の参考資料）。
        </p>

        <h2>医師の年収の目安：勤務先の規模で差がある</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">企業規模</th>
                <th className="p-3 text-right">所定内給与（月）</th>
                <th className="p-3 text-right">年間賞与</th>
                <th className="p-3 text-right">超過労働（月）</th>
                <th className="p-3 text-right rounded-tr-lg">年収の目安</th>
              </tr>
            </thead>
            <tbody>
              {wage.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{(x.s / 10).toFixed(1)}万円</td>
                  <td className="p-3 text-right whitespace-nowrap">{(x.b / 10).toFixed(1)}万円</td>
                  <td className="p-3 text-right">{x.ot}時間</td>
                  <td className="p-3 text-right whitespace-nowrap font-bold">約{annual(x.s, x.b).toFixed(1)}万円</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※出典：<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">e-Stat 令和7年 賃金構造基本統計調査（職種）第1表</a>「医師」（一般労働者・男女計）。年収の目安は所定内給与×12＋年間賞与で当サイトが計算しました。給与は令和7年6月分、賞与は令和6年の1年間の値です。{CHECKED}確認。
        </p>
        <p className="mb-10">
          雇われて働く医師の平均年齢は45.7歳、年収の目安は約{annual(1027.7, 1164.1).toFixed(1)}万円です。
          企業規模1,000人以上では超過労働が月25時間と長い一方で、10〜99人では月2時間で、年収の目安は10〜99人の方が高くなっています。
          この統計は開業医（診療所の開設者）を含まず、病院・診療所の別でもないため、勤務先を変えたときの年収の目安として参考にしてください。
        </p>

        <h2>医者を辞めたいときに確認したいこと</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "辞めたい理由が勤務先にあるか、医師の仕事にあるかを分ける", d: "労働時間・当直・人間関係など勤務先に原因がある場合は、医療機関や診療科を変えることで解決する可能性があります。上の統計のとおり、労働時間は診療科や医療機関の規模で差があります。" },
            { t: "勤務先の水準と労働時間の記録を確認する", d: "勤務先がA水準かB・C水準かで、時間外・休日労働の上限と勤務間インターバルの扱いが異なります。勤怠の記録を手元に残しておくと、相談や転職先との条件の比較に使えます。" },
            { t: "紹介会社の公開情報を確認する", d: "職業紹介事業者は、人材サービス総合サイトで就職者数・6か月以内の離職者数・手数料などを公開しています。紹介で就職した医師の6か月以内の離職率は、事業所ごとの平均値で4.8%（令和5年度実績）です。" },
            { t: "医師以外の仕事も含めて比べる", d: "医師以外の仕事に移る場合は、年収が大きく下がる可能性があります。職種ごとの年収は年収の高い職業のページで確認できます。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mb-10">
          転職するかどうか迷っている場合は<Link href="/knowledge/shigoto-yamedoki/" className={link}>仕事の辞めどき</Link>、職種ごとの年収は<Link href="/knowledge/nenshu-800man-shokugyo/" className={link}>年収800万円の職業</Link>、
          長時間労働の基準は<Link href="/knowledge/zangyo-70jikan/" className={link}>残業70時間は違法か</Link>も参考にしてください。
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
          <li><Link href="/knowledge/shigoto-yamedoki/" className={link}>仕事の辞めどき</Link></li>
          <li><Link href="/knowledge/zangyo-70jikan/" className={link}>残業70時間は違法か</Link></li>
          <li><Link href="/knowledge/kouninkaikeishi-tenshoku/" className={link}>公認会計士の転職</Link></li>
          <li><Link href="/review/minkyoku/" className={link}>民間医局の就職者数と6か月以内の離職率（厚労省の公表データ）</Link></li>
          <li><Link href="/knowledge/stress-nai-shigoto/" className={link}>ストレスの少ない仕事</Link></li>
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
