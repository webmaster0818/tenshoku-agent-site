import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/shorai-sei-shigoto-ranking/" },
  title: "将来性のある仕事ランキング｜就業者の増加率トップ20（国勢調査2015→2020）と2040年に就業者が増える産業【公的統計で確認】",
  description:
    "将来性のある仕事を、国勢調査の職業別就業者数（231職業）、JILPTの2040年までの産業別推計、職業別の有効求人倍率で確認しました。増えた職業・減った職業の上位と、統計を読むときの注意点を掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "将来性のある仕事ランキング｜就業者が増えた職業トップ20を国勢調査で確認",
    description: "ソフトウェア作成者は5年で約1.5倍。医療・福祉と情報通信業は2040年に向けて就業者の増加が見込まれます。",
  },
};

const CHECKED = "2026年12月15日";
const link = "text-teal font-bold hover:underline";
const n = (v: number) => v.toLocaleString("ja-JP");

// 国勢調査 時系列データ 第9表 職業（小分類）別就業者数（15歳以上・男女計）平成27年・令和2年
// [職業, 2015, 2020]
const RATE: [string, number, number][] = [
  ["ソフトウェア作成者", 260230, 389760],
  ["理学療法士，作業療法士", 143490, 202540],
  ["視能訓練士，言語聴覚士", 19210, 26930],
  ["不動産仲介・売買人", 74890, 99270],
  ["その他の経営・金融・保険専門職業従事者", 63810, 82920],
  ["幼稚園教員", 112260, 143310],
  ["他に分類されない専門的職業従事者", 243990, 309100],
  ["営業・販売事務従事者", 695070, 872440],
  ["彫刻家，画家，工芸美術家", 37820, 47320],
  ["他に分類されないサービス職業従事者", 365770, 456590],
  ["保健師", 39530, 49110],
  ["ハウスクリーニング職", 22370, 27760],
  ["公認会計士", 17770, 21850],
  ["歯科衛生士", 106890, 128740],
  ["著述家", 25290, 30130],
  ["その他の情報処理・通信技術者", 176120, 207400],
  ["個人教師（学習指導）", 192040, 226070],
  ["個人教師（スポーツ）", 103060, 120470],
  ["保育士", 542600, 634080],
  ["化学製品検査従事者", 36760, 42810],
];
const COUNT: [string, number, number][] = [
  ["その他の一般事務従事者", 3407430, 3737860],
  ["営業・販売事務従事者", 695070, 872440],
  ["その他の運搬・清掃・包装等従事者", 1006200, 1150210],
  ["ソフトウェア作成者", 260230, 389760],
  ["介護職員（医療・福祉施設等）", 1262250, 1358960],
  ["ビル・建物清掃員", 818170, 910680],
  ["システムコンサルタント・設計者", 564610, 656770],
  ["保育士", 542600, 634080],
  ["他に分類されないサービス職業従事者", 365770, 456590],
  ["看護師（准看護師を含む）", 1300060, 1385950],
];
const DEC: [string, number, number][] = [
  ["その他の営業職業従事者", 1657640, 1407170],
  ["農耕従事者", 1686640, 1452780],
  ["会社役員", 1094760, 913490],
  ["庶務・人事事務員", 1237780, 1057330],
  ["販売店員", 3437750, 3291060],
  ["総合事務員", 2769550, 2639330],
  ["小売店主・店長", 378060, 303970],
  ["飲食物給仕・身の回り世話従事者", 960240, 887020],
  ["自動車運転従事者", 1503760, 1445820],
  ["土木従事者", 514770, 456900],
];
const rate = (a: number, b: number) => (((b - a) / a) * 100).toFixed(1);

// JILPT「2023年度版 労働力需給の推計（速報）」付表3-1 成長実現・労働参加進展シナリオ（万人）
const JILPT = [
  { k: "医療・福祉", y22: 897, y30: 1010, y40: 1106 },
  { k: "情報通信業", y22: 263, y30: 275, y40: 364 },
  { k: "教育・学習支援業", y22: 346, y30: 392, y40: 444 },
  { k: "その他の事業サービス業", y22: 458, y30: 578, y40: 533 },
  { k: "その他のサービス業", y22: 487, y30: 490, y40: 535 },
  { k: "電気機械器具製造業", y22: 137, y30: 140, y40: 178 },
  { k: "卸売・小売業", y22: 1030, y30: 1018, y40: 966 },
  { k: "飲食店・宿泊業", y22: 379, y30: 354, y40: 318 },
  { k: "農林水産業", y22: 204, y30: 168, y40: 134 },
  { k: "鉱業・建設業", y22: 477, y30: 438, y40: 394 },
  { k: "公務・複合サービス・分類不能の産業", y22: 396, y30: 359, y40: 241 },
  { k: "産業計", y22: 6724, y30: 6858, y40: 6734 },
];

// 厚生労働省「一般職業紹介状況」第21表-7 有効求人倍率（パート含む常用）2026年10月（実数）
const RATIO = [
  { k: "建設躯体工事従事者", v: 8.55 },
  { k: "土木作業従事者", v: 6.96 },
  { k: "保安職業従事者", v: 6.85 },
  { k: "建築・土木・測量技術者", v: 5.75 },
  { k: "採掘従事者", v: 4.65 },
  { k: "建設従事者（建設躯体工事従事者を除く）", v: 4.49 },
  { k: "介護サービス職業従事者", v: 3.96 },
  { k: "機械整備・修理従事者", v: 3.87 },
  { k: "家庭生活支援サービス職業従事者", v: 3.42 },
  { k: "医療技術者", v: 3.38 },
];

const faq = [
  {
    q: "将来性のある仕事は何ですか？",
    a: "将来性を直接測る公的統計はありません。当サイトでは、国勢調査で就業者が増えている職業、JILPTの推計で2040年に就業者が増える産業、ハローワークで人手不足が続く職業の3つで確認しました。3つに共通して出てくるのは、IT（ソフトウェア作成者・システムコンサルタント、情報通信業）と、医療・福祉（理学療法士・作業療法士、保育士、介護職員、医療・福祉）です。",
  },
  {
    q: "就業者が最も増えた職業は何ですか？",
    a: `国勢調査（2015年→2020年）で、2015年に1万人以上いた職業のうち増加率が最も高かったのはソフトウェア作成者で、${n(260230)}人から${n(389760)}人へ${rate(260230, 389760)}%増えました。増加数ではその他の一般事務従事者の約33.0万人増が最大です。`,
  },
  {
    q: "2040年に就業者が増えると見込まれる産業は？",
    a: "JILPT「2023年度版 労働力需給の推計」の成長実現・労働参加進展シナリオでは、2022年から2040年に医療・福祉が209万人、情報通信業が101万人、教育・学習支援業が98万人増えると推計されています。成長率が低いシナリオでも、医療・福祉と情報通信業はいずれも増加です。",
  },
  {
    q: "有効求人倍率が高い仕事は将来性がありますか？",
    a: "有効求人倍率は、求職者1人あたりの求人数で、現時点の人手不足の度合いを表します。2026年10月は建設躯体工事従事者8.55倍、土木作業従事者6.96倍などが高く、職業計は1.09倍です。採用されやすさの目安にはなりますが、将来の就業者数の伸びとは別の指標です。",
  },
  {
    q: "減っている仕事はありますか？",
    a: `国勢調査（2015年→2020年）で減少数が最も大きかったのは「その他の営業職業従事者」の約25.0万人減（${rate(1657640, 1407170)}%）で、農耕従事者、会社役員、庶務・人事事務員が続きます。ただし、2020年調査では分類不能の職業が約135.5万人減っており、職業ごとの増減にはこの影響も含まれる点に注意が必要です。`,
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "総務省統計局 国勢調査 時系列データ 第9表 職業（小分類），従業上の地位，男女別就業者数（e-Stat）", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000001086332" },
  { label: "労働政策研究・研修機構（JILPT）「2023年度版 労働力需給の推計（速報）」2024年3月11日", url: "https://www.jil.go.jp/press/documents/20240311.pdf" },
  { label: "JILPT 資料シリーズ No.284「2023年度版 労働力需給の推計」", url: "https://www.jil.go.jp/institute/siryo/2024/documents/0284.pdf" },
  { label: "厚生労働省 一般職業紹介状況 長期時系列表 第21表 職業別労働市場関係指標（e-Stat）", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040533678" },
  { label: "総務省統計局 労働力調査 長期時系列表6 職業別就業者数（e-Stat）", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000012925012" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "将来性のある仕事ランキング" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            将来性のある仕事ランキング｜就業者の増加率トップ20（国勢調査2015→2020）と2040年に就業者が増える産業【公的統計で確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: `+${rate(260230, 389760)}%`, l: "ソフトウェア作成者の就業者数（2015→2020）" },
              { v: `+${rate(143490, 202540)}%`, l: "理学療法士・作業療法士（2015→2020）" },
              { v: "+209万人", l: "医療・福祉の就業者（2022→2040推計）" },
              { v: "+101万人", l: "情報通信業の就業者（2022→2040推計）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            国勢調査の職業別就業者数（231職業）を2015年と2020年で比べると、2015年に1万人以上いた職業で増加率が最も高かったのは<strong>ソフトウェア作成者（+{rate(260230, 389760)}%）</strong>、次いで<strong>理学療法士・作業療法士（+{rate(143490, 202540)}%）</strong>でした。
            労働政策研究・研修機構（JILPT）の推計でも、2040年に向けて就業者が大きく増えると見込まれているのは<strong>医療・福祉</strong>と<strong>情報通信業</strong>です。過去の伸びと将来の推計の両方で、ITと医療・福祉の仕事が上位に入っています。
          </p>
          <p className="text-xs text-text-muted mt-3">
            「将来性」を直接示す公的統計はないため、当サイトでは過去の就業者数の伸び（国勢調査）、将来の就業者数の推計（JILPT）、現在の人手不足の度合い（有効求人倍率）の3つの指標で確認しています。いずれも{CHECKED}に原本の統計表で確認しました。
          </p>
        </div>

        <h2>就業者の増加率ランキング トップ20（2015年→2020年）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">順位</th>
                <th className="p-3 text-left">職業</th>
                <th className="p-3 text-right">2015年</th>
                <th className="p-3 text-right">2020年</th>
                <th className="p-3 text-right rounded-tr-lg">増加率</th>
              </tr>
            </thead>
            <tbody>
              {RATE.map(([k, a, b], i) => (
                <tr key={k} className="border-b border-gray-100">
                  <td className="p-3">{i + 1}</td>
                  <td className="p-3 font-bold text-navy">{k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{n(a)}人</td>
                  <td className="p-3 text-right whitespace-nowrap">{n(b)}人</td>
                  <td className="p-3 text-right whitespace-nowrap">+{rate(a, b)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※総務省統計局「国勢調査 時系列データ」第9表 職業（小分類），従業上の地位（7区分），男女別就業者数（15歳以上・全国・男女計）。両年とも同じ302項目の分類で集計されており、最も細かい231区分を比較しました。増加率＝（2020年−2015年）÷2015年で、当サイトが計算しています。人数の少ない職業で率が大きく振れるのを避けるため、2015年に1万人以上いた職業に限っています。</p>
        <p className="mb-10">
          上位には、ソフトウェア作成者やその他の情報処理・通信技術者などのIT職、理学療法士・作業療法士、視能訓練士・言語聴覚士、保健師、歯科衛生士、保育士、幼稚園教員などの医療・福祉・教育の専門職が多く入っています。いずれも資格や専門知識が必要な職業です。
          一方、「他に分類されない専門的職業従事者」「他に分類されないサービス職業従事者」のように、複数の職業をまとめた区分も入っており、具体的な職業名までは分かりません。
          ITの職業の年収は<Link href="/knowledge/programmer-nenshu/" className={link}>プログラマーの年収</Link>で確認しています。
        </p>

        <h2>就業者の増加数 上位10（2015年→2020年）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職業</th>
                <th className="p-3 text-right">2020年</th>
                <th className="p-3 text-right rounded-tr-lg">増加数（増加率）</th>
              </tr>
            </thead>
            <tbody>
              {COUNT.map(([k, a, b]) => (
                <tr key={k} className="border-b border-gray-100">
                  <td className="p-3 font-bold text-navy">{k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{n(b)}人</td>
                  <td className="p-3 text-right whitespace-nowrap">+{n(b - a)}人（+{rate(a, b)}%）</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※出典・計算方法は上の表と同じです。</p>
        <p className="mb-10">
          人数で見ると、事務・運搬清掃などの大きな職業に加えて、ソフトウェア作成者（+{n(129530)}人）、介護職員（+{n(96710)}人）、システムコンサルタント・設計者（+{n(92160)}人）、保育士（+{n(91480)}人）、看護師（+{n(85890)}人）が上位に入っています。
          ただし、15歳以上の就業者の総数は2015年の{n(58890810)}人から2020年の{n(57673630)}人に減っている一方で、「分類不能の職業」が{n(2993940)}人から{n(1638490)}人へ約135.5万人減っています。調査票で職業が分かる人が増えた分も各職業の増加に含まれている可能性があり、増加数・増加率はその点を考慮して読む必要があります。
        </p>

        <h2>2040年に就業者が増える産業・減る産業（JILPT推計）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">産業</th>
                <th className="p-3 text-right">2022年（実績）</th>
                <th className="p-3 text-right">2030年</th>
                <th className="p-3 text-right">2040年</th>
                <th className="p-3 text-right rounded-tr-lg">2022年との差</th>
              </tr>
            </thead>
            <tbody>
              {JILPT.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3 font-bold text-navy">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{n(x.y22)}万人</td>
                  <td className="p-3 text-right whitespace-nowrap">{n(x.y30)}万人</td>
                  <td className="p-3 text-right whitespace-nowrap">{n(x.y40)}万人</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.y40 - x.y22 > 0 ? "+" : ""}{x.y40 - x.y22}万人</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※労働政策研究・研修機構「2023年度版 労働力需給の推計（速報）」付表3-1 産業別就業者数（成長実現・労働参加進展シナリオ）から主な産業を抜粋。{CHECKED}時点でJILPTの公表一覧に掲載されている最新版です。JILPTの推計は産業別で、職業別の推計はありません。技術進歩による労働需要の減少は推計に織り込まれていません。派遣労働者は「その他の事業サービス業」に含まれます。</p>
        <p className="mb-10">
          経済成長と労働参加が進む前提の推計では、2022年から2040年に医療・福祉が209万人、情報通信業が101万人、教育・学習支援業が98万人増える一方、公務・複合サービス等が155万人、鉱業・建設業が83万人、農林水産業が70万人減ると見込まれています。
          成長率が低い前提（成長率ベースライン・労働参加漸進シナリオ）でも医療・福祉は161万人、情報通信業は77万人の増加、一人当たりゼロ成長・労働参加現状シナリオでも医療・福祉は88万人、情報通信業は33万人の増加です。どの前提でも増えるのは、この2つの産業です。
        </p>

        <h2>有効求人倍率が高い職業 上位10（2026年10月）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">順位</th>
                <th className="p-3 text-left">職業</th>
                <th className="p-3 text-right rounded-tr-lg">有効求人倍率</th>
              </tr>
            </thead>
            <tbody>
              {RATIO.map((x, i) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{i + 1}</td>
                  <td className="p-3 font-bold text-navy">{x.k}</td>
                  <td className="p-3 text-right">{x.v.toFixed(2)}倍</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※厚生労働省「一般職業紹介状況（職業安定業務統計）」長期時系列表 第21表-7 有効求人倍率（パート含む常用・実数・季節調整なし）、2026年10月（{CHECKED}確認）。職業中分類（保安職業従事者は中分類の内訳がないため大分類）で比較しています。職業計は1.09倍です。</p>
        <p className="mb-10">
          有効求人倍率が高いのは建設・土木、保安（警備員など）、介護、機械整備・修理、医療技術者などで、ハローワークでは求職者1人に対して3倍以上の求人がある状態です。一方、一般事務従事者は0.30倍、美術家・デザイナー等は0.15倍で、求人に対して希望者が多い職業です。
          有効求人倍率はハローワークを通じた求人・求職だけの統計で、民間の転職サイトや転職エージェントの求人は含みません。また、建設業はJILPTの推計では就業者が減る産業でもあり、「人手不足が続く」ことと「就業者が増える」ことは別の観点です。
        </p>

        <h2>就業者が減った職業 上位10（2015年→2020年）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職業</th>
                <th className="p-3 text-right">2020年</th>
                <th className="p-3 text-right rounded-tr-lg">減少数（減少率）</th>
              </tr>
            </thead>
            <tbody>
              {DEC.map(([k, a, b]) => (
                <tr key={k} className="border-b border-gray-100">
                  <td className="p-3 font-bold text-navy">{k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{n(b)}人</td>
                  <td className="p-3 text-right whitespace-nowrap">{n(b - a)}人（{rate(a, b)}%）</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※出典・計算方法は増加率ランキングと同じです。</p>
        <p className="mb-10">
          減少数が大きいのは、その他の営業職業従事者、農耕従事者、会社役員、庶務・人事事務員、販売店員、総合事務員などです。労働力調査（大分類・年平均）でも、2020年から2025年に販売従事者は852万人から806万人、農林漁業従事者は209万人から182万人に減り、専門的・技術的職業従事者は1,221万人から1,352万人に増えています。
          減っている職業でも就業者数は数十万〜数百万人規模で、すぐに仕事がなくなるわけではありません。転職先を考える際の目安として、増加・減少の傾向を確認しておくと判断の材料になります。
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
          <li><Link href="/knowledge/programmer-nenshu/" className={link}>プログラマーの年収</Link></li>
          <li><Link href="/knowledge/jutaku-eigyo-yametoke/" className={link}>住宅営業はやめとけと言われる理由</Link></li>
          <li><Link href="/knowledge/mikeiken-eigyo-yametoke/" className={link}>未経験で営業はやめとけ？</Link></li>
          <li><Link href="/knowledge/ajinomoto-dai2-shinsotsu/" className={link}>味の素に第二新卒で入れるか</Link></li>
          <li><Link href="/knowledge/tekishoku-shindan/" className={link}>無料の適職診断</Link></li>
          <li><Link href="/knowledge/how-to-choose/" className={link}>転職エージェントの選び方</Link></li>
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
