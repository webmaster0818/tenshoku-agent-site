import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/review/mynavi-woman/" },
  title: "マイナビ転職 女性のおしごとはどんな求人サイト？掲載80,537件の内訳を雇用形態・都道府県別に集計【2026年12月】",
  description:
    "マイナビ転職の女性向け求人サイト「女性のおしごと」の掲載件数を、雇用形態・働き方の条件・47都道府県別に当サイトで集計しました。80,537件のうち正社員は37,080件、人材紹介は42,118件で、東京都の求人が44.9%を占めます。マイナビ転職全体の件数との比較も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "マイナビ転職 女性のおしごとはどんな求人サイト？掲載件数の内訳を集計",
    description: "雇用形態・働き方の条件・47都道府県別の掲載件数を公式サイトの検索結果で集計しています。",
  },
};

const CHECKED = "2026年12月28日";
const link = "text-teal font-bold hover:underline";
const n = (x: number) => x.toLocaleString("ja-JP");
const pct = (a: number, b: number) => `${((a / b) * 100).toFixed(1)}%`;
const TOTAL = 80537;
const MAIN_TOTAL = 66576;

function Table({ head, rows, align }: { head: string[]; rows: ReactNode[][]; align: string }) {
  const c = (i: number) => (align[i] === "r" ? " text-right whitespace-nowrap" : " text-left");
  return (
    <div className="overflow-x-auto mb-4">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-navy text-white">
            {head.map((h, i) => (
              <th key={h} className={`p-3${c(i)}${i === 0 ? " rounded-tl-lg min-w-[7rem]" : ""}${i === head.length - 1 ? " rounded-tr-lg" : ""}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, j) => (
            <tr key={j} className="border-b border-gray-100">
              {r.map((x, i) => (
                <td key={i} className={`p-3${c(i)}${i === 0 ? " font-bold text-navy" : ""}`}>{x}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// 雇用形態別の検索結果の表示件数（女性のおしごと /woman/list/eXX/・マイナビ転職 /list/eXX/）2026年12月28日取得
const EMP: [string, number, number][] = [
  ["正社員", 37080, 64341],
  ["人材紹介", 42118, 144],
  ["契約社員", 1235, 1952],
  ["パート・アルバイト", 60, 82],
  ["業務委託", 34, 47],
  ["一般派遣", 6, 6],
  ["紹介予定派遣", 4, 4],
];
// 特徴（こだわり条件）別の表示件数 2026年12月28日取得
const FEAT: [string, number, number][] = [
  ["産休・育休取得実績あり", 24846, 40188],
  ["女性管理職登用実績あり", 10002, 13090],
  ["時短勤務OK", 6149, 8655],
  ["女性社員5割以上", 3422, 3924],
  ["くるみん認定企業", 1764, 2609],
  ["在宅勤務手当あり", 1300, 1864],
  ["えるぼし認定企業", 1211, 1644],
  ["完全在宅勤務・フルリモートワーク可", 748, 1032],
];
// 勤務地（都道府県）別の表示件数（/woman/list/a01/・p02〜p48/）2026年12月28日取得
const PREF: [string, number][] = [
  ["北海道", 3378], ["青森県", 1012], ["岩手県", 1240], ["宮城県", 2565], ["秋田県", 954], ["山形県", 1080], ["福島県", 1525],
  ["茨城県", 2174], ["栃木県", 1920], ["群馬県", 1846], ["埼玉県", 4177], ["千葉県", 3566], ["東京都", 36133], ["神奈川県", 5970],
  ["新潟県", 1786], ["富山県", 1425], ["石川県", 1600], ["福井県", 1213], ["山梨県", 1090], ["長野県", 1713], ["岐阜県", 1975],
  ["静岡県", 4052], ["愛知県", 8542], ["三重県", 1789], ["滋賀県", 1654], ["京都府", 2658], ["大阪府", 8910], ["兵庫県", 3752],
  ["奈良県", 1207], ["和歌山県", 1026], ["鳥取県", 805], ["島根県", 967], ["岡山県", 1907], ["広島県", 2719], ["山口県", 1174],
  ["徳島県", 961], ["香川県", 1493], ["愛媛県", 1297], ["高知県", 879], ["福岡県", 4075], ["佐賀県", 1029], ["長崎県", 1162],
  ["熊本県", 1528], ["大分県", 1160], ["宮崎県", 976], ["鹿児島県", 1254], ["沖縄県", 1186],
];
const OVERSEAS = 71;
const PREF_SORTED = [...PREF].sort((a, b) => b[1] - a[1]);
const UNDER1000 = PREF.filter(([, v]) => v < 1000);

const faq = [
  { q: "マイナビ転職 女性のおしごとの評判はどうですか？", a: "当サイトでは、出典を確認できない口コミや評価点は掲載していません。2026年12月28日に公式サイトの検索結果で確認したところ、掲載件数は80,537件で、そのうち正社員が37,080件、人材紹介が42,118件でした。勤務地は東京都が36,133件（全体の44.9%）で最も多くなっています。" },
  { q: "マイナビ転職とマイナビ転職 女性のおしごとは何が違いますか？", a: "女性のおしごとは、マイナビ転職（tenshoku.mynavi.jp）の中にある女性向けの求人サイトで、会員登録も共通です。検索結果の表示件数を比べると、正社員はマイナビ転職全体が64,341件、女性のおしごとが37,080件でした。一方、人材紹介の求人はマイナビ転職全体の144件に対し、女性のおしごとでは42,118件と表示され、件数の数え方の違いはサイト上で説明されていません。" },
  { q: "「人材紹介」の求人とは何ですか？", a: "雇用形態の欄に「人材紹介」と表示される求人で、掲載社名が人材紹介会社になっています。応募すると、求人企業ではなく人材紹介会社とのやり取りから始まる場合があります。2026年12月28日の確認では、女性のおしごとの掲載件数の52.3%が人材紹介の求人でした。" },
  { q: "地方でも求人はありますか？", a: "47都道府県のすべてに求人がありますが、件数には差があります。東京都36,133件、大阪府8,910件、愛知県8,542件が多く、鳥取県805件、高知県879件などは1,000件を下回っていました（2026年12月28日・勤務地が複数ある求人は各都道府県で数えられます）。" },
  { q: "子育てと両立しやすい求人は探せますか？", a: "特徴の条件で「産休・育休取得実績あり」は24,846件、「時短勤務OK」は6,149件、「完全在宅勤務・フルリモートワーク可」は748件でした（2026年12月28日）。条件は掲載企業が設定する項目のため、実際の運用は応募先に確認してください。" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "マイナビ転職 女性のおしごと トップページ", url: "https://tenshoku.mynavi.jp/woman/" },
  { label: "マイナビ転職 女性のおしごと 求人一覧（全件・雇用形態別・特徴別・勤務地別の検索結果）", url: "https://tenshoku.mynavi.jp/woman/list/" },
  { label: "マイナビ転職 求人一覧（全件・雇用形態別・特徴別の検索結果）", url: "https://tenshoku.mynavi.jp/list/" },
  { label: "株式会社マイナビ 会社概要", url: "https://www.mynavi.jp/company/" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "転職サービス解説", href: "/review/" }, { name: "マイナビ転職 女性のおしごと" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">マイナビ転職 女性のおしごとはどんな求人サイト？掲載80,537件の内訳を雇用形態・都道府県別に集計</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: `${n(TOTAL)}件`, l: "掲載件数（全体）" },
              { v: "37,080件", l: "うち正社員（46.0%）" },
              { v: "42,118件", l: "うち人材紹介（52.3%）" },
              { v: "44.9%", l: "勤務地が東京都の求人" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">マイナビ転職 女性のおしごとは、株式会社マイナビが運営する求人サイト「マイナビ転職」の中にある女性向けの求人サイトです。{CHECKED}の掲載件数は<strong>80,537件</strong>で、そのうち<strong>正社員が37,080件、人材紹介会社が掲載する「人材紹介」の求人が42,118件</strong>でした。勤務地は<strong>東京都が36,133件</strong>で、全体の44.9%を占めています。</p>
          <p className="text-xs text-text-muted mt-3">公式サイトの検索結果に表示される件数を{CHECKED}に当サイトで取得し、集計しました。件数は日々変わるため、目安としてご覧ください。出典を確認できない口コミ・評価点は掲載していません。</p>
        </div>

        <h2>基本データ</h2>
        <Table
          head={["項目", "内容"]}
          align="ll"
          rows={[
            ["サービスの形", "求人サイト（自分で求人を検索して応募する形。担当者が求人を紹介する転職エージェントではない）"],
            ["運営会社", "株式会社マイナビ（サイトのフッターの会社概要）"],
            ["サイトの位置づけ", "マイナビ転職（tenshoku.mynavi.jp）内の女性向けサイト。ログイン・会員登録はマイナビ転職と共通"],
            ["掲載件数", `${n(TOTAL)}件（${CHECKED}）`],
            ["主な機能", "勤務地・職種・業種・特徴・初年度年収・雇用形態での求人検索、転職フェア、適職診断、転職ノウハウ記事"],
            ["利用料金", "求職者は無料（会員登録して応募）"],
          ]}
        />
        <p className="text-xs text-text-muted mb-10">※マイナビ転職 女性のおしごと トップページ（{CHECKED}確認）。</p>

        <h2>雇用形態別の掲載件数</h2>
        <p className="mb-4">雇用形態の条件で絞り込んだ件数を、マイナビ転職全体の同じ条件の件数と並べました。どちらも、各雇用形態の件数の合計が全体の件数（女性のおしごと {n(TOTAL)}件・マイナビ転職 {n(MAIN_TOTAL)}件）と一致しました。</p>
        <Table
          head={["雇用形態", "女性のおしごと", "構成比", "マイナビ転職全体"]}
          align="lrrr"
          rows={EMP.map(([a, w, m]) => [a, `${n(w)}件`, pct(w, TOTAL), `${n(m)}件`])}
        />
        <p className="text-xs text-text-muted mb-4">※各サイトの求人一覧を雇用形態で絞り込んだ表示件数（{CHECKED}取得）。構成比は当サイトで計算しました。FCオーナー・役員は0件でした。</p>
        <p className="mb-10">
          女性のおしごとでは、件数の半分以上（52.3%）が<strong>「人材紹介」の求人</strong>です。これらは掲載社名が人材紹介会社になっている求人で、確認時点の一覧の先頭には、ベトナムなど海外勤務の求人を扱う人材紹介会社の掲載が並んでいました。一方、マイナビ転職全体で同じ条件を選ぶと144件しか表示されず、女性のおしごとの方が全体の件数より多くなっています。両者で人材紹介の求人の数え方が違う理由は、サイト上では説明されていません。
          企業に直接応募したい場合は、雇用形態を「正社員」などに絞ると、人材紹介会社を通さない求人を中心に探せます。
        </p>

        <h2>働き方の条件別の掲載件数</h2>
        <Table
          head={["特徴の条件", "女性のおしごと", "全体に占める割合", "マイナビ転職全体"]}
          align="lrrr"
          rows={FEAT.map(([a, w, m]) => [a, `${n(w)}件`, pct(w, TOTAL), `${n(m)}件`])}
        />
        <p className="text-xs text-text-muted mb-4">※各サイトの特徴（こだわり条件）で絞り込んだ表示件数（{CHECKED}取得）。割合は女性のおしごとの全体 {n(TOTAL)}件に対する値で、当サイトで計算しました。</p>
        <p className="mb-10">
          「産休・育休取得実績あり」は女性のおしごとの求人の30.9%に付いている一方、「完全在宅勤務・フルリモートワーク可」は0.9%（748件）にとどまりました。えるぼし認定・くるみん認定は、女性活躍推進法・次世代育成支援対策推進法にもとづく厚生労働大臣の認定で、認定企業の求人はそれぞれ1,211件・1,764件でした。
          これらの条件は掲載企業が設定する項目のため、制度の利用実績や運用は、面接などで応募先に確認してください。
        </p>

        <h2>都道府県別の掲載件数</h2>
        <p className="mb-4">勤務地の条件で47都道府県と海外を1つずつ絞り込んだ件数です。勤務地が複数ある求人は各都道府県で数えられるため、合計は全体の件数を上回ります。</p>
        <Table
          head={["順位", "都道府県", "件数", "全体に占める割合"]}
          align="rlrr"
          rows={PREF_SORTED.slice(0, 10).map(([a, v], i) => [`${i + 1}`, a, `${n(v)}件`, pct(v, TOTAL)])}
        />
        <details className="mb-4">
          <summary className="cursor-pointer text-sm font-bold text-navy">47都道府県すべての件数を見る</summary>
          <Table
            head={["都道府県", "件数"]}
            align="lr"
            rows={[...PREF.map(([a, v]) => [a, `${n(v)}件`]), ["海外", `${n(OVERSEAS)}件`]]}
          />
        </details>
        <p className="text-xs text-text-muted mb-4">※女性のおしごとの求人一覧を勤務地で絞り込んだ表示件数（{CHECKED}取得）。割合は全体 {n(TOTAL)}件に対する値で、当サイトで計算しました。</p>
        <p className="mb-10">
          東京都が36,133件で最も多く、大阪府（8,910件）、愛知県（8,542件）が続きます。1,000件を下回ったのは{UNDER1000.map(([a]) => a).join("・")}の{UNDER1000.length}県で、最も少ない鳥取県は805件でした。地方で探す場合は、ほかの求人サイトや地域の転職エージェントとの併用も検討してください。
        </p>

        <h2>使う前に確認したい点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li><strong>求人サイトである</strong>：担当者による求人紹介や面接対策はありません。相談しながら進めたい場合は、女性の転職支援を掲げる<Link href="/review/type-woman/" className={link}>type女性の転職エージェント</Link>など、転職エージェントとの併用が必要です。</li>
          <li><strong>人材紹介の求人が多い</strong>：掲載社名が人材紹介会社の求人は、応募後に人材紹介会社との面談などが入る場合があります。</li>
          <li><strong>件数は東京都に集中</strong>：全体の44.9%が東京都の求人です。</li>
          <li><strong>条件は企業の申告</strong>：「産休・育休取得実績あり」などの特徴は掲載企業が設定するもので、当サイトでは各企業の実績を確認していません。</li>
        </ul>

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
          <li><Link href="/review/type-woman/" className={link}>type女性の転職エージェントの解説</Link></li>
          <li><Link href="/review/mynavi/" className={link}>マイナビ転職エージェントの解説</Link></li>
          <li><Link href="/review/" className={link}>転職エージェント・サービスの解説一覧</Link></li>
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
