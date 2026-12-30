import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/bengoshi-tenshokusaki/" },
  title: "弁護士の転職先｜企業内弁護士は3,756人で10年で2.2倍・任期付公務員は276人・採用の多い企業20社【JILA・弁護士白書】",
  description:
    "弁護士の主な転職先を、企業内弁護士・任期付公務員・法律事務所の3つに分けて統計で比較しました。企業内弁護士は2026年6月に3,756人で登録弁護士の7.8%、採用企業は1,552社です。所属先の業種、採用人数の多い企業、任期付公務員の多い省庁も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "弁護士の転職先｜企業内弁護士・任期付公務員・法律事務所を統計で比較",
    description: "企業内弁護士3,756人・採用企業1,552社・任期付公務員276人。業種と企業、省庁の内訳を整理しています。",
  },
};

const CHECKED = "2026年12月30日";
const link = "text-teal font-bold hover:underline";

const faqData = [
  {
    q: "弁護士の転職先で多いのはどこですか？",
    a: "統計で人数を確認できる転職先では、企業内弁護士が最も多く、2026年6月時点で3,756人（登録弁護士48,106人の7.8%）です。中央省庁や地方公共団体の任期付公務員は、2025年6月時点で276人です。法律事務所間の移籍は人数の統計が公表されていません。",
  },
  {
    q: "企業内弁護士を多く採用している企業はどこですか？",
    a: "日本組織内弁護士協会の調べでは、2026年6月時点でLINEヤフーが73人で最も多く、三井物産42人、丸紅35人、アマゾンジャパン33人、三井住友信託銀行31人が続きます。上位20社には総合商社、銀行・信託銀行、証券会社、通信会社が多く入っています。",
  },
  {
    q: "企業内弁護士はどの業種で働いていますか？",
    a: "2025年6月時点の3,596人の内訳では、製造業が996人（27.7%）で最も多く、情報・通信業518人（14.4%）、サービス業466人（13.0%）、証券・商品先物取引業その他金融業等443人（12.3%）、銀行・保険業363人（10.1%）、卸売・小売業363人（10.1%）の順です。",
  },
  {
    q: "弁護士が公務員に転職することはできますか？",
    a: "任期付職員の制度により、弁護士登録を残したまま中央省庁や地方公共団体で働くことができます。2025年6月1日時点で276人が勤務しており、中央省庁等が160人、地方公共団体が116人です。中央省庁では金融庁21人、経済産業省20人、公正取引委員会18人などです。",
  },
  {
    q: "企業内弁護士は東京に集中していますか？",
    a: "集中しています。2026年6月時点で、東京の3つの弁護士会（東京・第一東京・第二東京）に登録している企業内弁護士は3,130人で、全体の約83%です（当サイト計算）。大阪弁護士会は273人です。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "日本組織内弁護士協会（JILA）企業内弁護士数の推移（2001年〜2026年）", url: "https://jila.jp/wp/wp-content/themes/jila/pdf/transition2026.pdf" },
  { label: "日本組織内弁護士協会（JILA）企業内弁護士を多く抱える企業上位20社（2001年〜2026年）", url: "https://jila.jp/wp/wp-content/themes/jila/pdf/company2026.pdf" },
  { label: "日本組織内弁護士協会（JILA）企業内弁護士の男女別人数（2001年〜2026年）", url: "https://jila.jp/wp/wp-content/themes/jila/pdf/analysis2026.pdf" },
  { label: "日本弁護士連合会 弁護士白書2025年版 資料2-3-1 組織内弁護士数の推移", url: "https://www.nichibenren.or.jp/library/pdf/document/statistics/2025/4-1.pdf" },
  { label: "日本弁護士連合会 弁護士白書2025年版 資料2-3-3〜2-3-5 修習期別企業内弁護士数・所属先企業の業種", url: "https://www.nichibenren.or.jp/library/pdf/document/statistics/2025/4-3.pdf" },
  { label: "日本弁護士連合会 弁護士白書2025年版 資料2-3-6 任期付公務員の状況", url: "https://www.nichibenren.or.jp/library/pdf/document/statistics/2025/4-4.pdf" },
  { label: "日本弁護士連合会 弁護士白書2025年版 資料1-3-1〜1-3-5 事務所における弁護士の人数", url: "https://www.nichibenren.or.jp/library/pdf/document/statistics/2025/1-4-1.pdf" },
  { label: "日本弁護士連合会 弁護士白書2025年版 資料1-2-11 司法修習終了者の進路別人数", url: "https://www.nichibenren.or.jp/library/pdf/document/statistics/2025/1-3-3.pdf" },
];

const top20 = [
  ["1", "LINEヤフー", "73", "80"],
  ["2", "三井物産", "42", "41"],
  ["3", "丸紅", "35", "34"],
  ["4", "アマゾンジャパン", "33", "33"],
  ["5", "三井住友信託銀行", "31", "34"],
  ["6", "野村證券", "30", "30"],
  ["7", "三菱UFJ信託銀行", "28", "24"],
  ["8", "アクセンチュア", "27", "22"],
  ["8", "三井住友銀行", "27", "25"],
  ["8", "三菱商事", "27", "26"],
  ["11", "リクルート", "22", "22"],
  ["12", "SMBC日興証券", "20", "18"],
  ["12", "住友商事", "20", "20"],
  ["12", "豊田通商", "20", "18"],
  ["15", "KDDI", "19", "19"],
  ["15", "三菱UFJ銀行", "19", "25"],
  ["17", "NTTドコモ", "17", "15"],
  ["17", "みずほ証券", "17", "16"],
  ["19", "伊藤忠商事", "16", "14"],
  ["20", "住友電気工業", "15", "17"],
];

const industries = [
  ["製造業", "996", "27.7%"],
  ["　うち機械・電気・精密機器・輸送用機器", "431", "—"],
  ["　うち医薬品", "168", "—"],
  ["情報・通信業", "518", "14.4%"],
  ["サービス業", "466", "13.0%"],
  ["証券・商品先物取引業その他金融業等", "443", "12.3%"],
  ["銀行・保険業", "363", "10.1%"],
  ["卸売・小売業", "363", "10.1%"],
  ["不動産業", "115", "3.2%"],
  ["建設業", "86", "2.4%"],
  ["運輸・郵便業", "65", "1.8%"],
  ["その他", "181", "5.0%"],
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "弁護士の転職先" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            弁護士の転職先｜企業内弁護士・任期付公務員・法律事務所を統計で比較
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "3,756人", l: "企業内弁護士（2026年6月）" },
              { v: "7.8%", l: "登録弁護士48,106人に占める割合" },
              { v: "1,552社", l: "企業内弁護士がいる企業・団体" },
              { v: "276人", l: "任期付公務員（2025年6月）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            人数を統計で確認できる弁護士の転職先では、<strong>企業内弁護士（インハウスローヤー）が最も多く、2026年6月時点で3,756人</strong>です。10年前の2016年（1,707人）の約2.2倍に増え、登録弁護士の7.8%を占めています。官公庁で働く<strong>任期付公務員は2025年6月時点で276人</strong>です。企業内弁護士が多い企業は総合商社・金融・IT・通信で、業種別では製造業が27.7%で最も多くなっています。
          </p>
          <p className="text-xs text-text-muted mt-3">日本組織内弁護士協会（JILA）と日本弁護士連合会（弁護士白書2025年版）の公表資料を、{CHECKED}に確認しました。割合と倍率の一部は当サイトで計算しています。</p>
        </div>

        <h2>弁護士の主な転職先と人数</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[560px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">転職先</th>
                <th className="p-3 text-right">人数</th>
                <th className="p-3 text-left rounded-tr-lg">内容</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100 bg-teal/5"><td className="p-3 font-bold text-navy">企業内弁護士</td><td className="p-3 text-right whitespace-nowrap">3,756人</td><td className="p-3">会社などの従業員・役員として働く弁護士（2026年6月・JILA調べ）。採用企業は1,552社</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">任期付公務員</td><td className="p-3 text-right whitespace-nowrap">276人</td><td className="p-3">中央省庁等160人・地方公共団体116人（2025年6月1日・日弁連調べ）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 font-bold text-navy">法律事務所</td><td className="p-3 text-right whitespace-nowrap">18,591事務所</td><td className="p-3">全国の法律事務所の数（2025年3月31日）。事務所間の移籍人数の統計はない</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※企業内弁護士は、国と地方自治体以外の法人に役員または従業員として勤務し、その法人の所在地を法律事務所の所在地として登録している弁護士です。任期付公務員は、2025年6月1日時点で弁護士登録をしている人だけを数えています。基準日が異なるため、合計はしていません。</p>
        <p className="mb-10">
          法律事務所から別の法律事務所への移籍は、件数を集計した公的な統計が見当たりません。このページでは、人数を確認できる企業と官公庁を中心に比較しています。
        </p>

        <h2>企業内弁護士の人数の推移：10年で約2.2倍</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[480px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年（各年6月）</th>
                <th className="p-3 text-right">企業内弁護士</th>
                <th className="p-3 text-right rounded-tr-lg">任期付公務員</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">2016年</td><td className="p-3 text-right whitespace-nowrap">1,707人</td><td className="p-3 text-right whitespace-nowrap">200人</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">2018年</td><td className="p-3 text-right whitespace-nowrap">2,161人</td><td className="p-3 text-right whitespace-nowrap">207人</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">2020年</td><td className="p-3 text-right whitespace-nowrap">2,629人</td><td className="p-3 text-right whitespace-nowrap">241人</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">2022年</td><td className="p-3 text-right whitespace-nowrap">2,965人</td><td className="p-3 text-right whitespace-nowrap">246人</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">2024年</td><td className="p-3 text-right whitespace-nowrap">3,391人</td><td className="p-3 text-right whitespace-nowrap">264人</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">2025年</td><td className="p-3 text-right whitespace-nowrap">3,596人</td><td className="p-3 text-right whitespace-nowrap">276人</td></tr>
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy"><td className="p-3">2026年</td><td className="p-3 text-right whitespace-nowrap">3,756人</td><td className="p-3 text-right whitespace-nowrap">未公表</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※企業内弁護士はJILA調べ、任期付公務員は弁護士白書2025年版 資料2-3-1（日弁連調べ・各年6月現在）。2026年の任期付公務員は、{CHECKED}時点で弁護士白書の2026年版の数値を確認できませんでした。</p>
        <p className="mb-10">
          企業内弁護士は2001年の66人から毎年増え続けています。2026年の企業内弁護士のうち女性は1,537人（40.9%）で、登録弁護士全体に占める女性の割合（20.9%）の約2倍です。修習期別では、2025年6月時点で60期台が2,064人、70期台が992人で、司法試験の制度改正後に弁護士になった世代が中心です。
        </p>

        <h2>企業内弁護士を多く採用している企業20社（2026年6月）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[440px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg whitespace-nowrap">順位</th>
                <th className="p-3 text-left min-w-[150px]">企業名</th>
                <th className="p-3 text-right whitespace-nowrap">2026年6月</th>
                <th className="p-3 text-right rounded-tr-lg whitespace-nowrap">2025年6月</th>
              </tr>
            </thead>
            <tbody>
              {top20.map((r) => (
                <tr key={r[1]} className="border-b border-gray-100">
                  <td className="p-3 whitespace-nowrap">{r[0]}</td>
                  <td className="p-3">{r[1]}</td>
                  <td className="p-3 text-right whitespace-nowrap">{r[2]}人</td>
                  <td className="p-3 text-right whitespace-nowrap">{r[3]}人</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※JILA「企業内弁護士を多く抱える企業上位20社（2001年〜2026年）」。2025年6月の列は、同じ資料の2025年の表から当サイトが企業ごとに転記しました。2025年の伊藤忠商事は「伊藤忠商事ほか2社」として20位（14人）に掲載されています。</p>
        <p className="mb-10">
          上位20社のうち、総合商社が6社（三井物産・丸紅・三菱商事・住友商事・豊田通商・伊藤忠商事）、銀行・信託銀行が4社、証券会社が3社です。上位20社の合計は538人で、全体の約14%です。企業内弁護士がいる1,552社の平均は1社あたり約2.4人で（いずれも当サイト計算）、1〜2人の企業が多いと考えられます。総合商社への転職全般は<Link href="/knowledge/sogo-shosha-tenshoku-muzukashii/" className={link}>総合商社への転職は難しいか</Link>で、各社のキャリア採用人数を比べています。
        </p>

        <h2>企業内弁護士の所属先の業種（2025年6月）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[440px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg min-w-[180px]">業種</th>
                <th className="p-3 text-right whitespace-nowrap">人数</th>
                <th className="p-3 text-right rounded-tr-lg whitespace-nowrap">割合</th>
              </tr>
            </thead>
            <tbody>
              {industries.map((r) => (
                <tr key={r[0]} className="border-b border-gray-100">
                  <td className="p-3">{r[0]}</td>
                  <td className="p-3 text-right whitespace-nowrap">{r[1]}人</td>
                  <td className="p-3 text-right whitespace-nowrap">{r[2]}</td>
                </tr>
              ))}
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy"><td className="p-3">合計</td><td className="p-3 text-right whitespace-nowrap">3,596人</td><td className="p-3 text-right whitespace-nowrap">100%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">※弁護士白書2025年版 資料2-3-4・2-3-5（JILAのデータをもとに日弁連が業種別に集計）。2026年の業種別の内訳は、{CHECKED}時点で公表を確認できませんでした。</p>

        <h2>任期付公務員：金融庁・経済産業省・公正取引委員会が多い</h2>
        <p className="mb-4">
          任期付公務員は、専門的な知識を持つ人を任期を定めて採用する制度です。2004年4月の弁護士法第30条の改正で、弁護士登録を残したまま報酬のある公職に就けるようになりました。2025年6月1日時点で、日弁連が確認している任期付公務員の弁護士は<strong>276人（うち女性83人）</strong>です。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[420px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">勤務先</th>
                <th className="p-3 text-right rounded-tr-lg">人数</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy"><td className="p-3">中央省庁等の合計</td><td className="p-3 text-right whitespace-nowrap">160人</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　金融庁</td><td className="p-3 text-right whitespace-nowrap">21人</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　経済産業省</td><td className="p-3 text-right whitespace-nowrap">20人</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　公正取引委員会</td><td className="p-3 text-right whitespace-nowrap">18人</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　厚生労働省</td><td className="p-3 text-right whitespace-nowrap">13人</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　消費者庁</td><td className="p-3 text-right whitespace-nowrap">12人</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　個人情報保護委員会</td><td className="p-3 text-right whitespace-nowrap">11人</td></tr>
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy"><td className="p-3">地方公共団体の合計</td><td className="p-3 text-right whitespace-nowrap">116人</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※弁護士白書2025年版 資料2-3-6（2025年6月1日現在）。中央省庁等は10人以上の府省等だけを掲載しています。任期付公務員以外に、常勤職員として勤務している弁護士もいます。</p>
        <p className="mb-10">
          中央省庁では金融規制、競争法、消費者保護、個人情報保護など、法改正や執行の多い分野で採用されています。地方公共団体では、市区の総務部門や児童相談所などで1〜2人ずつ勤務している例が多くみられます。任期があるため、任期後に法律事務所や企業に戻る前提で検討する働き方です。
        </p>

        <h2>法律事務所の規模：1人事務所が62%</h2>
        <p className="mb-4">
          2025年3月31日時点の法律事務所は18,591事務所で、そのうち<strong>弁護士1人の事務所が11,558事務所（62.17%）</strong>です。101人以上の事務所は14事務所で、全体の0.08%ですが、所属弁護士の10.08%がこの規模の事務所で働いています。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[440px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">事務所の規模</th>
                <th className="p-3 text-right">事務所数</th>
                <th className="p-3 text-right rounded-tr-lg">所属弁護士数</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">1人</td><td className="p-3 text-right whitespace-nowrap">11,558</td><td className="p-3 text-right whitespace-nowrap">11,558人</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">2人</td><td className="p-3 text-right whitespace-nowrap">3,181</td><td className="p-3 text-right whitespace-nowrap">6,362人</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">3〜5人</td><td className="p-3 text-right whitespace-nowrap">2,654</td><td className="p-3 text-right whitespace-nowrap">9,651人</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">6〜10人</td><td className="p-3 text-right whitespace-nowrap">804</td><td className="p-3 text-right whitespace-nowrap">5,929人</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">11〜20人</td><td className="p-3 text-right whitespace-nowrap">253</td><td className="p-3 text-right whitespace-nowrap">3,574人</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">21〜30人</td><td className="p-3 text-right whitespace-nowrap">66</td><td className="p-3 text-right whitespace-nowrap">1,611人</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">31〜50人</td><td className="p-3 text-right whitespace-nowrap">41</td><td className="p-3 text-right whitespace-nowrap">—</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">51〜100人</td><td className="p-3 text-right whitespace-nowrap">20</td><td className="p-3 text-right whitespace-nowrap">—</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">101人以上</td><td className="p-3 text-right whitespace-nowrap">14</td><td className="p-3 text-right whitespace-nowrap">—</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※弁護士白書2025年版 資料1-3-3・1-3-5（2025年3月31日現在）。31人以上の事務所の所属弁護士数は、資料の割合のみ確認できたため「—」としています。</p>
        <p className="mb-10">
          最も大きい事務所は、西村あさひ法律事務所・外国法共同事業と森・濱田松本法律事務所の各665人で、アンダーソン・毛利・友常法律事務所外国法共同事業（602人）、長島・大野・常松法律事務所（583人）、TMI総合法律事務所（568人）が続きます。事務所を移る場合は、企業法務・一般民事・刑事など、扱う分野と事務所の規模の両方で選ぶことになります。
        </p>

        <h2>司法修習を終えた人の進路</h2>
        <p className="mb-4">
          第77期（2024年）の司法修習終了者1,826人の進路は、弁護士1,455人（79.7%）、裁判官90人、検察官82人、その他199人でした（割合は当サイト計算）。その他には、修習終了時に弁護士登録をしなかった人が含まれます。
        </p>
        <p className="mb-10">
          修習を終えてすぐに企業に入る人もいますが、企業内弁護士のうち60期台が2,064人と最も多いことから、法律事務所で経験を積んだ後に企業へ移る例も多いと考えられます。ただし、前職の内訳は統計で公表されていないため、目安としてご覧ください。
        </p>

        <h2>転職先を選ぶときに確認したいこと</h2>
        <ul className="mb-10">
          <li><strong>弁護士会費の負担</strong>：企業内弁護士も弁護士登録を続ける場合は、弁護士会費がかかります。会社が負担するかどうかは求人票で確認します。</li>
          <li><strong>登録する弁護士会</strong>：企業内弁護士は勤務先の所在地で登録するため、勤務地によって所属する弁護士会が変わります。企業内弁護士の約83%は東京の3会に登録しています（当サイト計算）。</li>
          <li><strong>任期付公務員の任期</strong>：任期が終わった後の進路を、採用前に想定しておく必要があります。</li>
          <li><strong>業務の範囲</strong>：企業では契約審査、コンプライアンス、紛争対応、M&Aなど、部署によって担当する業務が変わります。</li>
          <li><strong>求人の探し方</strong>：弁護士の求人を扱う転職エージェントの比較は<Link href="/knowledge/bengoshi-agent/" className={link}>弁護士の転職エージェント</Link>にまとめています。</li>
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
          <li><Link href="/knowledge/bengoshi-agent/" className={link}>弁護士の転職エージェント</Link></li>
          <li><Link href="/knowledge/houmu-agent/" className={link}>法務の転職エージェント（企業の法務担当者向け）</Link></li>
          <li><Link href="/knowledge/bizhou-kentei-tenshoku/" className={link}>ビジネス実務法務検定は転職に役立つか</Link></li>
          <li><Link href="/knowledge/sogo-shosha-tenshoku-muzukashii/" className={link}>総合商社への転職は難しいか</Link></li>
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
