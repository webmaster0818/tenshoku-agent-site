import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import A8Cta from "@/components/A8Cta";

export const metadata: Metadata = {
  title: "アクシスコンサルティングの評判・口コミは？みん評11件の内訳と厚労省の就職者数653人【2026年12月】",
  description:
    "アクシスコンサルティング（AXIS Agent）の評判・口コミを、みん評の11件の内訳と厚生労働省のデータで確認しました。2023年以降の投稿は1〜2点が中心で、応募を急かされたという不満があります。就職者数653人、6か月以内の離職、入社決定人数も掲載しています。",
  alternates: { canonical: "/review/axis-consulting/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "アクシスコンサルティングの評判・口コミは？みん評11件の内訳と厚労省の就職者数653人【2026年12月】",
    description: "アクシスコンサルティング株式会社（東証グロース 9344）の転職エージェントを一次情報で確認しています。",
  },
};

const CHECKED = "2026年12月8日";
const REVIEW_CHECKED = "2026年12月24日";

// みん評（minhyo.jp/axis-consulting）の口コミ11件を 2026-12-24 に全件読み、投稿時期で分けたもの
const REVIEWS = [
  { k: "2018〜2019年", c: 6, s: "5点4件・4点2件", d: "履歴書や面接への助言が具体的、キャリアプランに沿った提案があった、内定まで支援が続いた" },
  { k: "2023〜2026年", c: 5, s: "2点2件・1点3件", d: "応募を急かされる、希望と合わない求人を勧められる、求人の紹介がなかった、ケース面接の対策や書類の添削が受けられなかった、連絡が多い" },
];
const link = "text-teal font-bold hover:underline";
const n = (v: number) => v.toLocaleString("ja-JP");

// 厚生労働省 人材サービス総合サイト（許可番号 13-ユ-010759・令和8年11月1日現在の掲載）
const MHLW = [
  { y: "令和2年度", hired: 617, quit: 7 },
  { y: "令和3年度", hired: 466, quit: 3 },
  { y: "令和4年度", hired: 537, quit: 5 },
  { y: "令和5年度", hired: 644, quit: 4 },
  { y: "令和6年度", hired: 661, quit: 11 },
  { y: "令和7年度", hired: 653, quit: 7 },
];
const rate = (q: number, h: number) => `${((q / h) * 100).toFixed(1)}%`;

// 有価証券報告書 第25期（2026年6月期）「各サービスの指標」入社決定人数
const DECIDED = [
  { k: "コンサルファーム向け", a: 419, b: 507 },
  { k: "事業会社向け", a: 161, b: 220 },
  { k: "合計", a: 580, b: 727 },
];

const faqData = [
  {
    q: "アクシスコンサルティングの評判は良いですか、悪いですか？",
    a: "口コミサイト「みん評」では11件の口コミがあり、表示されている評価は5点満点中2.72です（2026年12月24日確認）。2018〜2019年の6件は4〜5点、2023〜2026年の5件は1〜2点で、投稿時期によって評価が分かれています。件数が少ないため、傾向としてご覧ください。また、厚生労働省の人材サービス総合サイトでは、令和7年度の就職者数は653人、そのうち無期雇用で就職後6か月以内に離職した人は7人（当サイト計算で約1.1%）と掲載されています。令和2年度から令和7年度まで、この割合は0.6〜1.7%で推移しています。",
  },
  {
    q: "アクシスコンサルティングはどんな人向けですか？",
    a: "公式サイトでは、強みの領域をコンサルティング業界、PE・VC業界、事業会社のCxOや部長クラスとしています。コンサルティングファームへの転職と、コンサル出身者が事業会社などへ移る「ポストコンサル」の両方を扱っています。有価証券報告書では、2026年6月期の入社決定727人のうち507人がコンサルファーム向けでした。",
  },
  {
    q: "アクシスコンサルティングの利用は無料ですか？",
    a: "無料です。公式サイトのよくある質問に「採用する企業様から、コンサルタントフィーとして手数料をいただいているので、求職者の方には、費用は一切かかりません。」と記載されています。",
  },
  {
    q: "未経験・第二新卒でも相談できますか？",
    a: "公式サイトに年齢や経験の応募条件は明記されていません。未経験からコンサルを目指す人向けのページには「たとえ第二新卒でも、論理的に思考できる方なら活躍の場はあるでしょう」との記載があり、未経験からの転職事例も掲載されています。公式サイトの決定者データでは、24歳以下は3%、25〜29歳は23%でした（集計期間の記載なし）。",
  },
  {
    q: "求人数はどれくらいですか？",
    a: "公式サイトに求人の総数は掲載されていません。公式サイトには「弊社の求人のうち、約78%は非公開求人です。」と記載されています（時点の記載なし）。公開されている求人は一部のみのため、詳しい求人は登録後の面談で紹介を受ける形になります。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
};

const sources = [
  { label: "みん評 アクシスコンサルティングの口コミ・評判（11件・2026年12月24日確認）", url: "https://minhyo.jp/axis-consulting" },
  { label: "アクシスコンサルティング 公式サイト トップページ（非公開求人の割合・キャリアプラン）", url: "https://www.axc.ne.jp/" },
  { label: "アクシスコンサルティング 選ばれる理由（支援実績・支援期間）", url: "https://www.axc.ne.jp/value/" },
  { label: "アクシスコンサルティング よくある質問（料金）", url: "https://www.axc.ne.jp/faq/" },
  { label: "アクシスコンサルティング 転職決定者のデータ", url: "https://www.axc.ne.jp/personnel/" },
  { label: "アクシスコンサルティング 未経験からのコンサル転職", url: "https://www.axc.ne.jp/plan/starter/" },
  { label: "アクシスコンサルティング株式会社 会社概要（許可番号・設立・従業員数）", url: "https://axc-g.co.jp/about/" },
  { label: "EDINET アクシスコンサルティング 第25期 有価証券報告書（S100Z3ZU）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100Z3ZU.pdf" },
  { label: "アクシスコンサルティング 2027年6月期 第1四半期 決算説明資料（2026年11月13日）", url: "https://ssl4.eir-parts.net/doc/9344/tdnet/2917684/00.pdf" },
  { label: "厚生労働省 人材サービス総合サイト 職業紹介事業検索（許可番号 13-ユ-010759 で検索）", url: "https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/GICB101010.do?screenId=GICB101010&action=initDisp" },
];

const th = "bg-gray-50 text-left px-3 py-2 border-b w-36 whitespace-nowrap";
const td = "px-3 py-2 border-b";
const thc = "p-3 text-right";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ name: "エージェント一覧", href: "/review/" }, { name: "アクシスコンサルティングの評判" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            アクシスコンサルティングの評判・口コミは？みん評11件の内訳と厚労省の就職者数653人【2026年12月】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "653人", l: "就職者数（令和7年度・厚生労働省 人材サービス総合サイト）" },
              { v: rate(7, 653), l: "うち無期雇用で6か月以内に離職した割合（当サイト計算）" },
              { v: "727人", l: "入社決定人数（2026年6月期・有価証券報告書）" },
              { v: "無料", l: "求職者の利用料（公式サイトのよくある質問）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            アクシスコンサルティングは、<strong>東証グロース上場のアクシスコンサルティング株式会社（証券コード9344）が運営する、コンサル転職・ポストコンサル転職に強い転職エージェント</strong>です（サービス名 AXIS Agent）。
            厚生労働省の人材サービス総合サイトでは、令和7年度の就職者数が<strong>653人</strong>、無期雇用で就職後6か月以内に離職した人が7人と掲載されており、当サイトで計算した割合は約1.1%です。
            有価証券報告書では、2026年6月期の入社決定人数は727人（前期比25.3%増）でした。
            口コミは「みん評」に11件あり、2018〜2019年の投稿は4〜5点、<strong>2023年以降の投稿は1〜2点</strong>と、時期によって評価が分かれています。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に、公式サイト・会社サイト・有価証券報告書・決算説明資料・厚生労働省の人材サービス総合サイトで確認した内容です（口コミは{REVIEW_CHECKED}に確認）。当サイトでは口コミ・評価点の創作や、出典のない体験談の掲載はしていません。
          </p>
        </div>

        <h2>アクシスコンサルティングの基本データ【{CHECKED}確認】</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className={th}>運営会社</th><td className={td}>アクシスコンサルティング株式会社（東京都千代田区麹町・資本金765百万円・東京本社／大阪オフィス）</td></tr>
              <tr><th className={th}>設立・上場</th><td className={td}>2002年4月設立、2023年に東京証券取引所グロース市場へ上場（証券コード9344）</td></tr>
              <tr><th className={th}>許可</th><td className={td}>有料職業紹介事業 13-ユ-010759（許可年月日 平成14年7月1日）／労働者派遣事業 派13-300539</td></tr>
              <tr><th className={th}>得意な領域</th><td className={td}>コンサルティング業界、PE・VC業界、事業会社のCxO・部長クラス（公式サイト）</td></tr>
              <tr><th className={th}>サービス</th><td className={td}>人材紹介（AXIS Agent）と、フリーコンサルタント向けのスキルシェア（AXIS Solutions）</td></tr>
              <tr><th className={th}>利用料</th><td className={td}>無料（紹介手数料は採用企業が負担）</td></tr>
              <tr><th className={th}>従業員</th><td className={td}>209名（2026年9月現在・会社概要）。提出会社183名・平均年齢35.6歳・平均年間給与8,319千円（2026年6月30日現在・有価証券報告書）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          公式サイトの支援実績は、ページによって「1万人以上の現役コンサルタント、約10万人の転職志望者を支援」（選ばれる理由）と「約3000名の現役コンサルタント、10,000名の転職志望者を支援」（未経験向けページ）の2通りの記載があります。時点が書かれていないため、当サイトでは実績の比較には使っていません。
        </p>

        <A8Cta slug="axis-agent" heading="アクシスコンサルティング（AXIS Agent）の公式サイト" />

        <h2>アクシスコンサルティングの口コミ（みん評11件の内訳）</h2>
        <p>
          口コミサイト「みん評」に掲載されている11件をすべて読み、投稿の時期で分けました。みん評に表示されている評価は5点満点中2.72です（{REVIEW_CHECKED}確認）。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg whitespace-nowrap">投稿時期</th>
                <th className={`${thc} whitespace-nowrap`}>件数</th>
                <th className="p-3 text-left whitespace-nowrap">点数</th>
                <th className="p-3 text-left rounded-tr-lg">主な内容</th>
              </tr>
            </thead>
            <tbody>
              {REVIEWS.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3 whitespace-nowrap">{x.k}</td>
                  <td className={`${thc} whitespace-nowrap`}>{x.c}件</td>
                  <td className="p-3 whitespace-nowrap">{x.s.split("・").map((v) => <span key={v} className="block">{v}</span>)}</td>
                  <td className="p-3">{x.d}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mb-4">
          2023年以降の不満は、担当者の進め方に集まっています。登録する場合は、最初の面談で「応募する社数の上限」「希望しない仕事内容」「連絡してよい時間帯」を伝え、ケース面接の対策を受けられるかを確認しておくと、行き違いを減らせます。担当者と合わないと感じたときは、変更を申し出るか、<Link href="/review/myvision/" className={link}>MyVision</Link>など別のコンサル系エージェントと並行して比べる方法があります。
        </p>
        <p className="text-xs text-text-muted mb-10">
          ※分類は当サイトによるものです。みん評は「サイトの性質上、厳しい声は多くなります」と案内しており、件数も11件と少ないため、サービス全体の評価を示すものではありません。
        </p>

        <h2>厚生労働省のデータで見る就職者数と6か月以内の離職</h2>
        <p>
          有料職業紹介事業者は、職業安定法にもとづき、紹介で就職した人の数と、そのうち無期雇用で6か月以内に離職した人の数を公開することになっています。アクシスコンサルティングの掲載内容は次のとおりです。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">情報登録年度</th>
                <th className={thc}>就職者数</th>
                <th className={thc}>6か月以内の離職者</th>
                <th className="p-3 text-right rounded-tr-lg">離職者の割合（当サイト計算）</th>
              </tr>
            </thead>
            <tbody>
              {MHLW.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className={thc}>{n(x.hired)}人</td>
                  <td className={thc}>{x.quit}人</td>
                  <td className={thc}>{rate(x.quit, x.hired)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※厚生労働省 人材サービス総合サイト（許可番号 13-ユ-010759・令和8年11月1日現在の掲載・{CHECKED}確認）。就職者数は4か月以上の有期雇用と無期雇用の合計で、全年度とも無期雇用の人数と同じです。「離職が判明せず」は全年度0人です。割合は当サイトが計算したもので、厚生労働省が公表している率ではありません。
        </p>
        <p className="mb-10">
          6か月以内の離職者の割合は、6年間を通じて0.6〜1.7%でした（当サイト計算）。同じ方法で計算した<Link href="/review/kotora/" className={link}>コトラ</Link>（令和7年度 約2.0%）と比べても低い水準です。
          なお、厚生労働省の手数料実績率は「情報処理・通信技術者（ソフトウェア開発を除く）」で50.3%（令和7年度）と掲載されています。
        </p>

        <h2>有価証券報告書で見る入社決定人数</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">紹介先</th>
                <th className={thc}>2025年6月期</th>
                <th className={thc}>2026年6月期</th>
                <th className="p-3 text-right rounded-tr-lg">増減率</th>
              </tr>
            </thead>
            <tbody>
              {DECIDED.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className={thc}>{x.a}人</td>
                  <td className={thc}>{x.b}人</td>
                  <td className={thc}>{(((x.b - x.a) / x.a) * 100).toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※アクシスコンサルティング 第25期 有価証券報告書「各サービスの指標」。注記では、入社後一定期間内の自己都合退職で紹介手数料の一部を返金した場合も入社決定数に含めるとされています。厚生労働省の就職者数とは集計の期間・定義が異なります。
        </p>
        <p className="mb-10">
          人材紹介の売上高は4,247百万円（前期比53.4%増）で、有価証券報告書では「平均年収及び平均手数料率は高水準を維持」と説明されています。2026年11月13日の決算説明資料では、2027年6月期 第1四半期の入社決定人数は199人（コンサルファーム向け131人・事業会社向け68人）、人材紹介の平均売上単価は642万円でした。
          事業会社向けの決定が前期比36.6%増と伸びており、コンサル出身者の事業会社への転職（ポストコンサル）の支援が増えていることがうかがえます。
        </p>

        <h2>転職決定者のデータ（公式サイト）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">区分</th>
                <th className="p-3 text-left rounded-tr-lg">公式サイトの記載</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">平均年齢</td><td className="p-3">35歳</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">年齢分布</td><td className="p-3">24歳以下3%／25〜29歳23%／30〜34歳36%／35〜39歳27%／40〜44歳9%／45歳以上2%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">決定年収</td><td className="p-3">300〜499万円13%／500〜699万円36%／700〜999万円29%／1000万円以上22%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">決定業種</td><td className="p-3">コンサルティング42%／IT29%ほか</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">※アクシスコンサルティング 転職決定者のデータ（{CHECKED}確認）。集計期間は記載されていません。</p>

        <h2>アクシスコンサルティングが向いている人・ほかのサービスも検討したい人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">向いている人</h3>
            <ul className="list-disc pl-5 text-sm space-y-1">
              <li>コンサルティングファーム間の転職や、ファームでの昇格を伴う転職を考えている方</li>
              <li>コンサル出身で、事業会社・PEファンド・VCへの転職（ポストコンサル）を考えている方</li>
              <li>すぐの転職ではなく、数年単位でキャリアの相談をしたい方（公式サイトでは平均支援期間を3年以上としています）</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">ほかのサービスも検討したい人</h3>
            <ul className="list-disc pl-5 text-sm space-y-1">
              <li>未経験からコンサルを目指し、比較先を増やしたい方 →<Link href="/review/myvision/" className="text-teal underline">MyVision</Link></li>
              <li>金融・コンサルの求人を幅広く見たい方 →<Link href="/review/kotora/" className="text-teal underline">コトラ</Link></li>
              <li>外資系・管理職の求人も見たい方 →<Link href="/review/jac/" className="text-teal underline">JACリクルートメント</Link></li>
            </ul>
          </div>
        </div>

        <h2>アクシスコンサルティング よくある質問</h2>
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
          アクシスコンサルティングは、東証グロース上場の会社が運営する、コンサル転職・ポストコンサル転職向けの無料の転職エージェントです。厚生労働省のデータでは令和7年度の就職者数が653人、6か月以内の離職者の割合は約1.1%（当サイト計算）で、有価証券報告書では2026年6月期の入社決定が727人でした。
          求人の総数は公表されておらず、約78%が非公開求人とされているため、具体的な求人は面談で確認する形になります。ほかのコンサル系エージェントと併用して比べるとよいでしょう。
        </p>

        <A8Cta slug="axis-agent" heading="アクシスコンサルティング（AXIS Agent）の公式サイト" />

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/industry/consulting/" className={link}>コンサル転職におすすめの転職エージェント</Link></li>
          <li><Link href="/knowledge/consul-jigyo-kaisha-tenshoku/" className={link}>コンサルから事業会社への転職</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-consul/" className={link}>第二新卒でコンサルに転職できるか</Link></li>
          <li><Link href="/review/myvision/" className={link}>MyVisionの評判</Link></li>
          <li><Link href="/review/fortna/" className={link}>フォルトナ（コンサル転職）</Link></li>
          <li><Link href="/review/kotora/" className={link}>コトラの評判</Link></li>
          <li><Link href="/knowledge/gaishi-agent/" className={link}>外資系に強い転職エージェント</Link></li>
          <li><Link href="/review/" className={link}>転職エージェント一覧</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">{CHECKED}に当サイトで内容を確認しています（みん評は{REVIEW_CHECKED}）。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="nofollow noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
