import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "メイテックネクストの評判は？求人10,902件の分野・地域別内訳と就職者数の推移を公式・厚労省データで確認【2026年12月】",
  description:
    "メイテックネクストの求人数・対象分野・地域別の件数を公式の求人検索で数えました（10,902件・関東6,776件・東海1,986件）。厚生労働省の人材サービス総合サイトの就職者数（令和7年度636人）や親会社の有価証券報告書の数値もあわせて掲載しています。",
  alternates: { canonical: "/review/meitec-next/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "メイテックネクストの評判は？求人の内訳と就職者数を公式・厚労省データで確認【2026年12月】",
    description: "製造業・メーカー・ITのエンジニアに特化した転職エージェント、メイテックネクストを一次情報で確認しています。",
  },
};

const CHECKED = "2026年12月6日";
const link = "text-teal font-bold hover:underline";
const TOTAL = 10902;

// 公式の求人検索（m-next.jp/job/s/）の件数（2026年12月6日取得）
const fields = [
  { k: "IT", v: 3926 },
  { k: "機械メカトロ", v: 2671 },
  { k: "電気・電子・半導体", v: 1571 },
  { k: "組み込みソフト", v: 982 },
  { k: "化学・素材", v: 889 },
];
const areas = [
  { k: "関東", v: 6776, d: "東京都4,075件・神奈川県1,728件" },
  { k: "東海", v: 1986, d: "愛知県1,259件" },
  { k: "関西", v: 1593, d: "大阪府741件・兵庫県522件" },
  { k: "九州・沖縄", v: 275, d: "" },
  { k: "北海道・東北", v: 225, d: "" },
  { k: "中国・四国", v: 171, d: "" },
  { k: "上信越・北陸", v: 146, d: "" },
  { k: "海外", v: 9, d: "" },
];
// 厚生労働省 人材サービス総合サイト（許可番号13-ユ-301658・令和8年11月1日現在）就職者（4か月以上・有期及び無期）
const placed = [
  { y: "令和2年度", v: 873, l: 34 },
  { y: "令和3年度", v: 1105, l: 11 },
  { y: "令和4年度", v: 1020, l: 26 },
  { y: "令和5年度", v: 887, l: 12 },
  { y: "令和6年度", v: 799, l: 9 },
  { y: "令和7年度", v: 636, l: null as number | null },
];
const pct = (a: number, b: number) => `${((a / b) * 100).toFixed(1)}%`;
const n = (v: number) => v.toLocaleString("ja-JP");

const faqData = [
  {
    q: "メイテックネクストの評判は良いですか、悪いですか？",
    a: "当サイトでは、出典を確認できない口コミの集計は掲載していません。客観的に確認できる事実として、公式の求人検索には2026年12月6日時点で10,902件が掲載され、厚生労働省の人材サービス総合サイトでは令和7年度の就職者は636人（令和3年度の1,105人から減少）と公表されています。",
  },
  {
    q: "メイテックネクストはどんな人が対象ですか？",
    a: "公式サイトでは「製造業・メーカー・ITのエンジニア転職支援」と案内されています。求人検索の分野は電気・電子・半導体、機械メカトロ、化学・素材、組み込みソフト、ITの5つです。年齢や経験年数の登録条件は公式サイトに明記されていませんが、FAQには「紹介できる求人が無い場合、サービスを提供できない事がある」旨の記載があります。",
  },
  {
    q: "メイテックネクストの利用は無料ですか？",
    a: "無料です。公式FAQに「すべてのサービスは無料です」とあり、職業安定法にもとづく表示でも求職者からの手数料は「一切申し受けません」と記載されています。報酬は転職先の企業が支払う仕組みです。",
  },
  {
    q: "面談は土日やオンラインでも受けられますか？",
    a: "公式FAQでは、土曜日・日曜日・祝日も対応可能で、時間は10時〜20時が標準（都合により最大22時まで）、1回1時間前後が目安とされています。オンラインや電話での相談にも対応しています。",
  },
  {
    q: "退会するにはどうすればよいですか？",
    a: "公式FAQでは、件名に「登録削除希望」と入れ、本文に氏名・生年月日・電話番号を書いて privacy@m-next.jp にメールする方法が案内されています。サービスの利用期限は設けられていません。",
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
  { label: "メイテックネクスト 公式サイト（トップ・年間利用者数の表記）", url: "https://www.m-next.jp/" },
  { label: "メイテックネクスト サービス紹介（求人数・非公開求人・コンサルタントの表記）", url: "https://www.m-next.jp/service/" },
  { label: "メイテックネクスト 求人検索（総件数・分野別・地域別の件数）", url: "https://www.m-next.jp/job/s/" },
  { label: "メイテックネクスト よくある質問（料金・面談・退会）", url: "https://www.m-next.jp/service/faq.html" },
  { label: "メイテックネクスト 会社概要（設立・資本金・拠点・許可番号）", url: "https://www.m-next.jp/company/" },
  { label: "メイテックネクスト 職業安定法に基づく表示（手数料・返戻金）", url: "https://www.m-next.jp/company/license.html" },
  { label: "厚生労働省 人材サービス総合サイト（職業紹介事業の検索で許可番号13-ユ-301658を検索）", url: "https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/GICB101010.do?screenId=GICB101010&action=initDisp" },
  { label: "株式会社メイテックグループホールディングス 有価証券報告書 第53期（EDINET S100YE6X）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YE6X.pdf" },
  { label: "株式会社メイテックグループホールディングス 2027年3月期 第2四半期 決算説明資料（2026年10月29日）", url: "https://data.swcms.net/file/meitecgroup-hd/dam/jcr:41228cf5-216a-4eb0-a2b7-32c84a392c32/140120261028558229.pdf" },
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
      <Breadcrumb items={[{ name: "エージェント一覧", href: "/review/" }, { name: "メイテックネクストの評判" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            メイテックネクストの評判は？求人10,902件の内訳と就職者数の推移を公式・厚労省データで確認【2026年12月】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: `${n(TOTAL)}件`, l: `求人検索の掲載件数（${CHECKED}）` },
              { v: pct(6776, TOTAL), l: "関東の求人の割合（当サイト計算）" },
              { v: "636人", l: "令和7年度の就職者数（厚労省 人材サービス総合サイト）" },
              { v: "無料", l: "求職者の利用料（公式FAQ）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            メイテックネクストは、エンジニア派遣大手のメイテックグループの株式会社メイテックネクスト（2006年7月設立）が運営する、<strong>製造業・メーカー・ITのエンジニアに特化した無料の転職エージェント</strong>です。
            公式の求人検索には{CHECKED}時点で{n(TOTAL)}件が掲載され、分野別ではIT（3,926件）と機械メカトロ（2,671件）、地域別では関東（6,776件・{pct(6776, TOTAL)}）が中心でした。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            一方、厚生労働省の人材サービス総合サイトでは、就職者数は令和3年度の1,105人から令和7年度の636人に減っており、親会社の有価証券報告書でも「紹介決定数の減少」による減収が報告されています。首都圏・東海・関西以外の地域や、エンジニア以外の職種の方は、ほかのサービスとの併用を検討するとよいでしょう。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に公式サイト・厚生労働省 人材サービス総合サイト・EDINETで確認した内容です。当サイトでは口コミ・評価点の創作や、出典のない体験談の掲載はしていません。
          </p>
        </div>

        <h2>メイテックネクストの基本データ【{CHECKED}確認】</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className={th}>運営会社</th><td className={td}>株式会社メイテックネクスト（2006年7月設立・資本金3,000万円・東京都台東区。株式会社メイテックグループホールディングスの100%子会社）</td></tr>
              <tr><th className={th}>許可番号</th><td className={td}>有料職業紹介事業 13-ユ-301658（平成18年10月1日許可・取扱職種 全職種・取扱地域 国内。人材サービス総合サイトで照合）</td></tr>
              <tr><th className={th}>拠点</th><td className={td}>本社（東京都台東区上野）・名古屋支社・関西支社（大阪市北区）</td></tr>
              <tr><th className={th}>対象分野</th><td className={td}>電気・電子・半導体／機械メカトロ／化学・素材／組み込みソフト／IT</td></tr>
              <tr><th className={th}>求人数の表記</th><td className={td}>「求人は常時10,000件以上」「全求人の約80%は、サイトに掲載されていない『非公開求人』」（サービス紹介ページ・表記日の記載なし）</td></tr>
              <tr><th className={th}>コンサルタント</th><td className={td}>「半数以上がメーカーの技術系分野出身」（サービス紹介ページ）。分野別の専門チームと東海・関西・エグゼクティブの担当</td></tr>
              <tr><th className={th}>利用料</th><td className={td}>無料（公式FAQ・職業安定法に基づく表示）</td></tr>
              <tr><th className={th}>面談</th><td className={td}>土日祝も対応・10時〜20時が標準（最大22時）・オンライン・電話も可（公式FAQ）</td></tr>
              <tr><th className={th}>利用期限</th><td className={td}>期限なし（サービス紹介ページ・公式FAQ）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          公式トップには「10,000人 年間のエンジニア利用者数」、会社概要には「21万人を超えるエンジニアの方の転職支援」との記載がありますが、いずれも集計期間や条件は示されていません。年収アップ率・満足度など会社全体の実績値は、公式サイトでは確認できませんでした。
        </p>

        <h2>求人の分野別・地域別の件数</h2>
        <p>公式の求人検索で、分野と地域ごとに絞り込んだ件数です（{CHECKED}取得）。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">分野</th>
                <th className={thc}>件数</th>
                <th className="p-3 text-right rounded-tr-lg">全体に対する割合</th>
              </tr>
            </thead>
            <tbody>
              {fields.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className={thc}>{n(x.v)}件</td>
                  <td className={thc}>{pct(x.v, TOTAL)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">地域</th>
                <th className={thc}>件数</th>
                <th className={thc}>全体に対する割合</th>
                <th className="p-3 text-left rounded-tr-lg">主な都府県</th>
              </tr>
            </thead>
            <tbody>
              {areas.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className={thc}>{n(x.v)}件</td>
                  <td className={thc}>{pct(x.v, TOTAL)}</td>
                  <td className="p-3 text-xs">{x.d}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※1件の求人が複数の分野・地域に掲載される場合や、分野に属さない求人があるため、合計は総件数（10,902件）と一致しません。5分野の合計は10,039件です。</p>
        <p className="mb-10">
          分野別ではITが{pct(3926, TOTAL)}で最も多く、機械メカトロ・電気・電子・半導体を合わせたものづくり系のハード分野は{n(2671 + 1571)}件（{pct(2671 + 1571, TOTAL)}）です（当サイト計算）。
          地域別では関東・東海・関西の3地域で{n(6776 + 1986 + 1593)}件となり、総件数の9割を超えます。一方、九州・沖縄（275件）、北海道・東北（225件）、中国・四国（171件）、上信越・北陸（146件）はそれぞれ300件未満で、地方での転職を考えている方は求人の数を事前に確認しておくと安心です。
        </p>

        <h2>就職者数の推移（厚生労働省 人材サービス総合サイト）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">情報登録年度</th>
                <th className={thc}>就職者数（4か月以上）</th>
                <th className="p-3 text-right rounded-tr-lg">無期雇用で6か月以内に離職した人</th>
              </tr>
            </thead>
            <tbody>
              {placed.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className={thc}>{n(x.v)}人</td>
                  <td className={thc}>{x.l === null ? "－" : `${x.l}人`}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※人材サービス総合サイトの許可番号13-ユ-301658の情報（令和8年11月1日現在）。年度は事業者が情報を登録した年度で、実際に就職した年度とは限りません。令和7年度の離職者数は公表されていません（－）。</p>
        <p className="mb-10">
          就職者数は令和3年度の1,105人をピークに減り、令和7年度は636人で、令和3年度の約58%です（当サイト計算）。
          親会社の有価証券報告書（2026年3月期）でも、エンジニア紹介事業の売上高は前期の14億65百万円から13億20百万円に減り、理由として「紹介決定数の減少」が挙げられています。2026年9月中間期の決算説明資料では、同事業の中間期の売上高が前年同期比26.3%減の4億89百万円でした。
          紹介実績が減っている点は、利用を検討するうえで知っておきたい事実です。ただし、令和6年度に無期雇用で就職し6か月以内に離職した人は9人で、就職者799人に対する割合は約1.1%です（当サイト計算）。
        </p>

        <h2>利用前に確認したい点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li><strong>登録後に審査がある：</strong>利用規約 第3条では、当社所定の審査を行うことがあり、承認した場合にのみ申し込みが完了するとされています。紹介できる求人がない場合はサービスを提供できないことがあると、FAQにも記載されています。</li>
          <li><strong>応募先に渡った情報の扱い：</strong>個人情報の取り扱いでは、応募先企業に提供した情報の開示・訂正・削除の請求は、その企業に直接行う必要があるとされています。</li>
          <li><strong>非公開求人の割合：</strong>「約80%が非公開求人」との表記のため、求人検索の件数だけで判断せず、面談で紹介可能な求人を確認するのが確実です。</li>
        </ul>

        <h2>メイテックネクストが向いている人・ほかのサービスが合う人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">向いている人</h3>
            <ul className="list-disc pl-5 text-sm space-y-1">
              <li>機械・電気・電子・化学・組み込みなど、メーカーの技術職で転職したい方</li>
              <li>首都圏・東海・関西で求人を探す方</li>
              <li>平日は忙しく、土日や夜に面談を受けたい方</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">ほかのサービスも検討したい人</h3>
            <ul className="list-disc pl-5 text-sm space-y-1">
              <li>Web・ゲーム系のITエンジニア →<Link href="/review/geekly/" className="text-teal underline">ギークリー</Link></li>
              <li>職種を限らず幅広く探したい方 →<Link href="/review/recruit-agent/" className="text-teal underline">リクルートエージェント</Link></li>
              <li>関西のメーカーに絞りたい方 →<Link href="/review/ties/" className="text-teal underline">タイズ</Link></li>
              <li>20代で年収の高い求人を探したい方 →<Link href="/knowledge/bizreach-dai2-shinsotsu/" className="text-teal underline">ビズリーチは第二新卒でも使えるか</Link></li>
            </ul>
          </div>
        </div>

        <h2>メイテックネクスト よくある質問</h2>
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
          メイテックネクストは、製造業・メーカー・ITのエンジニアに特化した無料の転職エージェントで、公式の求人検索には10,902件（{CHECKED}）が掲載され、関東・東海・関西の求人が9割以上を占めます。
          厚生労働省の公表では就職者数が減少傾向にあるため、技術職の求人の紹介を受けながら、総合型のエージェントとも比べて判断すると安心です。
        </p>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/review/geekly/" className={link}>ギークリーの評判</Link></li>
          <li><Link href="/review/ties/" className={link}>タイズの評判</Link></li>
          <li><Link href="/review/en-agent/" className={link}>エン エージェントの評判</Link></li>
          <li><Link href="/knowledge/nagano-heikin-nenshu/" className={link}>長野県の平均年収（製造業の業種別の年収）</Link></li>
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
