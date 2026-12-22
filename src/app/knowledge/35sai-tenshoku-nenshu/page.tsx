import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { calcTakeHome, man } from "@/data/take-home";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/35sai-tenshoku-nenshu/" },
  title: "35歳の転職で年収は上がる？35〜39歳で賃金が増えた人は43.5%・1割以上の増加は32.8%【雇用動向調査 令和7年】",
  description:
    "35歳の転職で年収が上がるかを厚生労働省の統計で確認しました。35〜39歳で賃金が増えた人は43.5%、減った人は23.9%です。男女別、無期雇用どうし・パートから一般など雇用形態別の結果と、年収513万円から1割・3割上がった場合の手取りも掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "35歳の転職で年収は上がる？35〜39歳で賃金が増えた人は43.5%",
    description: "雇用動向調査の35〜39歳の数値を、男女別・雇用形態別に整理しています。",
  },
};

const CHECKED = "2026年12月23日";
const link = "text-teal font-bold hover:underline";
const AGE = [
  {
    "k": "35〜39歳 計",
    "n": 36.2,
    "u": 43.5,
    "u10": 32.8,
    "s": 28.1,
    "d": 23.9,
    "d10": 16.1
  },
  {
    "k": "男性",
    "n": 18.5,
    "u": 45.2,
    "u10": 35.4,
    "s": 26.7,
    "d": 24.8,
    "d10": 17.0
  },
  {
    "k": "女性",
    "n": 17.8,
    "u": 41.7,
    "u10": 30.1,
    "s": 29.6,
    "d": 22.9,
    "d10": 15.1
  }
];
const FORM = [
  {
    "k": "一般労働者 → 一般労働者",
    "n": 24.6,
    "u": 46.2,
    "u10": 34.5,
    "s": 25.8,
    "d": 25.5,
    "d10": 17.3
  },
  {
    "k": "パートタイム → 一般労働者",
    "n": 2.2,
    "u": 65.1,
    "u10": 61.4,
    "s": 32.6,
    "d": 0.9,
    "d10": 0.6
  },
  {
    "k": "一般労働者 → パートタイム",
    "n": 2.4,
    "u": 12.5,
    "u10": 6.2,
    "s": 37.8,
    "d": 47.6,
    "d10": 46.1
  },
  {
    "k": "パートタイム → パートタイム",
    "n": 7.0,
    "u": 37.7,
    "u10": 26.6,
    "s": 31.4,
    "d": 17.4,
    "d10": 6.4
  },
  {
    "k": "期間の定めなし → 定めなし",
    "n": 21.8,
    "u": 43.6,
    "u10": 34.3,
    "s": 31.3,
    "d": 22.4,
    "d10": 15.4
  },
  {
    "k": "期間の定めあり → 定めあり",
    "n": 6.7,
    "u": 36.7,
    "u10": 20.8,
    "s": 30.7,
    "d": 18.3,
    "d10": 10.2
  }
];
// 転職者実態調査 令和7年 個人票 第16表（1か月当たりの賃金総額の変化・%）
const T16 = [
  { k: "30〜34歳", u: 43.9, u30: 9.1, s: 23.6, d: 31.6, di: 12.3 },
  { k: "35〜39歳", u: 49.5, u30: 11.8, s: 15.0, d: 33.8, di: 15.7 },
  { k: "35〜39歳 男性", u: 47.7, u30: 11.1, s: 14.9, d: 35.9, di: 11.8 },
  { k: "35〜39歳 女性", u: 52.0, u30: 12.7, s: 15.2, d: 30.9, di: 21.1 },
  { k: "40〜44歳", u: 40.7, u30: 7.8, s: 20.8, d: 37.9, di: 2.8 },
];
// 35〜39歳の平均年収 約513万円（賃金構造基本統計調査 令和7年・当サイト計算）を起点にした増減
const BASE = 5130000;
const base = calcTakeHome(BASE);
const STEP = [
  { k: "1割下がる", r: 0.9 },
  { k: "変わらない", r: 1 },
  { k: "1割上がる", r: 1.1 },
  { k: "2割上がる", r: 1.2 },
  { k: "3割上がる", r: 1.3 },
].map((x) => ({ ...x, t: calcTakeHome(Math.round(BASE * x.r)) }));
const up10 = STEP[2].t;
const faq = [
  { q: "35歳の転職で年収は上がりますか？", a: "厚生労働省「雇用動向調査（令和7年）」では、35〜39歳の転職入職者のうち前職より賃金が増加した人は43.5%、変わらない人は28.1%、減少した人は23.9%でした。増加が減少を19.6ポイント上回っていますが、半数以上の人は増えていません。" },
  { q: "35歳の転職で年収はどのくらい上がりますか？", a: "同調査は増減の割合を区分で集計したもので、金額は公表されていません。35〜39歳では、1割未満の増加が10.7%、1割以上3割未満の増加が23.9%、3割以上の増加が8.8%でした。" },
  { q: "35歳で正社員から正社員に転職した場合はどうですか？", a: "雇用動向調査に「正社員」の区分はありませんが、近い区分として、雇用期間の定めのない人が定めのない仕事に転職した場合は、増加43.6%・減少22.4%です。フルタイムにあたる一般労働者どうしの転職では、増加46.2%・減少25.5%でした。" },
  { q: "35歳と30代前半では、どちらが年収が上がりやすいですか？", a: "雇用動向調査（令和7年）で賃金が増加した人は、30〜34歳が48.6%、35〜39歳が43.5%です。一方、減少した人も30〜34歳が29.0%、35〜39歳が23.9%で、35〜39歳のほうが少なくなっています。1割以上増加した人の割合は、どちらも32.8%です。" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  {
    "label": "厚生労働省「雇用動向調査 令和7年」第13-2表 性、年齢階級、就業形態・雇用形態・賃金変動区分別 入職者数及び構成比（e-Stat）",
    "url": "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040489954&fileKind=4"
  },
  {
    "label": "厚生労働省「令和7年 雇用動向調査結果の概況」表6",
    "url": "https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/dl/gaikyou.pdf"
  },
  {
    "label": "厚生労働省「転職者実態調査 令和7年」個人票 第16表（e-Stat）",
    "url": "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040505226&fileKind=4"
  }
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "35歳の転職と年収" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">35歳の転職で年収は上がる？35〜39歳で賃金が増えた人は43.5%・1割以上の増加は32.8%【雇用動向調査 令和7年】</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
{ v: "43.5%", l: "前職より賃金が増加した人（35〜39歳）" },
{ v: "32.8%", l: "うち1割以上の増加" },
{ v: "23.9%", l: "前職より賃金が減少した人" },
{ v: "8.8%", l: "3割以上増加した人" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">厚生労働省「雇用動向調査（令和7年）」では、35〜39歳で転職した人のうち、前職より<strong>賃金が増加した人は43.5%、変わらない人は28.1%、減少した人は23.9%</strong>でした。1割以上増えた人は32.8%で、およそ3人に1人です。</p>
          <p className="text-xs text-text-muted mt-3">統計は年収ではなく賃金の比較で、35歳だけではなく35〜39歳の集計です。{CHECKED}に公表資料で確認しています。</p>
        </div>
<h2>35〜39歳で転職した人の賃金の変化</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[8rem] rounded-tl-lg">区分</th>
<th className="p-3 text-right">人数</th>
<th className="p-3 text-right">増加</th>
<th className="p-3 text-right">うち1割以上</th>
<th className="p-3 text-right">変わらない</th>
<th className="p-3 text-right">減少</th>
<th className="p-3 text-right rounded-tr-lg">うち1割以上</th>
</tr>
</thead>
<tbody>
{AGE.map((x) => (
<tr key={x.k} className="border-b border-gray-100">
<td className="p-3">{x.k}</td>
<td className="p-3 text-right whitespace-nowrap">{x.n.toFixed(1)+"万人"}</td>
<td className="p-3 text-right whitespace-nowrap">{x.u.toFixed(1)+"%"}</td>
<td className="p-3 text-right whitespace-nowrap">{x.u10.toFixed(1)+"%"}</td>
<td className="p-3 text-right whitespace-nowrap">{x.s.toFixed(1)+"%"}</td>
<td className="p-3 text-right whitespace-nowrap">{x.d.toFixed(1)+"%"}</td>
<td className="p-3 text-right whitespace-nowrap">{x.d10.toFixed(1)+"%"}</td>
</tr>
))}
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※雇用動向調査（令和7年）第13-2表。賃金変動の不詳を含むため、増加・変わらない・減少の合計は100%になりません。</p>
<p className="mb-10">
35〜39歳では、増加した人が減少した人を19.6ポイント上回っています。増加した43.5%の内訳は、1割未満の増加が10.7%、1割以上3割未満が23.9%、3割以上が8.8%で、<strong>増えた人の多くは1割以上増えています</strong>。
一方で、減少した23.9%のうち16.1%は1割以上の減少です。上がる場合も下がる場合も変化の幅が大きいため、「平均すると少し上がる」と考えるより、応募先ごとに条件を確認する必要があります。
</p>
<h2>雇用形態別：パートから一般労働者への転職は65.1%が増加</h2>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[8rem] rounded-tl-lg">前職 → 現職</th>
<th className="p-3 text-right">人数</th>
<th className="p-3 text-right">増加</th>
<th className="p-3 text-right">うち1割以上</th>
<th className="p-3 text-right">変わらない</th>
<th className="p-3 text-right">減少</th>
<th className="p-3 text-right rounded-tr-lg">うち1割以上</th>
</tr>
</thead>
<tbody>
{FORM.map((x) => (
<tr key={x.k} className="border-b border-gray-100">
<td className="p-3">{x.k}</td>
<td className="p-3 text-right whitespace-nowrap">{x.n.toFixed(1)+"万人"}</td>
<td className="p-3 text-right whitespace-nowrap">{x.u.toFixed(1)+"%"}</td>
<td className="p-3 text-right whitespace-nowrap">{x.u10.toFixed(1)+"%"}</td>
<td className="p-3 text-right whitespace-nowrap">{x.s.toFixed(1)+"%"}</td>
<td className="p-3 text-right whitespace-nowrap">{x.d.toFixed(1)+"%"}</td>
<td className="p-3 text-right whitespace-nowrap">{x.d10.toFixed(1)+"%"}</td>
</tr>
))}
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※同表の35〜39歳・男女計。一般労働者はパートタイム労働者以外の常用労働者です。「パートタイム → 一般労働者」「一般労働者 → パートタイム」は推計人数が2万人台と少ないため、割合は目安としてご覧ください。</p>
<p className="mb-10">
一般労働者どうしの転職では46.2%が増加し、全体（43.5%）をやや上回ります。一般労働者からパートタイムへの転職では47.6%が減少しており、働く時間が短くなる影響が含まれます。
期間の定めのない雇用どうしの転職を男女別に見ると、増加は男性47.2%、女性38.4%です。女性は「変わらない」が37.6%と多く、減少は男性21.4%、女性23.8%で大きな差はありません。
</p>
<h2>別の統計でも、35〜39歳は増加が約5割</h2>
<p>厚生労働省「転職者実態調査（令和7年）」は、転職者に1か月当たりの賃金総額の変化を尋ねています。対象と聞き方が異なるため、雇用動向調査の数値と直接は比べられません。</p>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[8rem] rounded-tl-lg">年齢</th>
<th className="p-3 text-right">増加</th>
<th className="p-3 text-right">うち3割以上</th>
<th className="p-3 text-right">変わらない</th>
<th className="p-3 text-right">減少</th>
<th className="p-3 text-right rounded-tr-lg">増加−減少</th>
</tr>
</thead>
<tbody>
{T16.map((x) => (
<tr key={x.k} className="border-b border-gray-100">
<td className="p-3">{x.k}</td>
<td className="p-3 text-right whitespace-nowrap">{x.u.toFixed(1)+"%"}</td>
<td className="p-3 text-right whitespace-nowrap">{x.u30.toFixed(1)+"%"}</td>
<td className="p-3 text-right whitespace-nowrap">{x.s.toFixed(1)+"%"}</td>
<td className="p-3 text-right whitespace-nowrap">{x.d.toFixed(1)+"%"}</td>
<td className="p-3 text-right whitespace-nowrap">{x.di.toFixed(1)+"pt"}</td>
</tr>
))}
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※転職者実態調査（令和7年）個人票 第16表。増加−減少は同表の増減D.I.です。</p>
<p className="mb-10">
この調査では、35〜39歳の増加は49.5%で、30〜34歳（43.9%）と40〜44歳（40.7%）のどちらよりも高くなっています。40〜44歳では減少が37.9%となり、増加との差は2.8ポイントまで縮まります。
2つの統計はいずれも、<strong>35〜39歳では増加が減少を上回る</strong>点で一致しています。
</p>
<h2>年収513万円から上がった場合の手取り</h2>
<p>35〜39歳の平均年収は約513万円です（<Link href="/knowledge/salary-35sai/" className={link}>35歳の平均年収</Link>・当サイト計算）。この金額を起点に、年収が変わったときの手取りを試算しました。</p>
<div className="overflow-x-auto mb-4">
<table className="w-full text-sm border-collapse">
<thead>
<tr className="bg-navy text-white">
<th className="p-3 text-left min-w-[8rem] rounded-tl-lg">転職後の年収</th>
<th className="p-3 text-right">額面年収</th>
<th className="p-3 text-right">手取り（年額）</th>
<th className="p-3 text-right rounded-tr-lg">手取りの増減（月あたり）</th>
</tr>
</thead>
<tbody>
{STEP.map((x) => (
<tr key={x.k} className="border-b border-gray-100">
<td className="p-3">{x.k}</td>
<td className="p-3 text-right whitespace-nowrap">{(x.t.annual / 10000).toFixed(1)}万円</td>
<td className="p-3 text-right whitespace-nowrap">{man(x.t.net)}</td>
<td className="p-3 text-right whitespace-nowrap">{x.r === 1 ? "－" : (x.r > 1 ? "+" : "−") + (Math.abs(x.t.net - base.net) / 12 / 10000).toFixed(1) + "万円"}</td>
</tr>
))}
</tbody>
</table>
</div>
<p className="text-xs text-text-muted mb-4">※当サイト試算。東京都・協会けんぽ・独身・40歳未満・賞与なし・令和8年の税制と保険料率。住民税は同じ年収が続いた場合の額です。</p>
<p className="mb-10">
年収が1割（51.3万円）上がると、手取りの増加は年{man(up10.net - base.net)}です。増えた額面の約{Math.round(((up10.net - base.net) / (up10.annual - base.annual)) * 100)}%が手元に残る計算になります。
転職の初年度は賞与の算定期間が短く、提示された年収より受け取る額が少なくなる場合があるため、初年度の賞与の扱いも確認してください。
</p>
<h2>35歳の転職で年収の条件を確認するポイント</h2>
<ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
<li><strong>月給と賞与を分けて比べる</strong>：同じ年収でも、固定残業代や業績連動の賞与の割合が高いと、毎年の受取額が変わりやすくなります。</li>
<li><strong>雇用期間と労働時間をそろえる</strong>：統計でも、雇用形態が変わる転職では賃金の増減が大きくなっています。有期雇用や時短勤務の求人は、時給や月給に直して比べます。</li>
<li><strong>3割以上の増加を前提にしない</strong>：3割以上増えた人は35〜39歳の8.8%です。希望年収は、応募先の給与レンジと現在の年収の両方を根拠に伝えます。</li>
</ul>
<p className="mb-10">年収アップの実績を公表している会社は<Link href="/compare/salary-up/" className={link}>転職エージェントの年収アップ実績の比較</Link>、30代向けの各社は<Link href="/age/30s/" className={link}>30代におすすめの転職エージェント</Link>に掲載しています。</p>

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
<li><Link href="/knowledge/tenshoku-nenshu-agaru/" className={link}>転職で年収は上がるのか（全年齢の統計）</Link></li>
<li><Link href="/knowledge/salary-35sai/" className={link}>35歳の平均年収</Link></li>
<li><Link href="/knowledge/32sai-tenshoku/" className={link}>32歳の転職で確認すること</Link></li>
<li><Link href="/knowledge/nenshu-ageru-houhou/" className={link}>年収を上げる方法</Link></li>
<li><Link href="/age/30s/" className={link}>30代におすすめの転職エージェント</Link></li>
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
