import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/agent-urajijo/" },
  title: "転職エージェントの裏事情を公的資料で確認｜手数料収入は年9,835億円・1件あたり約103万円と、求職者を守る5つのルール【厚生労働省】",
  description:
    "転職エージェントが無料で使える理由と収益の仕組みを、職業安定法・厚生労働省「職業紹介事業報告書」令和6年度集計（速報）・上場企業の有価証券報告書で確認しました。手数料収入の推移、届出制手数料の割合、2年間の転職勧奨禁止・お祝い金禁止・返戻金制度など求職者が知っておきたいルールをまとめています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "転職エージェントの裏事情を公的資料で確認｜手数料収入は年9,835億円・1件あたり約103万円",
    description: "職業安定法と厚生労働省の集計から、転職エージェントの収益の仕組みと規制を確認しています。",
  },
};

const CHECKED = "2026年12月2日";

// 厚生労働省「令和6年度職業紹介事業報告書の集計結果（速報）」（令和8年3月31日公表）
const R6 = {
  offices: 30561, // 事業報告を提出した有料職業紹介事業所
  officesWithPlacement: 13946, // うち就職実績のあった事業所
  applications: 55250115, // 有料 新規求職申込件数
  placements: 888993, // 有料 常用就職件数
  feeTotalOku: 9835, // 手数料収入（億円）
  feeRegularOku: 9136, // うち常用就職に係る手数料（億円）
  perPlacementMan: 103, // 常用就職1件あたりの手数料（万円）
};
// 同 手数料の内訳（千円）
const FEE = { total: 983454157, notified: 980821781, capped: 1804568, fromJobSeeker: 104712 };
const FEE_TREND = [
  { y: "令和2年度", v: 523976662 },
  { y: "令和3年度", v: 631501820 },
  { y: "令和4年度", v: 770288262 },
  { y: "令和5年度", v: 836218148 },
  { y: "令和6年度（速報）", v: 983454157 },
];
const oku = (thousand: number) => `約${Math.round(thousand / 100000).toLocaleString("ja-JP")}億円`;

const RULES = [
  {
    t: "求職者から手数料を取ってはならない",
    basis: "職業安定法 第32条の3 第2項",
    d: "有料職業紹介事業者は、原則として求職者から手数料を受け取れません。例外は芸能家・モデルと、年収700万円を超える科学技術者・経営管理者・熟練技能者に限られ、その場合も就職後6か月以内の賃金の11%（免税事業者は10.3%）が上限です（職業安定法施行規則 第20条第2項・職業紹介事業の業務運営要領）。令和6年度の集計では、求職者から受け取った手数料は芸能家・モデルの分のみで、経営管理者・科学技術者・熟練技能者の欄は0でした。",
  },
  {
    t: "紹介で入社した人に2年間は転職を勧めてはならない",
    basis: "職業紹介事業者等の指針 五(一)",
    d: "職業紹介事業者は、紹介により期間の定めのない労働契約で就職した人に対し、就職した日から2年間、転職の勧奨を行ってはなりません。同じ人を何度も転職させて手数料を得る行為を防ぐためのルールで、平成30年1月1日から適用されています（宮城労働局の解説）。",
  },
  {
    t: "「お祝い金」で求職者を集めてはならない",
    basis: "同 指針（令和3年4月1日改正）",
    d: "お祝い金その他これに類する名目で、社会通念上相当と認められる程度を超えて金銭等を提供して求職の申込みを勧奨してはならないとされています。厚生労働省は、転職したらお祝い金を出すと持ちかけて転職を勧奨し、繰り返し手数料を得ようとする事例があったことを理由に挙げています。2025年1月1日以降の新規許可・更新では、転職勧奨の禁止とお祝い金の禁止が許可条件にも加わりました。",
  },
  {
    t: "手数料・返戻金制度・就職実績を公開しなければならない",
    basis: "職業安定法 第32条の16・施行規則 第24条の5・第24条の8",
    d: "有料職業紹介事業者は、手数料表と返戻金制度（紹介した人が早期に離職した場合に、企業から受け取る手数料の全部または一部を返す制度）を公開し、就職者数、無期雇用で就職した人のうち6か月以内に離職した人の数、職種ごとの常用就職1件あたりの平均手数料率などをインターネットで提供する義務があります。",
  },
  {
    t: "求人情報を正確に表示しなければならない",
    basis: "職業安定法 第5条の4（2022年10月1日施行の改正）",
    d: "求人や事業実績などの情報について、虚偽の表示や誤解を生じさせる表示をしてはならず、正確で最新の内容に保つ措置が義務づけられました。個人情報を集める際も、利用目的をできる限り具体的に示す必要があります。",
  },
];

const faq = [
  {
    q: "転職エージェントはなぜ無料で使えるのですか？",
    a: "職業安定法 第32条の3 第2項で、有料職業紹介事業者は原則として求職者から手数料を受け取れないと定められているためです。収入は求人企業から受け取る手数料で、厚生労働省の令和6年度集計（速報）では手数料収入の合計が約9,835億円、そのうち約99.7%が厚生労働大臣に届け出た手数料表に基づく「届出制手数料」でした。",
  },
  {
    q: "転職エージェントの手数料は年収の何%ですか？",
    a: "公的統計に、業界全体の手数料率の平均は見当たりませんでした。厚生労働省の集計では、常用就職1件あたりの手数料は約103万円（令和6年度・速報）です。各事業者は職種ごとの常用就職1件あたりの平均手数料率を公開する義務があり、厚生労働省「人材サービス総合サイト」で事業者ごとに確認できます。上場企業の有価証券報告書でも、ジェイエイシーリクルートメントは手数料率を契約で取り決めていると記載していますが、具体的な率は記載していません。",
  },
  {
    q: "エージェント経由で入社してすぐ辞めるとどうなりますか？",
    a: "求職者が手数料や違約金を払う仕組みは法律上想定されていません。企業とエージェントの間では、返戻金制度により手数料の一部が企業に返金される場合があります。例えばジェイエイシーリクルートメントは、入社後一定期間内に自己都合で退職した場合にコンサルティングフィーを一定割合で返金すると有価証券報告書に記載しています。",
  },
  {
    q: "エージェントの担当者から入社後に転職を勧められることはありますか？",
    a: "職業紹介事業者の指針により、紹介により無期雇用で就職した人に対しては、就職した日から2年間、転職の勧奨を行ってはならないとされています。2025年1月1日以降の新規許可・更新では許可条件にもなっています。勧奨を受けた場合は、事業者を管轄する都道府県労働局に相談できます。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "e-Gov法令検索 職業安定法（第5条の4・第32条の3・第32条の13・第32条の16）", url: "https://laws.e-gov.go.jp/law/322AC0000000141" },
  { label: "e-Gov法令検索 職業安定法施行規則（第20条・第24条の5・第24条の8・別表）", url: "https://laws.e-gov.go.jp/law/322M40002000012" },
  { label: "厚生労働省「令和6年度職業紹介事業報告書の集計結果（速報）」（令和8年3月31日公表）", url: "https://www.mhlw.go.jp/content/11600000/001683019.pdf" },
  { label: "厚生労働省「職業紹介事業報告の集計結果」一覧", url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/haken-shoukai/shoukaishukei.html" },
  { label: "厚生労働省「職業紹介事業の業務運営要領」第6 手数料", url: "https://www.mhlw.go.jp/content/11650000/001497513.pdf" },
  { label: "厚生労働省 職業紹介事業者、求人者、労働者の募集を行う者…等が適切に対処するための指針（平成11年労働省告示第141号）", url: "https://www.mhlw.go.jp/web/t_doc?dataId=00005680&dataType=0&pageNo=1" },
  { label: "宮城労働局 職業安定法の改正（平成30年1月1日施行）", url: "https://jsite.mhlw.go.jp/miyagi-roudoukyoku/1/131/13112.html" },
  { label: "厚生労働省 リーフレット「お祝い金…による求職の申込みの勧奨の禁止」（令和3年4月1日施行）", url: "https://www.mhlw.go.jp/content/000965449.pdf" },
  { label: "厚生労働省 職業紹介事業の許可条件の追加（2025年1月1日施行）", url: "https://www.mhlw.go.jp/content/001327688.pdf" },
  { label: "厚生労働省 リーフレット「職業紹介事業者の皆さまへ」（情報提供の義務）", url: "https://www.mhlw.go.jp/content/001094350.pdf" },
  { label: "厚生労働省 リーフレット 令和4年10月1日施行 改正職業安定法", url: "https://www.mhlw.go.jp/content/11600000/000983824.pdf" },
  { label: "厚生労働省 人材サービス総合サイト", url: "https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/" },
  { label: "EDINET ジェイエイシーリクルートメント 第39期 有価証券報告書（2026年3月26日提出・S100XU6Z）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100XU6Z.pdf" },
];

const th = "p-3 text-right";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "転職エージェントの裏事情" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            転職エージェントの裏事情を公的資料で確認｜手数料収入は年9,835億円・1件あたり約103万円と、求職者を守る5つのルール【厚生労働省】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: `約${R6.feeTotalOku.toLocaleString("ja-JP")}億円`, l: "民間の職業紹介の手数料収入（令和6年度・速報）" },
              { v: `約${R6.perPlacementMan}万円`, l: "常用就職1件あたりの手数料" },
              { v: `${((FEE.notified / FEE.total) * 100).toFixed(1)}%`, l: "手数料のうち届出制手数料の割合（当サイト計算）" },
              { v: "2年間", l: "紹介で入社した人への転職勧奨の禁止期間" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            転職エージェントの「裏事情」として語られることの多くは、<strong>収入のほぼすべてが求人企業からの成功報酬であり、求職者が入社して初めて売上になる</strong>という仕組みから説明できます。
            職業安定法により求職者からは原則として手数料を受け取れず、厚生労働省の集計では令和6年度の手数料収入は約{R6.feeTotalOku.toLocaleString("ja-JP")}億円、常用就職1件あたり約{R6.perPlacementMan}万円でした。
            一方で、紹介で入社した人に2年間は転職を勧めてはならない、お祝い金で求職者を集めてはならないなど、求職者を守るルールも定められています。
          </p>
          <p className="text-xs text-text-muted mt-3">
            法令・厚生労働省の資料・有価証券報告書は、いずれも{CHECKED}に原本で内容を確認しました。令和6年度の集計値は厚生労働省が「速報」として公表したものです。
          </p>
        </div>

        <h2>転職エージェントの収益の仕組み</h2>
        <p className="mb-4">
          有料職業紹介事業者が受け取れる手数料は、職業安定法 第32条の3 第1項で、厚生労働省令で定める額の「上限制手数料」と、あらかじめ厚生労働大臣に届け出た手数料表に基づく「届出制手数料」の2種類に限られています。
          上限制手数料の紹介手数料は、支払われた賃金の11%（免税事業者は10.3%、6か月を超えて雇用された場合は6か月分の賃金が上限の基礎）です（職業安定法施行規則 別表）。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">手数料の種類（令和6年度・速報）</th>
                <th className={th}>金額</th>
                <th className="p-3 text-right rounded-tr-lg">割合</th>
              </tr>
            </thead>
            <tbody>
              {[
                { k: "届出制手数料（届け出た手数料表に基づく）", v: FEE.notified },
                { k: "上限制手数料（省令で定める上限内）", v: FEE.capped },
                { k: "求職者から受け取った紹介手数料（芸能家・モデル）", v: FEE.fromJobSeeker },
              ].map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{oku(x.v)}</td>
                  <td className="p-3 text-right whitespace-nowrap">{((x.v / FEE.total) * 100).toFixed(2)}%</td>
                </tr>
              ))}
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy">
                <td className="p-3">手数料の合計</td>
                <td className="p-3 text-right whitespace-nowrap">{oku(FEE.total)}</td>
                <td className="p-3 text-right whitespace-nowrap">100%</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※厚生労働省「令和6年度職業紹介事業報告書の集計結果（速報）」の手数料の内訳（千円単位）から当サイトで億円に換算し、割合を計算しました。合計には求人受付手数料などの他の手数料も含むため、3項目の和は合計と一致しません。
        </p>
        <p className="mb-10">
          手数料のほぼすべてが届出制手数料で、各社が自社の手数料表で率や額を決めています。
          上場企業の例として、ジェイエイシーリクルートメントの有価証券報告書（第39期）は、候補者が入社した時点で求人企業にコンサルティングフィーを請求する「成功報酬方式」と、高額求人の一部で求人受付段階に手数料を請求する「前金（リテーナー）方式」を併用し、入社後一定期間内の自己都合退職ではフィーを一定割合で返金（リファンド）すると記載しています。
          同社の国内人材紹介事業の売上高は416億60百万円で、連結売上高の約9割を占めます（<Link href="/review/jac/" className="text-teal font-bold hover:underline">JAC Recruitmentの評判</Link>）。
        </p>

        <h2>手数料収入の推移（令和2〜6年度）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年度</th>
                <th className={th}>手数料の合計</th>
                <th className="p-3 text-right rounded-tr-lg">前年度比</th>
              </tr>
            </thead>
            <tbody>
              {FEE_TREND.map((x, i) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className="p-3 text-right whitespace-nowrap">{oku(x.v)}</td>
                  <td className="p-3 text-right whitespace-nowrap">{i === 0 ? "—" : `${(((x.v / FEE_TREND[i - 1].v) - 1) * 100).toFixed(1)}%増`}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※厚生労働省「令和6年度職業紹介事業報告書の集計結果（速報）」の手数料合計の年度推移（千円）から当サイトで換算・計算。民営の職業紹介事業全体の値で、転職エージェント以外（医療・介護・家政婦などの紹介）も含みます。
        </p>
        <p className="mb-10">
          手数料の合計は令和2年度から令和6年度の4年間で約{(FEE_TREND[4].v / FEE_TREND[0].v).toFixed(2)}倍になりました。
          令和6年度は、有料職業紹介の常用就職件数が{R6.placements.toLocaleString("ja-JP")}件（前年度比5.3%増）だったのに対し、常用就職1件あたりの手数料は約{R6.perPlacementMan}万円（同10.9%増）と、件数より単価の伸びが大きくなっています。
          有料職業紹介の新規求職申込件数は{R6.applications.toLocaleString("ja-JP")}件で、複数の事業者に登録する人がいるため重複して数えられています。
          事業報告を提出した有料職業紹介事業所{R6.offices.toLocaleString("ja-JP")}か所のうち、就職実績があったのは{R6.officesWithPlacement.toLocaleString("ja-JP")}か所（約{Math.round((R6.officesWithPlacement / R6.offices) * 100)}%）でした。
        </p>

        <h2>求職者を守る5つのルール</h2>
        <div className="space-y-4 mb-10">
          {RULES.map((x, i) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-1">{i + 1}. {x.t}</h3>
              <p className="text-[11px] text-text-muted mb-2">根拠：{x.basis}</p>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

        <h2>仕組みから分かる、エージェントを使うときの注意点</h2>
        <p className="mb-4">
          以下は、上の法令と統計から当サイトが整理した注意点です。個々のエージェントや担当者の対応を示すものではありません。
        </p>
        <ul className="mb-4">
          <li><strong>入社が決まって初めて売上になる</strong>：成功報酬方式では、求職者が入社しないとエージェントの売上になりません。応募や内定承諾を急がされたと感じたときは、返事の期限を自分で確かめ、比較したい求人があれば伝えて構いません。</li>
          <li><strong>手数料は年収に連動することが多い</strong>：上限制手数料は賃金の11%が上限で、届出制手数料も各社の手数料表で決まります。年収の高い求人ほど1件あたりの手数料が大きくなりうる点を踏まえ、紹介の理由を確認すると判断しやすくなります。</li>
          <li><strong>複数の事業者を併用する人が多い</strong>：新規求職申込件数が重複計上されていることからも、複数登録は一般的です。併用の進め方は<Link href="/knowledge/multiple/" className="text-teal font-bold hover:underline">複数利用・掛け持ちのコツ</Link>にまとめています。</li>
        </ul>
        <p className="mb-10">
          エージェントの選び方全般は<Link href="/knowledge/how-to-choose/" className="text-teal font-bold hover:underline">転職エージェントの選び方</Link>、担当者が合わない場合の対処法は<Link href="/knowledge/useless/" className="text-teal font-bold hover:underline">「使えない」と感じたら</Link>を参照してください。
        </p>

        <h2>エージェントの実績と手数料率を自分で確認する方法</h2>
        <p className="mb-4">
          厚生労働省「人材サービス総合サイト」では、許可を受けた職業紹介事業者ごとに、法令で公開が義務づけられた情報を確認できます。
        </p>
        <ol className="mb-4">
          <li>人材サービス総合サイトの「職業紹介事業」の検索で、事業者名または許可番号（例：13-ユ-000000）を入力します。</li>
          <li>事業所の詳細から、就職者数・無期雇用の就職者数・6か月以内の離職者数・離職したか不明な人の数を確認します。</li>
          <li>手数料表と返戻金制度、職種ごとの常用就職1件あたりの平均手数料率を確認します。</li>
        </ol>
        <p className="mb-10">
          就職者数と6か月以内の離職者数の掲載時期は異なり、就職者数は翌年度の4月、離職者数は翌年度の10月〜12月に掲載されます（厚生労働省リーフレット「職業紹介事業者の皆さまへ」）。
          当サイトのエージェント評判ページでは、主要な事業者についてこのデータを掲載しています（例：<Link href="/review/pasona-career/" className="text-teal font-bold hover:underline">パソナキャリアの評判</Link>）。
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
          <li><Link href="/knowledge/how-to-choose/" className="text-teal font-bold hover:underline">転職エージェントの選び方</Link></li>
          <li><Link href="/knowledge/flow/" className="text-teal font-bold hover:underline">転職エージェントの使い方・流れ</Link></li>
          <li><Link href="/knowledge/multiple/" className="text-teal font-bold hover:underline">複数利用・掛け持ちのコツ</Link></li>
          <li><Link href="/knowledge/useless/" className="text-teal font-bold hover:underline">転職エージェントが使えないと感じたら</Link></li>
          <li><Link href="/compare/agent-vs-site/" className="text-teal font-bold hover:underline">転職エージェントと転職サイトの違い</Link></li>
          <li><Link href="/review/jac/" className="text-teal font-bold hover:underline">JAC Recruitmentの評判</Link></li>
          <li><Link href="/knowledge/marubeni-dai2-shinsotsu/" className="text-teal font-bold hover:underline">丸紅に第二新卒で入れるか（公式採用ページで確認）</Link></li>
          <li><Link href="/knowledge/biyoshi-yametai/" className="text-teal font-bold hover:underline">美容師を辞めたいときに確認すること</Link></li>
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
