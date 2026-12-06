import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "エン エージェントの評判は？公開求人10,286件の約63%が東京都・厚労省データの就職者数と離職率を確認【2026年12月】",
  description:
    "エン エージェント（エン株式会社）の公開求人数と勤務地別の件数を公式の求人検索で数えました（10,286件・東京都6,478件）。厚生労働省の人材サービス総合サイトの就職者数（令和6年度2,966人）と、公式が示す離職率3.7%の読み方も解説しています。",
  alternates: { canonical: "/review/en-agent/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "エン エージェントの評判は？公開求人の内訳と就職者数を公式・厚労省データで確認【2026年12月】",
    description: "エン転職を運営するエン株式会社の転職エージェント、エン エージェントを一次情報で確認しています。",
  },
};

const CHECKED = "2026年12月6日";
const link = "text-teal font-bold hover:underline";
const TOTAL = 10286;

// 公式の求人検索（enagent.com/jobs）の勤務地別件数（2026年12月6日取得・主要13都道府県）
const areas = [
  { k: "東京都", v: 6478 },
  { k: "大阪府", v: 989 },
  { k: "愛知県", v: 961 },
  { k: "神奈川県", v: 797 },
  { k: "福岡県", v: 719 },
  { k: "千葉県", v: 436 },
  { k: "埼玉県", v: 406 },
  { k: "北海道", v: 250 },
  { k: "広島県", v: 248 },
  { k: "兵庫県", v: 219 },
  { k: "京都府", v: 208 },
  { k: "宮城県", v: 187 },
  { k: "静岡県", v: 154 },
];
// 厚生労働省 人材サービス総合サイト（許可番号13-ユ-080296・令和8年11月1日現在）無期雇用の就職者と就職後6か月以内の離職
const placed = [
  { y: "令和2年度", v: 2046, l: 76, u: 1089 },
  { y: "令和3年度", v: 2196, l: 99, u: 1297 },
  { y: "令和4年度", v: 2379, l: 76, u: 1090 },
  { y: "令和5年度", v: 2489, l: 74, u: 1197 },
  { y: "令和6年度", v: 2966, l: 76, u: 1377 },
];
const pct = (a: number, b: number) => `${((a / b) * 100).toFixed(1)}%`;
const n = (v: number) => v.toLocaleString("ja-JP");

const faqData = [
  {
    q: "エン エージェントの評判は良いですか、悪いですか？",
    a: "当サイトでは、出典を確認できない口コミの集計は掲載していません。客観的に確認できる事実として、公式の求人検索には2026年12月6日時点で10,286件の公開求人があり、厚生労働省の人材サービス総合サイトでは令和6年度の就職者（無期雇用）は2,966人と公表されています。2026年のオリコン顧客満足度調査では「紹介求人の質」と「30代」で第1位と公式サイトに表示されています。",
  },
  {
    q: "エン エージェントとエン転職の違いは何ですか？",
    a: "公式ヘルプでは、エン エージェントは専任の担当者が付く転職エージェントサービス、エン転職・ミドルの転職は自分で求人を探す転職サイトと説明されています。エン転職・ミドルの転職に登録すると、同時に転職支援サービスにも登録される仕組みで、各サービスは併用できます。",
  },
  {
    q: "エン エージェントの離職率3.7%は本当ですか？",
    a: "公式ヘルプには「入社後6か月以内の離職率3.7%（厚生労働省集計）」と記載されています。人材サービス総合サイトの令和2年度の値（就職者2,046人のうち6か月以内の離職76人）で計算すると3.7%で一致しますが、対象年度は明記されていません。令和6年度は2.6%です。ただし、毎年1,000人以上が「離職が判明せず」とされており、この人数を除いて計算すると4.8〜11.0%になります（当サイト計算）。",
  },
  {
    q: "エン エージェントの利用は無料ですか？",
    a: "無料です。公式サイトに「ご登録・ご利用は完全無料です」と記載されています。報酬は採用した企業が支払う仕組みです。",
  },
  {
    q: "面談はどのような方法ですか？",
    a: "公式サイトでは、面談はオンラインと電話に対応しているとされています。公式ヘルプによると、Web面談はMicrosoft Teamsを使い、時間は30〜60分です。紹介できる求人の用意が難しい場合は、面談の案内ができないことがあるとも記載されています。",
  },
  {
    q: "退会するにはどうすればよいですか？",
    a: "公式ヘルプでは、お問い合わせフォームから退会を申請する方法が案内されています。エン エージェントを退会しても、エン転職やミドルの転職など他のサービスの退会は完了しないため、別に手続きが必要です。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const sources = [
  { label: "エン エージェント 公式サイト（料金・面談・非公開求人・オリコンの表示）", url: "https://enagent.com/" },
  { label: "エン エージェント 求人検索（公開求人数・勤務地別の件数）", url: "https://enagent.com/jobs" },
  { label: "エン エージェント ヘルプ（エン転職との違い）", url: "https://help.enagent.com/hc/ja/articles/43878938292249" },
  { label: "エン エージェント ヘルプ（離職率3.7%の記載）", url: "https://help.enagent.com/hc/ja/articles/14729082359961" },
  { label: "エン エージェント ヘルプ（退会方法）", url: "https://help.enagent.com/hc/ja/articles/43874004636953" },
  { label: "エン株式会社 ニュースリリース「オリコン顧客満足度調査」（2026年1月5日・調査条件）", url: "https://corp.en-japan.com/newsrelease/2026/44252.html" },
  { label: "厚生労働省 人材サービス総合サイト（職業紹介事業の検索で許可番号13-ユ-080296を検索）", url: "https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/GICB101010.do?screenId=GICB101010&action=initDisp" },
  { label: "エン株式会社 有価証券報告書 第26期（2026年6月22日提出・EDINET S100YGWT）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YGWT.pdf" },
  { label: "エン株式会社 2027年3月期 半期報告書", url: "https://corp.en-japan.com/company/ir/27.3_2Q_hankihoukoku.pdf" },
];

const th = "bg-gray-50 text-left px-3 py-2 border-b w-36 whitespace-nowrap";
const td = "px-3 py-2 border-b";
const thc = "p-3 text-right";

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <Breadcrumb items={[{ name: "エージェント一覧", href: "/review/" }, { name: "エン エージェントの評判" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            エン エージェントの評判は？公開求人10,286件の内訳と就職者数を公式・厚労省データで確認【2026年12月】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: `${n(TOTAL)}件`, l: `公開求人数（${CHECKED}）` },
              { v: pct(6478, TOTAL), l: "東京都の求人の割合（当サイト計算）" },
              { v: "2,966人", l: "令和6年度の就職者数（無期雇用・厚労省）" },
              { v: "無料", l: "求職者の利用料（公式サイト）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            エン エージェントは、求人サイト「エン転職」を運営するエン株式会社（2025年10月にエン・ジャパン株式会社から社名変更）の<strong>無料の転職エージェント</strong>です。公式サイトでは「経験を活かす転職に強い」とし、30代・40代の転職支援を前面に出しています。
            公式の求人検索には{CHECKED}時点で{n(TOTAL)}件の公開求人があり、<strong>東京都が6,478件（{pct(6478, TOTAL)}）</strong>を占めました。非公開求人は「約1万5千件」と案内されています。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            厚生労働省の人材サービス総合サイトでは、無期雇用の就職者は令和2年度の2,046人から令和6年度の2,966人に増えています。公式が示す「入社後6か月以内の離職率3.7%」は令和2年度の値と一致しますが、離職したかどうかが分からない人が毎年1,000人以上いるため、数字は目安として見る必要があります。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に公式サイト・公式ヘルプ・厚生労働省 人材サービス総合サイト・EDINETで確認した内容です。当サイトでは口コミ・評価点の創作や、出典のない体験談の掲載はしていません。
          </p>
        </div>

        <h2>エン エージェントの基本データ【{CHECKED}確認】</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className={th}>運営会社</th><td className={td}>エン株式会社（旧 エン・ジャパン株式会社・2025年10月1日に社名変更・東京都新宿区）</td></tr>
              <tr><th className={th}>許可番号</th><td className={td}>有料職業紹介事業 13-ユ-080296（平成12年11月1日許可・取扱職種 全職種。人材サービス総合サイトで照合）</td></tr>
              <tr><th className={th}>対象</th><td className={td}>公式サイトでは「経験を活かす転職に強い」「30代・40代からの転職」を案内。領域はIT・Web、コンサルティングファーム、経営管理・管理部門、営業、技術系</td></tr>
              <tr><th className={th}>利用料</th><td className={td}>無料（公式サイト）</td></tr>
              <tr><th className={th}>面談</th><td className={td}>オンライン（Microsoft Teams）・電話。30〜60分（公式サイト・ヘルプ）</td></tr>
              <tr><th className={th}>非公開求人</th><td className={td}>「約1万5千件」（公式サイトのFAQ）</td></tr>
              <tr><th className={th}>対象外</th><td className={td}>海外在住の方（職業安定法の定めによる・公式ヘルプ）</td></tr>
              <tr><th className={th}>問い合わせ</th><td className={td}>Webフォーム・メールのみ（平日9時〜17時・電話窓口なし）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          公式サイトに表示されている「2026年 オリコン顧客満足度®調査 転職エージェント 紹介求人の質／30代 第1位」は、株式会社oricon MEが過去5年以内に人材紹介会社を利用して転職した、決定時の年収600万円未満の3,432人を対象に行った調査です（調査期間は2023〜2025年の3回分・18社が対象。エン株式会社のリリースで確認）。
        </p>

        <h2>公開求人の勤務地別の件数</h2>
        <p>公式の求人検索で勤務地を指定した件数です（{CHECKED}取得・求人の多い主要13都道府県）。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">勤務地</th>
                <th className={thc}>件数</th>
                <th className="p-3 text-right rounded-tr-lg">公開求人全体に対する割合</th>
              </tr>
            </thead>
            <tbody>
              {areas.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className={thc}>{n(x.v)}件</td>
                  <td className={thc}>{pct(x.v, TOTAL)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※1件の求人に複数の勤務地が設定されている場合があるため、合計は公開求人数と一致しません。「海外」を指定した場合は0件でした。掲載以外の34県は取得していません。</p>
        <p className="mb-10">
          東京都の求人が全体の{pct(6478, TOTAL)}を占め、神奈川県・千葉県・埼玉県を加えた1都3県では{n(6478 + 797 + 436 + 406)}件（{pct(6478 + 797 + 436 + 406, TOTAL)}）です（当サイト計算・重複を含む）。
          大阪府（989件）・愛知県（961件）・福岡県（719件）にも一定数ありますが、そのほかの道県は300件未満でした。首都圏以外で転職を考えている方は、希望する勤務地の件数を求人検索で確認してから登録すると判断しやすくなります。
        </p>

        <h2>就職者数と入社後6か月以内の離職（厚生労働省 人材サービス総合サイト）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">情報登録年度</th>
                <th className={thc}>就職者（無期）</th>
                <th className={thc}>6か月以内の離職</th>
                <th className={thc}>離職が判明せず</th>
                <th className={thc}>離職率A</th>
                <th className="p-3 text-right rounded-tr-lg">離職率B</th>
              </tr>
            </thead>
            <tbody>
              {placed.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className={thc}>{n(x.v)}人</td>
                  <td className={thc}>{x.l}人</td>
                  <td className={thc}>{n(x.u)}人</td>
                  <td className={thc}>{pct(x.l, x.v)}</td>
                  <td className={thc}>{pct(x.l, x.v - x.u)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※人材サービス総合サイトの許可番号13-ユ-080296の情報（令和8年11月1日現在）。エン株式会社の職業紹介事業全体の集計で、エン エージェントだけの数値とは限りません。令和7年度は就職者2,383人で、離職の人数は公表されていません。離職率A＝6か月以内の離職÷就職者、離職率B＝6か月以内の離職÷（就職者－離職が判明せず）で、いずれも当サイト計算です。</p>
        <p className="mb-10">
          公式ヘルプの「離職率3.7%」は、令和2年度の離職率Aと一致します。最新の令和6年度の離職率Aは2.6%で、さらに低くなっています。
          一方、就職者のうち毎年4〜6割程度が「離職が判明せず」とされています。離職したかどうかを把握できた人だけで計算した離職率Bは4.8〜11.0%で、計算方法によって見え方が変わる点に注意が必要です。
          なお、就職者数は令和6年度に2,966人と令和2年度の約1.45倍に増えました（当サイト計算）。
        </p>

        <h2>業績から見た人材紹介事業の状況</h2>
        <p className="mb-10">
          エン株式会社の有価証券報告書（2026年3月期）では、エン エージェントと外資系向けのen world（エンワールド・ジャパン）を合わせた「エージェント」の売上高が108億52百万円（前年比9.4%増）、営業損益が16億28百万円の利益で、「エンエージェントにおいては高年収帯での決定が増加」と説明されています。
          2026年9月中間期の半期報告書でも、同区分の売上高は60億91百万円（前年同期比12.2%増）でした。エン エージェント単体の売上高や成約数は開示されていません。
        </p>

        <h2>エン エージェントが向いている人・ほかのサービスも検討したい人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">向いている人</h3>
            <ul className="list-disc pl-5 text-sm space-y-1">
              <li>首都圏で、これまでの経験を活かして転職したい30代・40代の方</li>
              <li>IT・Web、管理部門、営業、コンサルティングファームを希望する方</li>
              <li>エン転職と並行して、担当者の支援も受けたい方</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">ほかのサービスも検討したい人</h3>
            <ul className="list-disc pl-5 text-sm space-y-1">
              <li>自分で求人を探して応募したい方 →<Link href="/review/en-tenshoku/" className="text-teal underline">エン転職</Link></li>
              <li>首都圏以外も含めて幅広く探したい方 →<Link href="/review/recruit-agent/" className="text-teal underline">リクルートエージェント</Link></li>
              <li>製造業・メーカーの技術職の方 →<Link href="/review/meitec-next/" className="text-teal underline">メイテックネクスト</Link></li>
            </ul>
          </div>
        </div>

        <h2>エン エージェント よくある質問</h2>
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
          エン エージェントは、エン株式会社が運営する無料の転職エージェントで、公開求人は10,286件（{CHECKED}）、その約63%が東京都の求人です。
          厚生労働省の公表では就職者数が増えており、公式が示す離職率3.7%も公表値と一致しますが、離職が判明しない人が多い点も含めて理解したうえで、他のエージェントと比べて利用を判断するとよいでしょう。
        </p>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/review/en-tenshoku/" className={link}>エン転職の評判</Link></li>
          <li><Link href="/review/ambi/" className={link}>AMBIの評判</Link></li>
          <li><Link href="/review/meitec-next/" className={link}>メイテックネクストの評判</Link></li>
          <li><Link href="/knowledge/bizreach-dai2-shinsotsu/" className={link}>ビズリーチは第二新卒でも使えるか</Link></li>
          <li><Link href="/knowledge/telework-demerit/" className={link}>テレワークのデメリット（転職時の確認項目）</Link></li>
          <li><Link href="/review/" className={link}>転職エージェント一覧</Link></li>
        </ul>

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
