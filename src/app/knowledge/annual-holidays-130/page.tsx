import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/annual-holidays-130/" },
  title: "年間休日130日はどれくらい多い？2027年は土日祝＋10日・該当する企業は2.0%【厚労省調査】",
  description:
    "年間休日130日の水準を厚生労働省「令和7年 就労条件総合調査」と内閣府の祝日データで確認しました。130日以上の企業は2.0%で、1,000人以上の企業（1.5%）より30〜299人の企業（2.1%）のほうが割合が高い結果です。2027年の土日祝120日との差、年間労働時間も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "年間休日130日はどれくらい多い？2027年は土日祝＋10日・企業の2.0%",
    description: "厚生労働省の調査と内閣府の祝日データから、年間休日130日の割合・内訳・年間労働時間を確認しています。",
  },
};

const CHECKED = "2026年12月5日";
const DAYS = 130;
const WORK = 365 - DAYS;

// 厚生労働省「令和7年 就労条件総合調査 結果の概況」第4表（令和6年1年間・企業割合%）
const dist = [
  { s: "全企業", d120: 37.3, d130: 2.0, avg: 112.4, w: 116.6 },
  { s: "1,000人以上", d120: 56.3, d130: 1.5, avg: 117.7, w: 118.9 },
  { s: "300〜999人", d120: 49.7, d130: 1.4, avg: 116.2, w: 118.1 },
  { s: "100〜299人", d120: 43.8, d130: 2.1, avg: 114.5, w: 115.8 },
  { s: "30〜99人", d120: 33.3, d130: 2.1, avg: 111.2, w: 112.4 },
];

// 1日の所定労働時間：同調査 第1表の1企業平均 7時間49分 ほか
const hours = [
  { k: "7時間30分", h: 7.5 },
  { k: "7時間49分（1企業平均）", h: 7 + 49 / 60 },
  { k: "8時間", h: 8 },
];
const fmtH = (v: number) => `${v.toLocaleString("ja-JP", { maximumFractionDigits: 1 })}時間`;

const faq = [
  {
    q: "年間休日130日の会社はどのくらいありますか？",
    a: "厚生労働省「令和7年 就労条件総合調査」第4表では、令和6年の年間休日総数が130日以上の企業は2.0%です（前年調査は1.5%）。120〜129日の企業は37.3%で、130日以上はその約19分の1にとどまります。",
  },
  {
    q: "年間休日130日は土日祝休みより多いですか？",
    a: "内閣府の「国民の祝日」データから当サイトで数えると、2027年の土曜・日曜は104日、平日にあたる祝日・休日は16日で、合計120日です。年間休日130日は、土日祝に加えて平日に10日の休日がある日数です。2026年の土日祝は121日のため、9日分にあたります。",
  },
  {
    q: "大企業ほど年間休日130日以上の割合は高いですか？",
    a: "同調査では、130日以上の企業の割合は1,000人以上が1.5%、300〜999人が1.4%、100〜299人と30〜99人がそれぞれ2.1%で、大企業のほうが高いとはいえません。一方、120日以上（120〜129日と130日以上の合計）では1,000人以上が57.8%、30〜99人が35.4%で、大企業ほど高くなっています。",
  },
  {
    q: "年間休日130日に有給休暇は含まれますか？",
    a: "含まれません。同調査の定義では、年間休日総数は週休日と、祝日・年末年始・夏季休暇などの会社の休日の合計で、年次有給休暇は含みません。同調査の令和6年の労働者1人平均の有給休暇の取得日数は12.1日で、これを加えると休んだ日数は約142日になります（当サイト計算）。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const sources = [
  { label: "厚生労働省「令和7年 就労条件総合調査 結果の概況」第1表・第2表・第4表・第5表", url: "https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/25/dl/gaikyou.pdf" },
  { label: "内閣府「国民の祝日について」（昭和30年〜令和9年 国民の祝日 CSV）", url: "https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "年間休日130日の水準" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            年間休日130日はどれくらい多い？2027年は土日祝＋10日・該当する企業は2.0%【厚労省調査】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "2.0%", l: "年間休日130日以上の企業（令和6年）" },
              { v: "112.4日", l: "1企業平均の年間休日" },
              { v: "120日", l: "2027年の土日祝の日数" },
              { v: `${WORK}日`, l: "年間休日130日の労働日数（365日の年）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            年間休日130日は、2027年の土日祝（120日）をすべて休み、さらに平日に10日休める日数で、かなり多い水準です。厚生労働省「令和7年 就労条件総合調査」によると、令和6年の年間休日総数が<strong>130日以上の企業は2.0%</strong>で、
            1企業平均の112.4日より17.6日、労働者1人平均の116.6日より13.4日多い日数です。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            内閣府の祝日データから数えると、2027年の土日と祝日・休日の合計は120日（2026年は121日）です。差の10日は、年末年始や夏季休暇などの会社の休日にあたります。1か月あたりでは約10.8日の休みです（130日÷12か月）。
          </p>
          <p className="text-xs text-text-muted mt-3">出典：厚生労働省・内閣府の公表資料（{CHECKED}に当サイトで確認）。土日祝の日数・労働時間は当サイトで計算しています。</p>
        </div>

        <h2>企業規模別の年間休日130日以上の割合</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">企業規模</th>
                <th className="p-3 text-right">120〜129日</th>
                <th className="p-3 text-right">130日以上</th>
                <th className="p-3 text-right">1企業平均</th>
                <th className="p-3 text-right">労働者1人平均</th>
                <th className="p-3 text-right rounded-tr-lg">130日との差（1企業平均）</th>
              </tr>
            </thead>
            <tbody>
              {dist.map((x) => (
                <tr key={x.s} className={`border-b border-gray-100 ${x.s === "全企業" ? "bg-teal/5 font-bold text-navy" : ""}`}>
                  <td className="p-3 whitespace-nowrap">{x.s}</td>
                  <td className="p-3 text-right">{x.d120}%</td>
                  <td className="p-3 text-right font-bold">{x.d130}%</td>
                  <td className="p-3 text-right">{x.avg}日</td>
                  <td className="p-3 text-right">{x.w}日</td>
                  <td className="p-3 text-right">+{(DAYS - x.avg).toFixed(1)}日</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※厚生労働省「令和7年 就労条件総合調査 結果の概況」第4表。常用労働者30人以上の民営企業が対象で、令和6年1年間に最も多くの労働者に適用される年間休日総数です。差は当サイト計算。「全企業」には年間休日総数が不明の企業を含みます。
        </p>
        <p className="mb-10">
          年間休日130日以上の企業の割合は、100〜299人と30〜99人の企業（各2.1%）が、1,000人以上（1.5%）や300〜999人（1.4%）より高くなっています。
          1企業平均では大企業ほど休日が多い一方、130日以上という特に多い層は、企業規模による差がほとんどありません。求人を探す際は、企業規模だけで判断せず、求人票の年間休日の日数を個別に確認することをおすすめします。
          なお、130日以上の企業の割合は前年調査の1.5%から2.0%に上がっています。
        </p>

        <h2>2026年・2027年の土日祝と年間休日130日の差</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年</th>
                <th className="p-3 text-right">土曜・日曜</th>
                <th className="p-3 text-right">平日の祝日・休日</th>
                <th className="p-3 text-right">土日祝の合計</th>
                <th className="p-3 text-right rounded-tr-lg">130日との差</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">2026年</td><td className="p-3 text-right">104日</td><td className="p-3 text-right">17日</td><td className="p-3 text-right">121日</td><td className="p-3 text-right font-bold">9日</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">2027年</td><td className="p-3 text-right">104日</td><td className="p-3 text-right">16日</td><td className="p-3 text-right">120日</td><td className="p-3 text-right font-bold">10日</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※内閣府「国民の祝日」CSV（{CHECKED}取得）から当サイトで集計しました。
        </p>
        <p className="mb-10">
          2026年の暦で、年末年始の12月29日〜31日と1月2日のうち平日にあたる4日を休日とすると、土日祝と合わせて125日になります（当サイト計算）。
          年間休日130日にするには、さらに夏季休暇などで5日程度の休日が必要です。年間休日130日の会社では、土日祝に加えて年末年始・夏季休暇をまとめて取れる体制になっている場合が多いと考えられますが、
          内訳は会社ごとに異なるため、求人票や面接で休日の内訳を確認することをおすすめします。
        </p>

        <h2>年間休日130日の年間労働時間</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">1日の所定労働時間</th>
                <th className="p-3 text-right">年間休日130日（{WORK}日勤務）</th>
                <th className="p-3 text-right">年間休日120日（245日勤務）</th>
                <th className="p-3 text-right rounded-tr-lg">差</th>
              </tr>
            </thead>
            <tbody>
              {hours.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{fmtH(x.h * WORK)}</td>
                  <td className="p-3 text-right whitespace-nowrap">{fmtH(x.h * 245)}</td>
                  <td className="p-3 text-right whitespace-nowrap">{fmtH(x.h * 10)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※365日の年で当サイト計算。残業時間・有給休暇の取得は含みません。1日の所定労働時間の1企業平均は同調査 第1表（7時間49分）です。</p>
        <p className="mb-10">
          1日の所定労働時間が同調査の1企業平均（7時間49分）の場合、年間休日130日の所定労働時間は年約{fmtH((7 + 49 / 60) * WORK)}で、年間休日120日より約{fmtH((7 + 49 / 60) * 10)}短くなります。
          月給が同じであれば、休日が多いほど1時間あたりの賃金は高くなります。年間休日120日との比較は<Link href="/knowledge/annual-holidays-120/" className="text-teal font-bold hover:underline">年間休日120日の水準</Link>のページで確認できます。
        </p>

        <h2>求人票で年間休日130日を確認するときのポイント</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "1日の所定労働時間とあわせて確認する", d: "年間休日が多くても、1日の所定労働時間が長いと年間の労働時間は大きく変わりません。同調査の1日の所定労働時間の1企業平均は7時間49分、週所定労働時間は39時間24分です（第1表）。" },
            { t: "週休3日制の会社はまだ少ない", d: "同調査で何らかの週休3日制を採用している企業は0.9%です（第2表）。年間休日130日は、多くの場合、週休2日制に長期休暇を組み合わせた日数と考えられます。" },
            { t: "有給休暇は年間休日に含まれない", d: "年間休日は会社が定める休日の合計で、年次有給休暇は別です。同調査の令和6年の有給休暇の平均付与日数は18.1日、平均取得日数は12.1日（取得率66.9%）です（第5表）。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mb-10">
          年間休日130日以上の求人は少ないため、休日の多さを優先する場合は、転職エージェントに条件を伝えて求人を探してもらう方法もあります。条件の伝え方は
          <Link href="/knowledge/agent-briefing/" className="text-teal font-bold hover:underline">エージェントへの伝え方</Link>にまとめています。
        </p>

        <h2>よくある質問</h2>
        <div className="space-y-4 mb-10">
          {faq.map((f) => (
            <div key={f.q} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">Q. {f.q}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/knowledge/annual-holidays-120/" className="text-teal font-bold hover:underline">年間休日120日の水準</Link></li>
          <li><Link href="/knowledge/annual-holidays-115/" className="text-teal font-bold hover:underline">年間休日115日の水準</Link></li>
          <li><Link href="/knowledge/annual-holidays-105/" className="text-teal font-bold hover:underline">年間休日105日の水準</Link></li>
          <li><Link href="/knowledge/gesshu-25man-tedori/" className="text-teal font-bold hover:underline">月給25万円の手取り</Link></li>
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
