import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/type/freeter/" },
  title: "フリーターにおすすめの就職エージェント5選｜対象年齢・対応地域・公式の定着率と厚労省の就職者数で比較【2026年12月】",
  description:
    "フリーターから正社員を目指す方向けの就職エージェント5社を、公式サイトの対象年齢・対応地域・実績の条件と、厚生労働省 人材サービス総合サイトの就職者数で比較しました。フリーター数139万人（2025年）や正社員になれた割合の調査も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "フリーターにおすすめの就職エージェント5選｜公式データと厚労省の就職者数で比較",
    description: "ハタラクティブ・UZUZ・ミーツカンパニー就職・就職カレッジ・第二新卒エージェントneoを、公式の条件と公的データで比較しています。",
  },
};

const CHECKED = "2026年12月9日";
const link = "text-teal font-bold hover:underline";

type Svc = {
  name: string;
  op: string;
  license: string;
  target: string;
  area: string;
  data: string;
  review?: string;
  url: string;
};

// 各社の公式サイト（2026年12月9日確認）。掲載順は順位ではなく、下の「状況別の選び方」で使い分けを示しています
const SERVICES: Svc[] = [
  {
    name: "ハタラクティブ",
    op: "レバレジーズ株式会社",
    license: "13-ユ-302698",
    target: "年齢制限は基本的になし（若手の採用を希望する企業が多く、紹介できない場合がある：公式FAQ）",
    area: "カウンセリングはすべてオンライン。求人は北海道・宮城・関東・東海・関西・広島・岡山・福岡など",
    data: "内定率80.6%（2023年12月〜2024年1月に面接した求職者のうち1社以上内定）・入社3か月時点の定着率91.8%（2025年2月〜4月の就職決定者）・カウンセリング実施295,410件（サービス開始〜2026年9月）",
    url: "https://hataractive.jp/",
  },
  {
    name: "UZUZ（ウズウズ）",
    op: "株式会社UZUZ",
    license: "13-ユ-305514",
    target: "20代の新卒・第二新卒・既卒・フリーター",
    area: "新宿本社・大阪・旭川",
    data: "サービス登録者数270,179名・就業サポート人数87,973名（2026年11月時点）",
    review: "/review/uzuz/",
    url: "https://uzuz.jp/",
  },
  {
    name: "ミーツカンパニー就職・転職エージェント（旧：DYM就職）",
    op: "株式会社DYM",
    license: "13-ユ-304089",
    target: "既卒・第二新卒・フリーター・未経験（年齢の上限の記載なし）",
    area: "対応地域の記載なし",
    data: "面談実績70,000人以上（2017年5月〜2026年3月）。内定率・定着率の公表なし",
    review: "/review/dym-shushoku/",
    url: "https://www.meetscompany.jp/career/",
  },
  {
    name: "ジェイック 就職カレッジ",
    op: "株式会社ジェイック",
    license: "13-ユ-010450",
    target: "18〜35歳の方が中心",
    area: "オンライン面談で全国対応",
    data: "入社3か月の定着率92.1%（2023年2月〜7月の入社者）・面接会参加人数42,184名（2005年5月〜2026年4月）。職業紹介優良事業者",
    url: "https://www.jaic-college.jp/",
  },
  {
    name: "第二新卒エージェントneo",
    op: "株式会社ネオキャリア",
    license: "13-ユ-070309",
    target: "20代の第二新卒・高卒・中卒・既卒・フリーター（年齢・利用の特別な制限はなし：公式FAQ）",
    area: "東京・大阪・名古屋・福岡以外は電話・Webでカウンセリング",
    data: "取引企業約10,000社（公式FAQ・時点の記載なし）。内定率・定着率の公表なし",
    review: "/review/daini-agent-neo/",
    url: "https://www.daini-agent.jp/",
  },
];

// 厚生労働省 人材サービス総合サイト（令和8年11月1日現在）。会社全体の数字で、各サービス単独の実績ではありません
const MHLW = [
  { name: "株式会社ジェイック", license: "13-ユ-010450", rows: [{ y: "令和6年度", hire: 3368, quit: 526 }, { y: "令和7年度", hire: 2720, quit: 194 }] },
  { name: "株式会社UZUZ", license: "13-ユ-305514", rows: [{ y: "令和6年度", hire: 1287, quit: 112 }] },
];
const pct = (a: number, b: number) => `${((a / b) * 100).toFixed(1)}%`;

const faq = [
  {
    q: "フリーターでも就職エージェントは無料で使えますか？",
    a: "この記事で紹介している5社は、いずれも公式サイトで無料の登録・相談を案内しています。有料職業紹介の手数料は原則として採用する企業から受け取る仕組みで、5社とも厚生労働省 人材サービス総合サイトの手数料欄は「有」（企業から受け取る手数料）と表示されています。",
  },
  {
    q: "30歳を過ぎたフリーターでも利用できますか？",
    a: "ジェイックの就職カレッジは18〜35歳の方が中心と案内しています。ハタラクティブと第二新卒エージェントneoは年齢制限を設けていませんが、若手向けの求人が多いため紹介できない場合があるとしています。UZUZは20代向けです。年齢で迷う場合は、登録前に公式の対象を確認してください。",
  },
  {
    q: "フリーターは何人くらいいますか？",
    a: "労働政策研究・研修機構（JILPT）が総務省「労働力調査（詳細集計）」をもとに集計した値では、2025年のフリーター（15〜34歳）は139万人です（15〜24歳59万人・25〜34歳80万人）。ピークは2003年の217万人です。",
  },
  {
    q: "フリーターから正社員になれる人はどれくらいいますか？",
    a: "JILPTの「第5回 若者のワークスタイル調査」（2021年・東京都の若者）では、フリーター経験者のうち正社員になろうとした人は68.1%、そのうち実際に正社員になれた人は66.6%でした。東京都の調査である点に注意が必要です。",
  },
  {
    q: "就職Shopはまだ使えますか？",
    a: "就職Shopは2024年12月26日でサービスを終了し、リクルートエージェント内の専門組織で支援を続けると案内されていました（就職Shop公式サイトの告知・Wayback Machineの2024年12月の保存版で確認）。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "ハタラクティブ 公式サイト（実績の注記）・よくある質問・拠点", url: "https://hataractive.jp/" },
  { label: "UZUZ 就職・転職サポート", url: "https://uzuz.jp/service/career-support/" },
  { label: "ミーツカンパニー就職・転職エージェント（旧：DYM就職）", url: "https://www.meetscompany.jp/career/" },
  { label: "ジェイック 就職カレッジ 実績", url: "https://www.jaic-college.jp/sales/service/result/" },
  { label: "第二新卒エージェントneo よくある質問", url: "https://www.daini-agent.jp/faq" },
  { label: "厚生労働省 人材サービス総合サイト（職業紹介事業の就職者数・離職者数）", url: "https://jinzai.hellowork.mhlw.go.jp/" },
  { label: "労働政策研究・研修機構「ユースフル労働統計2026」表4-2 フリーター数", url: "https://www.jil.go.jp/kokunai/statistics/kako/2026/documents/useful2026_04_p40_48.pdf" },
  { label: "労働政策研究・研修機構 労働政策研究報告書No.213（第5回 若者のワークスタイル調査）", url: "https://www.jil.go.jp/institute/reports/2022/documents/0213.pdf" },
  { label: "厚生労働省 令和5年 若年者雇用実態調査", url: "https://www.mhlw.go.jp/toukei/list/4-21c-jyakunenkoyou-r05.html" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "タイプ別", href: "/type/inexperienced/" }, { name: "フリーター向けの就職エージェント" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            フリーターにおすすめの就職エージェント5選｜対象年齢・対応地域・公式の定着率と厚労省の就職者数で比較【2026年12月】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: `${SERVICES.length}社`, l: "フリーターを対象に明記している就職エージェント" },
              { v: "139万人", l: "フリーター数（2025年・15〜34歳・JILPT集計）" },
              { v: "66.6%", l: "正社員を目指したフリーター経験者のうち正社員になれた割合（2021年・東京都）" },
              { v: "無料", l: "登録・相談（5社とも公式サイトで案内）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            フリーターから正社員を目指す場合は、公式サイトで<strong>フリーター・既卒・正社員経験なしの方を対象と明記している就職エージェント</strong>を選ぶのが近道です。
            当サイトでは、対象を明記している5社（ハタラクティブ・UZUZ・ミーツカンパニー就職・ジェイック 就職カレッジ・第二新卒エージェントneo）を、対象年齢・対応地域・公式の実績とその条件で比較しました。
            20代ならUZUZ・第二新卒エージェントneo、30代前半まで視野に入れるならジェイック 就職カレッジ、地方在住でオンラインで相談したい場合はハタラクティブやジェイックが選択肢になります。
          </p>
          <p className="text-xs text-text-muted mt-3">
            各社の公式サイト・厚生労働省 人材サービス総合サイト・JILPTの統計は、いずれも{CHECKED}に確認しました。掲載順は順位ではありません。当サイトでは口コミや評価点の創作は行っていません。
          </p>
        </div>

        <h2>5社の比較表（公式サイトの記載）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">サービス</th>
                <th className="p-3 text-left">対象</th>
                <th className="p-3 text-left">対応地域</th>
                <th className="p-3 text-left rounded-tr-lg">公式の実績（条件）</th>
              </tr>
            </thead>
            <tbody>
              {SERVICES.map((s) => (
                <tr key={s.name} className="border-b border-gray-100 align-top">
                  <td className="p-3 font-bold text-navy">{s.name}<span className="block text-[11px] font-normal text-text-muted">{s.op}（{s.license}）</span></td>
                  <td className="p-3">{s.target}</td>
                  <td className="p-3">{s.area}</td>
                  <td className="p-3">{s.data}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※各社公式サイト（{CHECKED}確認）。許可番号は有料職業紹介事業の許可番号です。実績の数字は各社の集計で、対象期間と定義が社ごとに違うため、横に並べて優劣を比べることはできません。</p>
        <p className="mb-10">
          公式の実績を見るときは、数字の定義に注意してください。たとえば、ハタラクティブの「29万人以上サポート」はカウンセリングの実施件数（295,410件）、ジェイックの「就職支援人数42,184名」は面接会の参加人数で、いずれも就職した人数ではありません。
          定着率も「入社3か月時点」で測っている点は共通していますが、対象期間はハタラクティブが2025年2月〜4月の就職決定者、ジェイックが2023年2月〜7月の入社者と異なります。
        </p>

        <h2>状況別の選び方</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "20代でフリーター歴が短い", d: "UZUZ（20代のフリーター・既卒が対象）と第二新卒エージェントneo（20代特化・フリーター対象）は、対象を20代とはっきり示しています。どちらも無料の登録・相談を案内しています。" },
            { t: "30代前半で正社員を目指す", d: "ジェイック 就職カレッジは18〜35歳の方を中心に支援すると案内しています。ハタラクティブも年齢制限は設けていませんが、若手向けの求人が多いと公式FAQに書かれています。" },
            { t: "地方に住んでいて通えない", d: "ハタラクティブはカウンセリングをすべてオンラインで実施し、ジェイックもオンラインで全国対応としています。第二新卒エージェントneoは東京・大阪・名古屋・福岡以外の方には電話・Webでカウンセリングを行います。" },
            { t: "どこが合うか分からない", d: "2社程度に登録して、紹介される求人の地域・職種と、担当者の説明が自分の希望に合うかを比べるのが確実です。同じ求人に複数のエージェントから応募しないよう、応募先は自分で記録しておきましょう。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

        <h2>厚生労働省のデータで見る就職者数と早期離職</h2>
        <p className="mb-4">
          有料職業紹介事業者は、紹介で就職した人数と、そのうち6か月以内に離職した人数を厚生労働省の人材サービス総合サイトで公表しています。ただし数字は<strong>会社全体の合計</strong>で、レバレジーズ・DYM・ネオキャリアは介護や看護など他の紹介サービスも含むため、フリーター向けサービス単独の実績としては使えません。
          ここでは、会社全体の数字であることを前提に、若手・フリーター向けの紹介が事業の中心であるジェイックとUZUZの数字だけを参考として掲載します。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">事業者</th>
                <th className="p-3 text-left">情報登録年度</th>
                <th className="p-3 text-right">就職者（無期雇用）</th>
                <th className="p-3 text-right">6か月以内の離職者</th>
                <th className="p-3 text-right rounded-tr-lg">離職の割合（当サイト計算）</th>
              </tr>
            </thead>
            <tbody>
              {MHLW.flatMap((m) =>
                m.rows.map((r) => (
                  <tr key={m.name + r.y} className="border-b border-gray-100">
                    <td className="p-3">{m.name}（{m.license}）</td>
                    <td className="p-3">{r.y}</td>
                    <td className="p-3 text-right whitespace-nowrap">{r.hire.toLocaleString("ja-JP")}人</td>
                    <td className="p-3 text-right whitespace-nowrap">{r.quit.toLocaleString("ja-JP")}人</td>
                    <td className="p-3 text-right whitespace-nowrap">{pct(r.quit, r.hire)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※厚生労働省 人材サービス総合サイト（令和8年11月1日現在・{CHECKED}確認）。UZUZの令和7年度は空欄でした。離職の割合は6か月以内の離職者数÷無期雇用の就職者数で当サイトが計算した値です。</p>
        <p className="mb-10">
          ジェイックは令和6年度の15.6%から令和7年度の7.1%へ、6か月以内の離職の割合が下がっています。紹介した人が早く辞めると、多くの場合エージェントは企業に手数料の一部を返すため（5社とも返戻金制度「有」）、早期離職の少なさはエージェントにとっても重要な指標です。
          登録後は、紹介された求人の仕事内容・勤務地・休日を自分で確かめ、入社後のミスマッチを減らすことが大切です。
        </p>

        <h2>フリーターと正社員への移行の統計</h2>
        <p className="mb-4">
          JILPTが総務省「労働力調査（詳細集計）」をもとに集計したフリーター（15〜34歳）は、2025年が139万人（15〜24歳59万人・25〜34歳80万人）で、2003年のピーク217万人からは減っています。年齢以外の条件が同じ35〜44歳は49万人、45〜54歳は52万人です。
        </p>
        <p className="mb-10">
          JILPT「第5回 若者のワークスタイル調査」（2021年・東京都の若者）では、フリーター経験者のうち正社員になろうとした人は68.1%、そのうち正社員になれた人は66.6%（男性72.0%・女性62.3%）でした。
          厚生労働省「令和5年 若年者雇用実態調査」では、正社員以外で働く在学していない若者の35.7%が「正社員として働きたい」と回答し、正社員への転換制度がある事業所は59.9%です。今の勤め先に転換制度があるかを確かめるのも、正社員になる方法の一つです。
          未経験から応募できる求人の探し方は<Link href="/type/inexperienced/" className={link}>未経験向け転職エージェントおすすめ</Link>、20代の転職全般は<Link href="/age/20s/" className={link}>20代におすすめの転職エージェント</Link>にまとめています。
        </p>

        <h2>各社の詳しい情報</h2>
        <ul className="mb-10">
          {SERVICES.map((s) => (
            <li key={s.name}>
              {s.review ? <Link href={s.review} className={link}>{s.name}の評判</Link> : <span className="font-bold text-navy">{s.name}</span>}
              <span className="text-sm text-text-muted">（公式サイト：<a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.url.replace("https://", "")}</a>）</span>
            </li>
          ))}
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
          <li><Link href="/type/second-new-grad/" className={link}>第二新卒におすすめの転職エージェント</Link></li>
          <li><Link href="/type/inexperienced/" className={link}>未経験向け転職エージェントおすすめ</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-itsumade/" className={link}>第二新卒はいつまでか</Link></li>
          <li><Link href="/knowledge/rakuten-dai2-shinsotsu/" className={link}>楽天に第二新卒で入れるか</Link></li>
          <li><Link href="/age/20s/" className={link}>20代におすすめの転職エージェント</Link></li>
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
