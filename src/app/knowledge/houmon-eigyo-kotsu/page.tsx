import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/houmon-eigyo-kotsu/" },
  title: "訪問営業のコツ｜特定商取引法で最初に伝える3項目・断られた後の再勧誘禁止と相談件数7.8万件【消費者庁・国民生活センター】",
  description:
    "訪問営業のコツを、特定商取引法の訪問販売の規定と消費者庁・国民生活センターの公表データで整理しました。訪問時に最初に伝える3項目、断られた後の再勧誘の禁止、書面とクーリング・オフ、営業職の給与を掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "訪問営業のコツ｜特定商取引法のルールと相談件数【消費者庁】",
    description: "訪問営業で守るべき法律上のルールと、相談件数・行政処分の実態を公的資料で確認しています。",
  },
};

const CHECKED = "2026年12月3日";

// 国民生活センター「2025年度 全国の消費生活相談の状況」（2026年8月5日公表）表3 販売購入形態別 訪問販売の相談件数
const PIO = [
  { y: "2016年度", v: 80990 },
  { y: "2018年度", v: 77118 },
  { y: "2020年度", v: 75978 },
  { y: "2022年度", v: 70053 },
  { y: "2023年度", v: 75082 },
  { y: "2024年度", v: 79592 },
  { y: "2025年度", v: 78392 },
];
// 同 表10 訪問販売の商品・役務別 上位5（2025年度）
const PIO_TOP = [
  { k: "修理サービス", v: 8885 },
  { k: "他の役務サービス", v: 6024 },
  { k: "電気設備", v: 4143 },
  { k: "新聞", v: 3753 },
  { k: "電気", v: 3743 },
];
// 消費者庁「特定商取引法違反に基づく処分件数の推移（令和8年4月1日現在）」訪問販売（国・都道府県の合計）
const SHOBUN = [
  { y: "令和3年度", v: 50, all: 81 },
  { y: "令和4年度", v: 63, all: 94 },
  { y: "令和5年度", v: 76, all: 132 },
  { y: "令和6年度", v: 66, all: 116 },
  { y: "令和7年度", v: 35, all: 80 },
];

// 厚生労働省「令和7年 賃金構造基本統計調査」職種 第1表（企業規模10人以上・男女計）
const WAGE = [
  { k: "その他の営業職業従事者", age: 42.4, tenure: 13.6, s: 399.0, b: 1493.8 },
  { k: "機械器具・通信・システム営業職業従事者（自動車を除く）", age: 42.2, tenure: 13.7, s: 387.9, b: 1486.8 },
  { k: "金融営業職業従事者", age: 37.1, tenure: 12.2, s: 374.9, b: 1641.8 },
  { k: "自動車営業職業従事者", age: 39.9, tenure: 14.8, s: 347.1, b: 1268.3 },
  { k: "保険営業職業従事者", age: 46.8, tenure: 10.8, s: 392.0, b: 680.3 },
];
const annual = (s: number, b: number) => `約${((s * 12 + b) / 10).toFixed(1)}万円`;

const faq = [
  {
    q: "訪問営業で最初に何を伝えればよいですか？",
    a: "特定商取引法第3条は、訪問販売をするときは勧誘に先立って、事業者の氏名または名称、売買契約などの締結について勧誘をする目的であること、商品・権利・役務の種類の3つを明らかにしなければならないと定めています。「点検に来ました」などと目的を伏せて訪問することは、この規定に反するおそれがあります。",
  },
  {
    q: "一度断られたお客様に、もう一度訪問してもよいですか？",
    a: "特定商取引法第3条の2第2項は、契約を締結しない旨の意思を表示した人に対する勧誘を禁止しています。消費者庁の特定商取引法ガイドは、その場で勧誘を続けることも、日を改めて勧誘することも禁止されるとしています。消費者庁の指針では、同じ会社の別の担当者が勧誘することも禁止の対象です。",
  },
  {
    q: "玄関に「訪問販売お断り」のステッカーがある家に訪問してもよいですか？",
    a: "消費者庁の指針は、「訪問販売お断り」とだけ記載された張り紙は、何を拒絶しているのか不明瞭なため、特定商取引法の「契約を締結しない旨の意思」の表示には当たらないとしています。ただし大阪府消費者保護条例のように、ステッカーの掲示を拒絶の意思表示とみなし、勧誘を禁止している自治体もあります。訪問する地域の条例を確認してください。",
  },
  {
    q: "訪問営業の仕事の年収はどのくらいですか？",
    a: `賃金構造基本統計調査には「訪問営業」という区分はありません。令和7年の調査で、営業職のうち最も人数の多い「その他の営業職業従事者」は、平均年齢${WAGE[0].age}歳、所定内給与額が月${WAGE[0].s}千円、年間賞与が${WAGE[0].b.toLocaleString("ja-JP")}千円で、年収の目安は${annual(WAGE[0].s, WAGE[0].b)}です（残業代を含まない当サイト計算）。歩合給の割合が大きい会社では、個人差が大きくなります。`,
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "e-Gov法令検索 特定商取引に関する法律（昭和51年法律第57号）", url: "https://laws.e-gov.go.jp/law/351AC0000000057" },
  { label: "消費者庁 特定商取引法ガイド 訪問販売", url: "https://www.no-trouble.caa.go.jp/what/doortodoorsales/" },
  { label: "消費者庁 再勧誘禁止規定に関する指針（別添3）", url: "https://www.no-trouble.caa.go.jp/pdf/20230421la02_03.pdf" },
  { label: "消費者庁 特定商取引法違反に基づく処分件数の推移（令和8年4月1日現在）", url: "https://www.no-trouble.caa.go.jp/pdf/20260401ac01.pdf" },
  { label: "国民生活センター 2025年度 全国の消費生活相談の状況（2026年8月5日公表）", url: "https://www.kokusen.go.jp/pdf/n-20260805_1.pdf" },
  { label: "大阪府 よくあるご質問「訪問販売お断り」ステッカーについて", url: "https://www.pref.osaka.lg.jp/faq/o070120/faq_000093.html" },
  { label: "e-Stat 令和7年賃金構造基本統計調査 職種（小分類）第1表", url: "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421116&fileKind=4" },
];

const th = "p-3 text-right";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "訪問営業のコツ" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            訪問営業のコツ｜特定商取引法で最初に伝える3項目・断られた後の再勧誘禁止と相談件数7.8万件【消費者庁・国民生活センター】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "3項目", l: "勧誘の前に伝える事項（事業者名・勧誘目的・商品の種類）" },
              { v: "8日間", l: "クーリング・オフの期間（書面の受領日から）" },
              { v: "78,392件", l: "訪問販売に関する消費生活相談（2025年度）" },
              { v: `${SHOBUN[4].v}件`, l: "訪問販売への行政処分（令和7年度・国と都道府県）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            個人宅への訪問営業で成果を上げ続けるためには、<strong>話し方の工夫より先に、特定商取引法の訪問販売のルール（最初に名乗って目的を伝える・断られたら再勧誘しない・書面を渡す）を守ることが前提</strong>です。
            国民生活センターに寄せられた訪問販売の相談は2025年度に78,392件あり、70歳以上が41.5%を占めます。
            消費者庁と都道府県は令和7年度に訪問販売で{SHOBUN[4].v}件の行政処分を行っており、ルール違反は業務停止命令などにつながります。
          </p>
          <p className="text-xs text-text-muted mt-3">
            特定商取引法の条文・消費者庁の資料・国民生活センターと厚生労働省の公表値は、いずれも{CHECKED}に公表元で確認しました。
          </p>
        </div>

        <h2>訪問営業で守るべき特定商取引法のルール</h2>
        <p className="mb-4">
          特定商取引法は、営業所以外の場所（自宅など）で契約を結ぶ取引を「訪問販売」として規制しています（第2条）。個人宅への訪問営業の多くはこれに当たり、事業者向けの取引など一部は適用除外です（第26条）。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">場面</th>
                <th className="p-3 text-left">守ること</th>
                <th className="p-3 text-left rounded-tr-lg">条文</th>
              </tr>
            </thead>
            <tbody>
              {[
                { k: "訪問した最初", d: "勧誘の前に、事業者の氏名（名称）・契約の勧誘が目的であること・商品やサービスの種類を伝える", c: "第3条" },
                { k: "話を始める前", d: "相手が勧誘を受ける意思があるかを確かめるよう努める", c: "第3条の2第1項" },
                { k: "断られたとき", d: "契約しない意思を示した人に、その場でも後日でも勧誘しない", c: "第3条の2第2項" },
                { k: "説明するとき", d: "性能・価格・支払・解約などについて事実と違うことを言わない、重要な事実を故意に隠さない、威迫して困惑させない", c: "第6条" },
                { k: "申込みを受けたとき", d: "直ちに申込書面を渡す（契約時には契約書面を遅滞なく渡す）", c: "第4条・第5条" },
                { k: "契約の後", d: "書面の受領日から8日間はクーリング・オフができることを書面に記載し、申出があれば損害賠償を求めずに応じる", c: "第9条" },
                { k: "量が多いとき", d: "日常生活で通常必要とされる量を著しく超える契約は、1年以内なら解除される場合がある", c: "第9条の2" },
              ].map((x) => (
                <tr key={x.k} className="border-b border-gray-100 align-top">
                  <td className="p-3 font-bold whitespace-nowrap">{x.k}</td>
                  <td className="p-3">{x.d}</td>
                  <td className="p-3 whitespace-nowrap">{x.c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※特定商取引に関する法律（e-Gov法令検索・令和8年8月12日施行の版）と消費者庁「特定商取引法ガイド」をもとに当サイトで要約しています。条文の正確な内容は原文で確認してください。
        </p>
        <p className="mb-10">
          消費者庁の特定商取引法ガイドによると、契約書面には担当者の氏名や商品の型式・数量も記載する必要があり、クーリング・オフの事項は赤枠の中に赤字で、8ポイント以上の大きさの文字で記載します。
          使用した消耗品（健康食品・化粧品など）や、総額3,000円未満の現金取引はクーリング・オフの対象外です。
          違反した事業者には、指示（第7条）、最長2年の業務停止命令（第8条）、役員や従業員への業務禁止命令（第8条の2）が出されることがあり、不実告知や威迫（第6条違反）には3年以下の拘禁刑または300万円以下の罰金（第70条）が定められています。
        </p>

        <h2>断られたときの扱い：「いりません」で再勧誘は禁止</h2>
        <p className="mb-10">
          消費者庁の再勧誘禁止規定に関する指針は、「いりません」「結構です」などの明示的な拒絶は、契約を締結しない旨の意思表示に当たるとしています。
          「浄水器はいりません」と言われた場合は、その種類の商品全般の勧誘が禁止され、同じ事業者の別の担当者が勧誘することも認められません。
          一方、玄関に「訪問販売お断り」とだけ書かれた張り紙は、何を拒絶しているのかが不明瞭なため、特定商取引法上の意思表示には当たらないとされています。
          ただし大阪府は、府の消費者保護条例で、ステッカーの掲示を拒絶の意思表示とみなし、勧誘を禁止しています。訪問する地域の条例も確認しておくことが、トラブルを防ぐうえで欠かせません。
        </p>

        <h2>訪問販売の相談件数と行政処分</h2>
        <div className="grid sm:grid-cols-2 gap-6 mb-4">
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="p-3 text-left rounded-tl-lg">年度</th>
                  <th className="p-3 text-right rounded-tr-lg">訪問販売の相談件数</th>
                </tr>
              </thead>
              <tbody>
                {PIO.map((x) => (
                  <tr key={x.y} className="border-b border-gray-100">
                    <td className="p-3">{x.y}</td>
                    <td className="p-3 text-right whitespace-nowrap">{x.v.toLocaleString("ja-JP")}件</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="p-3 text-left rounded-tl-lg">年度</th>
                  <th className={th}>訪問販売の処分</th>
                  <th className="p-3 text-right rounded-tr-lg">全取引類型</th>
                </tr>
              </thead>
              <tbody>
                {SHOBUN.map((x) => (
                  <tr key={x.y} className="border-b border-gray-100">
                    <td className="p-3">{x.y}</td>
                    <td className="p-3 text-right whitespace-nowrap">{x.v}件</td>
                    <td className="p-3 text-right whitespace-nowrap">{x.all}件</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※左：国民生活センター「2025年度 全国の消費生活相談の状況」表3（PIO-NET・2026年5月末までの登録分）。訪問販売には家庭訪販・アポイントメントセールス・キャッチセールスなどを含みます。2024年度の値は最新の公表で修正された値です。右：消費者庁「特定商取引法違反に基づく処分件数の推移（令和8年4月1日現在）」。国と都道府県の合計で、指示・業務停止命令・業務禁止命令をそれぞれ1件と数えるため、事業者数とは一致しません。
        </p>
        <p className="mb-4">
          訪問販売の相談は年7万〜8万件台で推移しており、2025年度は全相談1,006,377件の7.8%でした。相談の内容（複数回答）は「契約・解約」が78.0%、「販売方法」が77.2%で、勧誘の仕方そのものが問題になっている相談が多いことがわかります。
          商品・役務別では次の5つが上位です。
        </p>
        <ul className="mb-10">
          {PIO_TOP.map((x, i) => (
            <li key={x.k}>{i + 1}位：{x.k}（{x.v.toLocaleString("ja-JP")}件）</li>
          ))}
        </ul>

        <h2>訪問営業で信頼を得るための確認事項</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "インターホン越しの第一声で名乗って目的を伝える", d: "事業者名・営業の訪問であること・扱う商品を最初に伝えることは第3条の義務です。目的を伏せて話を始めると、話を聞いた後に不信感を持たれやすく、行政処分の対象にもなりえます。" },
            { t: "断られたら、その場で引き上げて記録する", d: "断られた家を記録し、自分も同僚も再訪問しない仕組みを作ることが、再勧誘禁止（第3条の2第2項）を守るうえで有効です。会社に訪問先の管理方法を確認しておきます。" },
            { t: "説明は書面と同じ内容にそろえる", d: "口頭で伝えた価格・工期・解約条件が書面と違うと、不実告知（第6条）を疑われます。説明に使う資料と契約書面の記載をそろえておくと、後からの行き違いを防げます。" },
            { t: "高齢のお客様には家族の同席を提案する", d: "訪問販売の相談の41.5%は70歳以上です。高齢のお客様との契約では、家族が同席できる日に改めて説明するなど、後から解約やトラブルにならない進め方を選ぶことが信頼につながります。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

        <h2>営業職の給与（賃金構造基本統計調査）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職種</th>
                <th className={th}>平均年齢</th>
                <th className={th}>所定内給与額（月）</th>
                <th className={th}>年間賞与</th>
                <th className="p-3 text-right rounded-tr-lg">年収の目安</th>
              </tr>
            </thead>
            <tbody>
              {WAGE.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.age.toFixed(1)}歳</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.s.toFixed(1)}千円</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.b.toLocaleString("ja-JP", { minimumFractionDigits: 1 })}千円</td>
                  <td className="p-3 text-right whitespace-nowrap">{annual(x.s, x.b)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※厚生労働省「令和7年 賃金構造基本統計調査」職種（小分類）第1表（一般労働者・民営事業所・企業規模10人以上・男女計）。年収の目安は「所定内給与額×12＋年間賞与その他特別給与額」で当サイトが計算したもので、残業代は含みません。訪問営業だけの区分はなく、法人営業・店頭営業も含みます。
        </p>
        <p className="mb-10">
          保険営業職業従事者は所定内給与額が月{WAGE[4].s}千円で他の営業職と大きく変わりませんが、年間賞与が{WAGE[4].b}千円と少なく、年収の目安は{annual(WAGE[4].s, WAGE[4].b)}です。
          訪問営業の求人は歩合給の比率が会社によって大きく異なるため、応募前に固定給と歩合給の内訳、訪問件数の目標を確認することをおすすめします。
          営業職の転職では<Link href="/review/hape-agent/" className="text-teal font-bold hover:underline">営業職特化の転職エージェント</Link>を使う方法もあります。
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
          <li><Link href="/knowledge/seiho-lady-nenshu/" className="text-teal font-bold hover:underline">生保レディの年収</Link></li>
          <li><Link href="/review/hape-agent/" className="text-teal font-bold hover:underline">hape Agentの評判（営業職特化）</Link></li>
          <li><Link href="/knowledge/ginkoin-tenshokusaki/" className="text-teal font-bold hover:underline">銀行員の転職先</Link></li>
          <li><Link href="/knowledge/shigoto-hosareru/" className="text-teal font-bold hover:underline">仕事を干されたときに確認すること</Link></li>
          <li><Link href="/knowledge/it-kigyo-miwakekata/" className="text-teal font-bold hover:underline">入ってはいけないIT企業の見分け方</Link></li>
          <li><Link href="/review/massmedian/" className="text-teal font-bold hover:underline">マスメディアンの評判（広告・Web業界の営業職も扱う転職エージェント）</Link></li>
          <li><Link href="/knowledge/shigoto-muitenai/" className="text-teal font-bold hover:underline">仕事が向いていないと感じたとき</Link></li>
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
