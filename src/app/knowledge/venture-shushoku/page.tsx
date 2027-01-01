import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/venture-shushoku/" },
  title: "ベンチャー企業に就職する前に確かめたいこと｜企業規模別の年収・休日・退職金制度・3年以内離職率【公的統計で比較】",
  description:
    "ベンチャー企業には法律上の決まった定義がなく、多くは中小規模の企業です。厚生労働省の統計から、従業員10〜99人と1,000人以上の企業の年収の目安・年間休日・退職給付制度・大卒3年以内離職率を比べ、就職前に確認したい点をまとめています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ベンチャー企業に就職する前に確かめたいこと｜企業規模別の公的統計で比較",
    description: "賃金構造基本統計調査・就労条件総合調査・新規学卒就職者の離職状況から、企業規模による違いを整理しています。",
  },
};

const CHECKED = "2026年12月12日";
const CHINGIN_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040420843";
const DOUKOU_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040490257";
const SHURO7_URL = "https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/25/dl/gaiyou01.pdf";
const SHURO5_URL = "https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/23/dl/gaiyou03.pdf";
const RISHOKU_URL = "https://www.mhlw.go.jp/content/11800000/001319018.pdf";
const METI_OI_URL = "https://www.meti.go.jp/policy/economy/keiei_innovation/open_innovation/260401_oizeisei_shinki_gaiyou.pdf";
const METI_ANGEL_URL = "https://www.meti.go.jp/policy/newbusiness/angeltax/index.html";
const CAS_URL = "https://www.cas.go.jp/jp/seisaku/atarashii_sihonsyugi/pdf/sdfyplan2022.pdf";
const HAKUSHO_URL = "https://www.chusho.meti.go.jp/pamflet/hakusyo/H29/h29/html/b2_1_1_2.html";

// 令和7年 賃金構造基本統計調査 第1表（一般労働者・民営・産業計・男女計・学歴計）s=所定内給与額（千円）b=年間賞与その他特別給与額（千円）
const annual = (s: number, b: number) => s * 12 + b;
const man = (k: number) => `${(k / 10).toLocaleString("ja-JP", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}万円`;
const wageRows = [
  { k: "20〜24歳", big: [258.4, 486.2], mid: [237.6, 401.7], small: [226.3, 310.7] },
  { k: "25〜29歳", big: [301.7, 917.0], mid: [270.6, 678.7], small: [258.2, 505.6] },
  { k: "30〜34歳", big: [344.6, 1157.6], mid: [299.4, 838.8], small: [286.5, 615.2] },
  { k: "年齢計", big: [385.1, 1405.2], mid: [326.2, 919.2], small: [305.6, 653.3] },
];

const faqData = [
  {
    q: "ベンチャー企業に決まった定義はありますか？",
    a: "法律で一律に決められた定義はありません。たとえば経済産業省のオープンイノベーション促進税制では「設立10年未満の国内外非上場企業」（一定の要件を満たす場合は設立15年未満）を対象とし、エンジェル税制では制度ごとに設立1年未満・5年未満・10年未満と要件が分かれています。内閣官房の「スタートアップ育成5か年計画」本文にも定義は書かれていません。求人の「ベンチャー」は各社の自称であることが多いため、設立年・従業員数・資金調達の状況を個別に確認する必要があります。",
  },
  {
    q: "ベンチャー企業は年収が低いですか？",
    a: "ベンチャー企業だけを集計した公的統計はありません。参考として企業規模別の統計を見ると、令和7年 賃金構造基本統計調査では25〜29歳の年収の目安（所定内給与×12＋年間賞与・当サイト算出）は従業員1,000人以上で約453.7万円、10〜99人で約360.4万円です。差の多くは賞与で、ストックオプションなど統計に含まれない報酬がある企業もあります。",
  },
  {
    q: "小さい会社に新卒で入るとすぐ辞める人が多いですか？",
    a: "厚生労働省の「新規学卒就職者の離職状況」では、令和5年3月卒の大卒者の3年以内離職率は、事業所規模1,000人以上で24.2%、30〜99人で39.7%、5〜29人で50.6%、5人未満で58.2%でした。規模が小さいほど高い傾向がありますが、事業所の規模で集計した値で、ベンチャー企業に限った数値ではありません。",
  },
  {
    q: "ベンチャー企業に退職金はありますか？",
    a: "企業によって異なります。就労条件総合調査（令和5年）では、退職給付（一時金・年金）制度がある企業の割合は従業員1,000人以上で90.1%、30〜99人で70.1%でした。30人未満の企業はこの調査の対象外です。就職前に就業規則や求人票で退職金制度の有無を確認してください。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
};

const sources = [
  { label: "経済産業省 オープンイノベーション促進税制（新規出資型）の概要", url: METI_OI_URL },
  { label: "経済産業省 エンジェル税制", url: METI_ANGEL_URL },
  { label: "内閣官房 スタートアップ育成5か年計画（2022年11月28日）", url: CAS_URL },
  { label: "厚生労働省「令和7年 賃金構造基本統計調査」第1表 学歴、年齢階級別（e-Stat・2026年3月24日公開）", url: CHINGIN_URL },
  { label: "厚生労働省「雇用動向調査 令和7年」年次別推移 第3表 性、企業規模別入職・離職率（e-Stat）", url: DOUKOU_URL },
  { label: "厚生労働省「令和7年 就労条件総合調査の概況」第4表 年間休日総数", url: SHURO7_URL },
  { label: "厚生労働省「令和5年 就労条件総合調査の概況」第16表 退職給付制度", url: SHURO5_URL },
  { label: "厚生労働省 新規大卒就職者の事業所規模別離職状況（令和8年10月公表）", url: RISHOKU_URL },
  { label: "中小企業庁「2017年版 中小企業白書」第2部第1章第1節（起業後の企業生存率）", url: HAKUSHO_URL },
];

const thc = "p-3 text-right whitespace-nowrap";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "ベンチャー企業に就職する前に確かめたいこと" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ベンチャー企業に就職する前に確かめたいこと｜企業規模別の年収・休日・退職金・離職率
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "定義なし", l: "法律で一律に決まったベンチャーの定義" },
              { v: `約${(annual(301.7, 917.0) / 10 - annual(258.2, 505.6) / 10).toFixed(1)}万円`, l: "25〜29歳の年収の目安の差（1,000人以上と10〜99人）" },
              { v: "117.7日/111.2日", l: "年間休日（1企業平均・1,000人以上/30〜99人）" },
              { v: "24.2%/50.6%", l: "大卒3年以内離職率（1,000人以上/5〜29人）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            「ベンチャー企業」には法律で一律に決まった定義がなく、ベンチャー企業だけを集計した公的統計もありません。多くは設立から年数が浅い中小規模の企業のため、当ページでは<strong>厚生労働省の企業規模別の統計</strong>を使い、大企業と比べた年収・休日・退職金制度・離職率の違いを整理しました。
            小規模な企業ほど賞与が少なく、退職給付制度のない企業や3年以内の離職率が高い傾向があります。個々の企業の条件は大きく異なるため、統計は確認すべき点を洗い出す目安としてご覧ください。
          </p>
          <p className="text-xs text-text-muted mt-3">いずれも{CHECKED}に公表資料で確認しています。年収の目安は当サイトの算出値です。</p>
        </div>

        <h2>「ベンチャー」「スタートアップ」の公的な使われ方</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">制度・資料</th>
                <th className="p-3 text-left rounded-tr-lg">対象となる企業の要件（抜粋）</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3"><a href={METI_OI_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">経済産業省 オープンイノベーション促進税制</a></td><td className="p-3">設立10年未満の国内外非上場企業（研究開発費が売上の10%以上で赤字の企業は設立15年未満も対象）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3"><a href={METI_ANGEL_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">経済産業省 エンジェル税制</a></td><td className="p-3">制度により設立1年未満・5年未満・10年未満など要件が異なる</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3"><a href={CAS_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">内閣官房 スタートアップ育成5か年計画</a></td><td className="p-3">本文に定義の記載なし（「若い企業（スタートアップ）」という表現）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          このように、同じ政府の制度でも設立からの年数の要件は1年未満から15年未満まで幅があります。求人票の「ベンチャー」は企業の自称であることが多いため、設立年・従業員数・資金調達の状況・黒字か赤字かを、会社概要やプレスリリースで確認しておくと判断の材料になります。
        </p>

        <h2>企業規模別の年収の目安</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年齢</th>
                <th className="p-3 text-right">1,000人以上</th>
                <th className="p-3 text-right">100〜999人</th>
                <th className="p-3 text-right">10〜99人</th>
                <th className="p-3 text-right rounded-tr-lg">10〜99人の賞与</th>
              </tr>
            </thead>
            <tbody>
              {wageRows.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className={thc}>{man(annual(x.big[0], x.big[1]))}</td>
                  <td className={thc}>{man(annual(x.mid[0], x.mid[1]))}</td>
                  <td className={thc}>{man(annual(x.small[0], x.small[1]))}</td>
                  <td className={thc}>{man(x.small[1])}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※年収の目安＝所定内給与額×12＋年間賞与その他特別給与額（当サイト算出・残業代を含まない）。出典：<a href={CHINGIN_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">厚生労働省「令和7年 賃金構造基本統計調査」第1表</a>（一般労働者・民営・産業計・男女計・学歴計）。企業規模は常用労働者数です。
        </p>
        <p className="mb-10">
          25〜29歳の年収の目安は、1,000人以上の企業が約453.7万円、10〜99人の企業が約360.4万円で、約93.3万円の差があります。そのうち賞与の差が約41.1万円です（当サイト計算）。
          月々の所定内給与の差は25〜29歳で月4.35万円ですが、賞与は1,000人以上の91.7万円に対し10〜99人は50.6万円です。設立間もない企業では賞与の制度がない場合もあるため、提示された年収に賞与がどう含まれているか（業績連動か、固定か）を確認しておくことが大切です。
          ストックオプションなど株式による報酬は統計に含まれていません。
        </p>

        <h2>年間休日と退職給付制度</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">企業規模</th>
                <th className="p-3 text-right">年間休日（1企業平均）</th>
                <th className="p-3 text-right">年間休日（労働者1人平均）</th>
                <th className="p-3 text-right rounded-tr-lg">退職給付制度がある企業</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["1,000人以上", 117.7, 118.9, 90.1],
                ["300〜999人", 116.2, 118.1, 88.8],
                ["100〜299人", 114.5, 115.8, 84.7],
                ["30〜99人", 111.2, 112.4, 70.1],
                ["計", 112.4, 116.6, 74.9],
              ].map(([k, a, b, c]) => (
                <tr key={k as string} className="border-b border-gray-100">
                  <td className="p-3">{k}</td>
                  <td className={thc}>{(a as number).toFixed(1)}日</td>
                  <td className={thc}>{(b as number).toFixed(1)}日</td>
                  <td className={thc}>{(c as number).toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※出典：年間休日は<a href={SHURO7_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">厚生労働省「令和7年 就労条件総合調査」第4表</a>（2024年1年間）、退職給付制度は<a href={SHURO5_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">「令和5年 就労条件総合調査」第16表</a>（退職給付制度の調査は令和5年が最新）。いずれも常用労働者30人以上の民営企業が対象で、30人未満の企業は含まれません。
        </p>
        <p className="mb-10">
          年間休日の1企業平均は、1,000人以上の117.7日に対し30〜99人は111.2日で、約6.5日の差があります。退職給付（一時金・年金）制度がある企業は、1,000人以上で90.1%、30〜99人では70.1%で、30〜99人の企業の29.5%には退職給付制度がありません。
          休日の数え方は<Link href="/knowledge/annual-holidays-120/" className="text-teal font-bold hover:underline">年間休日120日</Link>のページでも解説しています。
        </p>

        <h2>入社後の離職率</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">事業所規模</th>
                <th className="p-3 text-right rounded-tr-lg">大卒3年以内離職率（令和5年3月卒）</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["5人未満", 58.2],
                ["5〜29人", 50.6],
                ["30〜99人", 39.7],
                ["100〜499人", 31.7],
                ["500〜999人", 29.0],
                ["1,000人以上", 24.2],
                ["計", 31.2],
              ].map(([k, v]) => (
                <tr key={k as string} className="border-b border-gray-100">
                  <td className="p-3">{k}</td>
                  <td className={thc}>{(v as number).toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※出典：<a href={RISHOKU_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">厚生労働省「新規大卒就職者の事業所規模別離職状況」</a>（令和8年10月公表）。雇用保険の適用事業所の規模で集計した値で、企業全体の規模ではありません。
        </p>
        <p className="mb-10">
          令和5年3月に大学を卒業して就職した人の3年以内離職率は、1,000人以上の事業所で24.2%、5〜29人で50.6%でした。小規模な事業所ほど高い傾向があります。
          一方、雇用動向調査（令和7年）の企業規模別の離職率は、1,000人以上12.5%、100〜299人17.9%、5〜29人12.2%で、在職者全体で見ると規模による一定の傾向は見られません（<a href={DOUKOU_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">年次別推移 第3表</a>）。
          新卒で入社する場合は、教育・研修の体制や、配属後に相談できる先輩社員がいるかを面接で確認しておくとよいでしょう。新卒入社から早い時期の転職については<Link href="/knowledge/dai2-shinsotsu-itsumade/" className="text-teal font-bold hover:underline">第二新卒はいつまでか</Link>にまとめています。
        </p>

        <h2>起業後の企業の生存率</h2>
        <p className="mb-10">
          中小企業庁「2017年版 中小企業白書」では、日本の企業の起業後5年の生存率を81.7%（起業後5年で退出したのは18.3%）と紹介しています（<a href={HAKUSHO_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第2部第1章第1節</a>）。
          ただし、この値は民間の企業データベースに収録された企業をもとにしたもので、白書自身が「実際の生存率よりも高めに算出されている可能性」があると注記しており、他国の値とも単純には比較できないとしています。設立から年数が浅い企業に就職する場合は、直近の資金調達や売上の推移など、事業の継続性を判断できる情報が公開されているかも確認しておくと安心です。
        </p>

        <h2>就職前に確認したいこと</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li>設立年・従業員数・資本金・資金調達の状況（会社概要・プレスリリース・登記情報）</li>
          <li>提示年収の内訳（月給・固定残業代・賞与の有無と算定方法・ストックオプションの条件）</li>
          <li>年間休日と有給休暇の取得の実績、退職金制度の有無（就業規則・求人票）</li>
          <li>入社後の教育体制、直近の入社者・退職者の人数</li>
          <li>社会保険の加入状況（<Link href="/knowledge/shakai-hoken-nashi-seishain/" className="text-teal underline">社会保険なしの正社員</Link>のページも参考になります）</li>
        </ul>
        <p className="mb-10">
          求人票だけで分からない点は、面接で質問するほか、<Link href="/review/" className="text-teal font-bold hover:underline">転職エージェント</Link>を通じて確認する方法もあります。ベンチャー企業の求人を扱う転職エージェントの求人数は<Link href="/knowledge/venture-agent/" className="text-teal font-bold hover:underline">ベンチャー企業の転職エージェント</Link>、スタートアップ専門の転職サイトの求人の傾向は<Link href="/review/startupclass/" className="text-teal font-bold hover:underline">スタクラ（旧アマテラス）の求人2,326件の集計</Link>で確認できます。転職で年収がどう変わるかの統計は<Link href="/knowledge/tenshoku-nenshu-agaru/" className="text-teal font-bold hover:underline">転職で年収は上がるのか</Link>にまとめています。
        </p>

        <h2>ベンチャー企業への就職 よくある質問</h2>
        <div className="mb-10">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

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
