import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/tenshoku-nenshu-agaru/" },
  title: "転職で年収は上がるのか｜賃金が増えた人は40.8%・減った人は31.0%【厚生労働省 雇用動向調査 令和7年】年齢別・推移",
  description:
    "厚生労働省「雇用動向調査（令和7年）」では、転職した人のうち前職より賃金が増加した人は40.8%、減少した人は31.0%でした。20代は増加が5割前後、50歳以上は減少が上回ります。年齢別・男女別の割合、令和2年からの推移、転職者実態調査の企業規模別・雇用形態別の結果をまとめています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "転職で年収は上がるのか｜賃金が増えた人は40.8%【雇用動向調査 令和7年】",
    description: "厚生労働省の2つの統計から、転職で賃金が上がった人・下がった人の割合を年齢別・推移・企業規模別に整理しています。",
  },
};

const CHECKED = "2026年12月12日";
const DOUKOU_URL = "https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/dl/gaikyou.pdf";
const DOUKOU_SEX_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040489954&fileKind=4";
const TENSHOKU_URL = "https://www.mhlw.go.jp/toukei/list/dl/6-18c-r07-gaikyo.pdf";
const TENSHOKU_T16_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040505226&fileKind=4";

// 雇用動向調査 令和7年 表6 転職入職者の賃金変動状況別割合（%）。u=増加 u10=1割以上の増加 s=変わらない d=減少 d10=1割以上の減少
const ageRows = [
  { k: "19歳以下", u: 63.6, u10: 39.1, s: 18.2, d: 15.4, d10: 6.7 },
  { k: "20〜24歳", u: 55.2, u10: 44.2, s: 19.9, d: 17.5, d10: 10.2 },
  { k: "25〜29歳", u: 49.8, u10: 34.2, s: 25.0, d: 23.9, d10: 16.5 },
  { k: "30〜34歳", u: 48.6, u10: 32.8, s: 20.8, d: 29.0, d10: 19.0 },
  { k: "35〜39歳", u: 43.5, u10: 32.8, s: 28.1, d: 23.9, d10: 16.1 },
  { k: "40〜44歳", u: 44.9, u10: 29.9, s: 24.6, d: 27.4, d10: 17.6 },
  { k: "45〜49歳", u: 41.1, u10: 30.0, s: 28.0, d: 30.1, d10: 16.1 },
  { k: "50〜54歳", u: 29.4, u10: 18.4, s: 26.7, d: 42.0, d10: 28.3 },
  { k: "55〜59歳", u: 25.5, u10: 16.8, s: 33.0, d: 38.9, d10: 30.6 },
  { k: "60〜64歳", u: 21.1, u10: 11.0, s: 24.2, d: 54.3, d10: 47.6 },
  { k: "65歳以上", u: 22.2, u10: 12.5, s: 33.4, d: 42.3, d10: 34.2 },
];
// 各年の雇用動向調査 表6（令和2・3年は表7）の「計」
const trend = [
  { y: "令和2年（2020）", u: 34.9, s: 28.4, d: 35.9 },
  { y: "令和3年（2021）", u: 34.6, s: 29.0, d: 35.2 },
  { y: "令和4年（2022）", u: 34.9, s: 29.1, d: 33.9 },
  { y: "令和5年（2023）", u: 37.2, s: 28.8, d: 32.4 },
  { y: "令和6年（2024）", u: 40.5, s: 28.4, d: 29.4 },
  { y: "令和7年（2025）", u: 40.8, s: 25.5, d: 31.0 },
];
// 転職者実態調査 令和7年 個人票 第16表 転職による賃金総額（1か月当たり）の変化（%）
const t16 = [
  { k: "総数", u: 42.2, u30: 9.4, s: 20.9, d: 36.0, di: 6.2 },
  { k: "自己都合で離職", u: 44.6, u30: 10.2, s: 21.0, d: 33.9, di: 10.7 },
  { k: "現職が正社員", u: 45.5, u30: 10.0, s: 21.4, d: 32.6, di: 12.9 },
  { k: "現職が正社員以外", u: 32.0, u30: 8.7, s: 19.5, d: 46.8, di: -14.8 },
  { k: "現在の企業規模 1,000人以上", u: 42.8, u30: 10.8, s: 21.5, d: 34.4, di: 8.4 },
  { k: "現在の企業規模 100〜299人", u: 39.4, u30: 8.3, s: 17.9, d: 42.4, di: -3.0 },
  { k: "現在の企業規模 5〜29人", u: 40.5, u30: 4.9, s: 21.6, d: 36.3, di: 4.2 },
];

const faqData = [
  {
    q: "転職すると年収は上がりますか？",
    a: "厚生労働省「雇用動向調査（令和7年）」では、転職入職者のうち前職より賃金が「増加」した人は40.8%、「変わらない」は25.5%、「減少」は31.0%でした。増加した人が減少した人を9.8ポイント上回っていますが、3割の人は賃金が下がっています。転職すれば必ず上がるというものではありません。",
  },
  {
    q: "何歳までの転職なら年収が上がりやすいですか？",
    a: "同調査で「増加」が「減少」を上回っているのは45〜49歳まで（増加41.1%・減少30.1%）で、50〜54歳では減少（42.0%）が増加（29.4%）を上回ります。20〜24歳は増加55.2%、25〜29歳は49.8%、30〜34歳は48.6%です。年齢が高いほど上がりにくい傾向がありますが、個人の経験や職種によって結果は異なります。",
  },
  {
    q: "転職で年収が上がった人の割合は増えていますか？",
    a: "雇用動向調査の「増加」の割合は、令和2年の34.9%から令和7年の40.8%まで上昇しています。「減少」は35.9%から31.0%に下がり、令和4年以降は増加が減少を上回っています。",
  },
  {
    q: "正社員として転職した場合はどうですか？",
    a: "厚生労働省「転職者実態調査（令和7年）」では、現在の勤め先で正社員の人は賃金総額（1か月当たり）が増加した割合が45.5%、減少が32.6%でした。正社員以外の人は増加32.0%、減少46.8%で、減少が上回っています。",
  },
  {
    q: "給料への不満で転職する人はどのくらいいますか？",
    a: "転職者実態調査（令和7年）で自己都合で前職を辞めた理由（3つまでの複数回答）は、「賃金が低かったから」が25.5%で最も多く、「会社の将来に不安を感じたから」25.2%、「満足のいく仕事内容でなかったから」24.7%が続きます。男性では「賃金が低かったから」が29.6%です。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
};

const sources = [
  { label: "厚生労働省「令和7年 雇用動向調査結果の概況」表6・表7（2026年8月31日公表）", url: DOUKOU_URL },
  { label: "厚生労働省「雇用動向調査 令和7年」第13-2表 転職入職者の賃金変動状況（性別・e-Stat）", url: DOUKOU_SEX_URL },
  { label: "厚生労働省「令和6年 雇用動向調査結果の概況」", url: "https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/25-2/dl/gaikyou.pdf" },
  { label: "厚生労働省「令和5年 雇用動向調査結果の概況」", url: "https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/24-2/dl/gaikyou.pdf" },
  { label: "厚生労働省「令和4年 雇用動向調査結果の概況」", url: "https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/23-2/dl/gaikyou.pdf" },
  { label: "厚生労働省「令和3年 雇用動向調査結果の概況」", url: "https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/22-2/dl/gaikyou.pdf" },
  { label: "厚生労働省「令和2年 雇用動向調査結果の概況」", url: "https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/21-2/dl/gaikyou.pdf" },
  { label: "厚生労働省「令和7年 転職者実態調査の概況」表10・表11（2026年9月25日公表）", url: TENSHOKU_URL },
  { label: "厚生労働省「転職者実態調査 令和7年」個人票 第16表 転職による賃金総額の変化（e-Stat）", url: TENSHOKU_T16_URL },
];

const thc = "p-3 text-right whitespace-nowrap";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "転職で年収は上がるのか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            転職で年収は上がるのか｜賃金が増えた人は40.8%・減った人は31.0%【雇用動向調査 令和7年】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "40.8%", l: "前職より賃金が増加した転職入職者" },
              { v: "28.2%", l: "うち1割以上の増加" },
              { v: "31.0%", l: "前職より賃金が減少した転職入職者" },
              { v: "45〜49歳", l: "増加が減少を上回る上限の年齢階級" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            厚生労働省「雇用動向調査（令和7年）」によると、2025年に転職した人のうち、前職より賃金が<strong>「増加」した人は40.8%、「変わらない」人は25.5%、「減少」した人は31.0%</strong>でした。
            増加した人のほうが9.8ポイント多い一方で、およそ3人に1人は賃金が下がっています。年齢別では20代で増加が5割前後を占めますが、50歳以上では減少が増加を上回ります。
          </p>
          <p className="text-xs text-text-muted mt-3">
            雇用動向調査の対象は、転職入職者のうち前職が雇用者で調査時点も在籍している人です。賃金の比較は本人の回答によるもので、年収ではなく前職と現職の賃金の比較です。{CHECKED}に公表資料で確認しています。
          </p>
        </div>

        <h2>年齢別：20代は増加が5割前後、50歳以上は減少が上回る</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年齢</th>
                <th className="p-3 text-right">増加</th>
                <th className="p-3 text-right">うち1割以上</th>
                <th className="p-3 text-right">変わらない</th>
                <th className="p-3 text-right">減少</th>
                <th className="p-3 text-right">うち1割以上</th>
                <th className="p-3 text-right rounded-tr-lg">増加−減少</th>
              </tr>
            </thead>
            <tbody>
              {ageRows.map((x) => (
                <tr key={x.k} className={`border-b border-gray-100 ${x.u < x.d ? "bg-teal/5" : ""}`}>
                  <td className="p-3">{x.k}</td>
                  <td className={thc}>{x.u.toFixed(1)}%</td>
                  <td className={thc}>{x.u10.toFixed(1)}%</td>
                  <td className={thc}>{x.s.toFixed(1)}%</td>
                  <td className={thc}>{x.d.toFixed(1)}%</td>
                  <td className={thc}>{x.d10.toFixed(1)}%</td>
                  <td className={thc}>{(x.u - x.d).toFixed(1)}pt</td>
                </tr>
              ))}
              <tr className="border-b border-gray-100 font-bold text-navy">
                <td className="p-3">計</td>
                <td className={thc}>40.8%</td>
                <td className={thc}>28.2%</td>
                <td className={thc}>25.5%</td>
                <td className={thc}>31.0%</td>
                <td className={thc}>21.9%</td>
                <td className={thc}>9.8pt</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※出典：<a href={DOUKOU_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">厚生労働省「令和7年 雇用動向調査結果の概況」表6</a>。計は賃金変動の不詳を含むため、増加・変わらない・減少の合計は100%になりません。色付きの行は減少が増加を上回る年齢階級です。
        </p>
        <p className="mb-10">
          前職より1割以上賃金が増えた人の割合は、20〜24歳で44.2%、25〜29歳で34.2%、30〜44歳では3割前後です。45〜49歳までは増加が減少を上回りますが、差は11.0ポイントまで縮みます。
          50〜54歳では減少が42.0%となり、60〜64歳では54.3%が減少（うち47.6%は1割以上の減少）です。50代以降は役職定年や定年後の再雇用・再就職などが含まれるため、同じ「転職」でも20〜40代とは事情が異なる点に注意が必要です。
        </p>

        <h3>男女別の結果</h3>
        <p className="mb-10">
          雇用動向調査（令和7年）の男女別の表では、男性は増加40.4%・減少31.7%、女性は増加41.3%・減少30.4%で、男女の差は小さくなっています。
          ただし年齢別に見ると、男性は25〜29歳で増加57.4%・30〜34歳で54.5%と高いのに対し、女性は25〜29歳43.3%・30〜34歳42.7%で、30〜34歳の女性は減少が38.5%です（<a href={DOUKOU_SEX_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第13-2表</a>）。
        </p>

        <h2>推移：「増加」の割合は令和2年の34.9%から上昇</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年</th>
                <th className="p-3 text-right">増加</th>
                <th className="p-3 text-right">変わらない</th>
                <th className="p-3 text-right">減少</th>
                <th className="p-3 text-right rounded-tr-lg">増加−減少</th>
              </tr>
            </thead>
            <tbody>
              {trend.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className={thc}>{x.u.toFixed(1)}%</td>
                  <td className={thc}>{x.s.toFixed(1)}%</td>
                  <td className={thc}>{x.d.toFixed(1)}%</td>
                  <td className={thc}>{(x.u - x.d).toFixed(1)}pt</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※各年の「雇用動向調査結果の概況」の転職入職者の賃金変動状況別割合（計）。出典は本ページ末尾に記載しています。</p>
        <p className="mb-10">
          令和2年・3年は「減少」が「増加」をわずかに上回っていましたが、令和4年に逆転し、令和6年は増加が減少を11.1ポイント上回りました。令和7年は増加40.8%で前年とほぼ同じ水準です。
          転職で賃金が上がる人の割合は、ここ数年で高まっていると言えます。
        </p>

        <h2>転職者実態調査：正社員として転職した人は45.5%が増加</h2>
        <p>
          厚生労働省「転職者実態調査（令和7年）」は、5人以上の事業所に2025年10月1日時点で在籍している転職者を対象に、前職と比べた1か月当たりの賃金総額の変化を調べています。雇用動向調査とは対象と聞き方が異なるため、数値は直接比べられません。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">区分</th>
                <th className="p-3 text-right">増加</th>
                <th className="p-3 text-right">うち3割以上</th>
                <th className="p-3 text-right">変わらない</th>
                <th className="p-3 text-right">減少</th>
                <th className="p-3 text-right rounded-tr-lg">増加−減少</th>
              </tr>
            </thead>
            <tbody>
              {t16.map((x) => (
                <tr key={x.k} className={`border-b border-gray-100 ${x.k === "総数" ? "font-bold text-navy" : ""}`}>
                  <td className="p-3">{x.k}</td>
                  <td className={thc}>{x.u.toFixed(1)}%</td>
                  <td className={thc}>{x.u30.toFixed(1)}%</td>
                  <td className={thc}>{x.s.toFixed(1)}%</td>
                  <td className={thc}>{x.d.toFixed(1)}%</td>
                  <td className={thc}>{x.di.toFixed(1)}pt</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※出典：<a href={TENSHOKU_T16_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">厚生労働省「転職者実態調査 令和7年」個人票 第16表</a>（e-Stat）。企業規模は現在の勤め先の規模で、主な区分のみ掲載しています。賃金変化の不明を含むため合計は100%になりません。
        </p>
        <p className="mb-10">
          現在の勤め先で正社員の人は増加45.5%・減少32.6%で増加が上回る一方、正社員以外の人は減少が46.8%で増加（32.0%）を上回っています。
          現在の企業規模別では、1,000人以上で増加42.8%、100〜299人で39.4%、5〜29人で40.5%で、規模による差は数ポイントにとどまります。5〜29人の企業では3割以上増加した人が4.9%と、1,000人以上（10.8%）の半分以下です。
        </p>

        <h2>転職した理由：「賃金が低かったから」が25.5%で最多</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">自己都合で辞めた理由（3つまで）</th>
                <th className="p-3 text-right">総数</th>
                <th className="p-3 text-right">男</th>
                <th className="p-3 text-right rounded-tr-lg">女</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["賃金が低かったから", 25.5, 29.6, 21.1],
                ["会社の将来に不安を感じたから", 25.2, 28.3, 21.9],
                ["満足のいく仕事内容でなかったから", 24.7, 25.8, 23.5],
                ["労働条件（賃金以外）がよくなかったから", 23.4, 23.6, 23.1],
                ["人間関係がうまくいかなかったから", 22.2, 22.5, 21.9],
                ["能力・実績が正当に評価されないから", 18.9, 21.2, 16.5],
              ].map(([k, a, m, f]) => (
                <tr key={k as string} className="border-b border-gray-100">
                  <td className="p-3">{k}</td>
                  <td className={thc}>{(a as number).toFixed(1)}%</td>
                  <td className={thc}>{(m as number).toFixed(1)}%</td>
                  <td className={thc}>{(f as number).toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※出典：<a href={TENSHOKU_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">厚生労働省「令和7年 転職者実態調査の概況」表11</a>（主な理由のみ掲載）。</p>
        <p className="mb-10">
          自己都合で前職を辞めた理由は「賃金が低かったから」が25.5%（令和2年調査 23.8%）で最も多く、男性では29.6%です。上の表のとおり、自己都合で離職した人の賃金は増加44.6%・減少33.9%で、総数よりやや増加の割合が高くなっています。
          年収を上げたい場合は、応募前に求人票の給与の内訳（固定残業代・賞与の算定方法）と、現職の年収との比べ方をそろえておくことが大切です。転職エージェントの使い方は<Link href="/knowledge/how-to-choose/" className="text-teal font-bold hover:underline">転職エージェントの選び方</Link>、年収アップの実績を公表している転職エージェントは<Link href="/compare/salary-up/" className="text-teal font-bold hover:underline">年収アップ実績の比較</Link>にまとめています。
        </p>

        <h2>統計を見るときの注意点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li>どちらの調査も「賃金」の比較で、賞与を含む年収の比較ではありません。雇用動向調査は増減の割合のみで、金額は公表されていません。</li>
          <li>定年後の再就職や、正社員から正社員以外への移動も含む全体の数値です。正社員同士の転職だけを見た値ではありません。</li>
          <li>雇用動向調査（増加40.8%）と転職者実態調査（増加42.2%）は対象や調査時点が異なるため、それぞれ別の統計として見てください。</li>
          <li>企業規模による年収・休日・退職金制度の違いは<Link href="/knowledge/venture-shushoku/" className="text-teal underline">ベンチャー企業に就職する前に確かめたいこと</Link>で比較しています。</li>
          <li>年齢別の水準は<Link href="/knowledge/salary-30sai/" className="text-teal underline">30歳の平均年収</Link>・<Link href="/knowledge/salary-40sai/" className="text-teal underline">40歳の平均年収</Link>、地域別の水準は<Link href="/knowledge/saitama-heikin-nenshu/" className="text-teal underline">埼玉県の平均年収</Link>などのページで確認できます。</li>
        </ul>

        <h2>転職で年収は上がるのか よくある質問</h2>
        <div className="mb-10">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <h2>まとめ</h2>
        <p className="mb-10">
          厚生労働省の雇用動向調査（令和7年）では、転職で賃金が増加した人は40.8%、減少した人は31.0%で、増加の割合は令和2年の34.9%から上昇しています。20〜40代では増加が減少を上回る一方、50歳以上では減少が上回り、正社員以外への転職でも減少が多くなっています。
          転職で年収が上がるかどうかは年齢や雇用形態によって異なるため、統計の傾向を目安にしつつ、応募先の給与条件を個別に確認してください。
        </p>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも{CHECKED}に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="nofollow noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
