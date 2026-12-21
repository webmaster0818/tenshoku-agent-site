import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "プロフェッショナルバンクの評判は？厚労省の就職者数292人・6か月以内の離職と2026年6月の事業承継を公式情報で確認【2026年12月】",
  description:
    "経営・管理職・コンサル向けの転職エージェント「プロフェッショナルバンク」を、厚生労働省の人材サービス総合サイト（就職者数・6か月以内の離職者数）と公式サイト・電子公告で確認しました。運営会社・許可番号・料金と、2026年6月の吸収分割も掲載しています。",
  alternates: { canonical: "/review/professional-bank/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "プロフェッショナルバンクの評判は？厚労省の就職者数と公式情報で確認【2026年12月】",
    description: "株式会社プロフェッショナルバンクの転職支援サービスを一次情報で確認しています。",
  },
};

const CHECKED = "2026年12月10日";
const link = "text-teal font-bold hover:underline";
const n = (v: number) => v.toLocaleString("ja-JP");

// 厚生労働省 人材サービス総合サイト（許可番号 13-ユ-300356・令和8年11月1日現在の掲載）
// hired＝4か月以上の有期および無期・perm＝うち無期・quit＝無期雇用のうち就職後6か月以内の離職者
const MHLW = [
  { y: "令和2年度", hired: 401, perm: 393, quit: 16 },
  { y: "令和3年度", hired: 296, perm: 296, quit: 10 },
  { y: "令和4年度", hired: 393, perm: 393, quit: 11 },
  { y: "令和5年度", hired: 328, perm: 328, quit: 19 },
  { y: "令和6年度", hired: 284, perm: 284, quit: 20 },
  { y: "令和7年度", hired: 292, perm: 292, quit: 12 },
];
const rate = (q: number, h: number) => `${((q / h) * 100).toFixed(1)}%`;
const L = MHLW[MHLW.length - 1];

// 同サイト「手数料実績率」（令和7年度・取扱業務の職種別）
const FEES = [
  { k: "法人・団体管理職員", v: "39.7%" },
  { k: "法人・団体役員", v: "38.1%" },
  { k: "建築・土木・測量技術者", v: "51.2%" },
  { k: "営業の職業", v: "39.1%" },
  { k: "開発技術者", v: "46.8%" },
];

const faqData = [
  {
    q: "プロフェッショナルバンクの評判は良いですか、悪いですか？",
    a: `当サイトでは、出典を確認できない口コミの集計は掲載していません。客観的に確認できる事実として、厚生労働省の人材サービス総合サイトでは、プロフェッショナルバンク（許可番号 13-ユ-300356）の令和7年度の就職者数は${L.hired}人、そのうち無期雇用で就職後6か月以内に離職した人は${L.quit}人（当サイト計算で約${((L.quit / L.perm) * 100).toFixed(1)}%）と掲載されています。`,
  },
  {
    q: "プロフェッショナルバンクはどんな人向けですか？",
    a: "公式のよくある質問では「特に経営・管理/企画系職、コンサルタント職の転職支援を得意としています」と説明されています。厚生労働省のサイトに登録された手数料実績率の職種も、法人・団体管理職員や法人・団体役員が上位です。一方で「ご年齢やご経験によっては当社保有の求人ではご紹介が難しい場合もございます」とも書かれています。",
  },
  {
    q: "プロフェッショナルバンクの利用は無料ですか？",
    a: "無料です。公式サイトの取扱職種の範囲等の明示に「【求職者から徴収する手数料】手数料は一切申し受けません。」と書かれ、よくある質問でも「当社の転職支援サービスはすべて無料でご提供しています」と案内されています。",
  },
  {
    q: "2026年に事業が移ったと聞きましたが、どういうことですか？",
    a: "電子公告によると、2026年6月1日を効力発生日として、株式会社プロフェッショナルバンクの人材紹介事業に関する権利義務を、デロイトトーマツヒューマンリソース株式会社が吸収分割で承継しました。決算公告の注記では、承継の内容は「人材紹介事業部が2023年5月10日以降に締結している全契約および現預金79百万円」です。2026年12月10日時点でも、厚生労働省のサイトの許可（13-ユ-300356）と公式サイトの転職支援ページは株式会社プロフェッショナルバンクの名義で掲載されています。",
  },
  {
    q: "転職が決まるまでどれくらいかかりますか？",
    a: "公式の記載が2つあります。よくある質問では「転職支援が成功した方への実績平均は59.5日」、転職支援ページでは「転職成功者の内定までの平均期間は約3か月、入社までは約5か月」と書かれています。どちらも集計の期間や起点が書かれていないため、目安として見てください。",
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
  { label: "プロフェッショナルバンク 転職支援（平均年収・定着率・受賞歴の記載）", url: "https://www.pro-bank.co.jp/jobchange/" },
  { label: "プロフェッショナルバンク よくある質問（得意職種・料金・期間）", url: "https://www.pro-bank.co.jp/jobchange/faq/" },
  { label: "プロフェッショナルバンク 取扱職種の範囲等の明示（手数料・返戻金）", url: "https://www.pro-bank.co.jp/jobcategory/" },
  { label: "株式会社プロフェッショナルバンク 会社概要（許可番号・設立・資本金）", url: "https://www.pro-bank.co.jp/company/outline/" },
  { label: "株式会社プロフェッショナルバンク 沿革", url: "https://www.pro-bank.co.jp/company/history/" },
  { label: "株式会社プロフェッショナルバンク 数字で見る（従業員数）", url: "https://www.pro-bank.co.jp/recruit/data/" },
  { label: "株式会社プロフェッショナルバンク 電子公告（吸収分割公告・決算公告）", url: "https://www.pro-bank.co.jp/company/e-announcement/" },
  { label: "厚生労働省 人材サービス総合サイト 職業紹介事業検索（許可番号 13-ユ-300356 で検索）", url: "https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/GICB101010.do?screenId=GICB101010&action=initDisp" },
  { label: "全国民営職業紹介事業協会 職業紹介優良事業者 認定事業者一覧（2026年10月1日時点）", url: "https://www.jesra.or.jp/yuryoshokai/cmn/file/certifications_list.pdf" },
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
      <Breadcrumb items={[{ name: "エージェント一覧", href: "/review/" }, { name: "プロフェッショナルバンクの評判" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            プロフェッショナルバンクの評判は？厚労省の就職者数292人・6か月以内の離職と2026年6月の事業承継を公式情報で確認【2026年12月】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: `${L.hired}人`, l: "就職者数（令和7年度・厚生労働省 人材サービス総合サイト）" },
              { v: rate(L.quit, L.perm), l: "うち無期雇用で6か月以内に離職した割合（当サイト計算）" },
              { v: "2004年", l: "人材紹介事業の許可（平成16年12月1日）" },
              { v: "無料", l: "求職者の利用料（取扱職種の範囲等の明示）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            プロフェッショナルバンクは、<strong>経営・管理/企画系職とコンサルタント職の転職支援を得意とする転職エージェント</strong>で、ヘッドハンティング事業も行っています。2004年に設立され、同年12月に有料職業紹介事業の許可を受けました。
            厚生労働省の人材サービス総合サイトでは、令和7年度の就職者数が<strong>{L.hired}人</strong>、無期雇用で就職後6か月以内に離職した人が{L.quit}人と掲載されており、当サイトで計算した割合は約{((L.quit / L.perm) * 100).toFixed(1)}%です。
            なお、電子公告によると<strong>2026年6月1日に人材紹介事業に関する権利義務をデロイトトーマツヒューマンリソース株式会社が吸収分割で承継</strong>しています。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に、プロフェッショナルバンクの公式サイト・電子公告・厚生労働省の人材サービス総合サイトで確認した内容です。当サイトでは口コミ・評価点の創作や、出典のない体験談の掲載はしていません。
          </p>
        </div>

        <h2>プロフェッショナルバンクの基本データ【{CHECKED}確認】</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className={th}>運営会社</th><td className={td}>株式会社プロフェッショナルバンク（東京都千代田区内幸町・代表取締役社長 呑田 好和・資本金1億円）。大阪支店あり</td></tr>
              <tr><th className={th}>設立・事業開始</th><td className={td}>2004年8月設立、同年12月にプロフェッショナル人材に特化した人材紹介事業を開始。2005年7月にヘッドハンティング事業を開始（沿革）</td></tr>
              <tr><th className={th}>許可</th><td className={td}>有料職業紹介事業 13-ユ-300356（許可 平成16年12月1日）／労働者派遣事業 派13-300508</td></tr>
              <tr><th className={th}>事業内容</th><td className={td}>ヘッドハンティング事業・人材紹介事業・RPO（採用代行）事業・コンサルティング事業</td></tr>
              <tr><th className={th}>得意とする職種</th><td className={td}>「特に経営・管理/企画系職、コンサルタント職」（公式のよくある質問）</td></tr>
              <tr><th className={th}>利用料</th><td className={td}>無料（「手数料は一切申し受けません。」）</td></tr>
              <tr><th className={th}>従業員</th><td className={td}>155名・平均年齢36.5歳（2024年9月現在・採用ページ）</td></tr>
              <tr><th className={th}>認定</th><td className={td}>職業紹介優良事業者の認定事業者一覧（2026年10月1日時点）には掲載なし</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          転職支援ページには「これまで13回もの外部表彰を転職エージェントとして受賞」とあり、リクルート・ビズリーチ・パーソルキャリアの表彰（2011〜2023年）が挙げられています。当サイトでは主催者側の発表までは確認していないため、会社の記載として紹介しています。
        </p>

        <h2>2026年6月の吸収分割（人材紹介事業の承継）</h2>
        <p className="mb-4">
          株式会社プロフェッショナルバンクの電子公告には、令和8年4月24日付の吸収分割公告が掲載されています。承継する会社はデロイトトーマツヒューマンリソース株式会社で、プロフェッショナルバンクの「人材紹介事業に関する権利義務」を承継し、効力発生日は令和8年（2026年）6月1日です。
        </p>
        <p className="mb-4">
          同じページの決算公告（2026年5月31日現在の貸借対照表）の重要な後発事象には、「本吸収分割により当社が分割した内容は、人材紹介事業部が2023年5月10日以降に締結している全契約および現預金79百万円であります」と書かれています。
        </p>
        <p className="mb-10">
          一方、{CHECKED}時点でも、厚生労働省の人材サービス総合サイトでは許可番号13-ユ-300356が株式会社プロフェッショナルバンクの名義で掲載され、公式サイトの転職支援ページや会社概要もこれまでどおり公開されています。登録や面談の際に、どの会社と契約して支援を受けるのかを書面で確認しておくと安心です。
        </p>

        <h2>厚生労働省のデータで見る就職者数と6か月以内の離職</h2>
        <p>
          有料職業紹介事業者は、職業安定法にもとづき、紹介で就職した人の数と、そのうち無期雇用で6か月以内に離職した人の数を公開することになっています。プロフェッショナルバンクの掲載内容は次のとおりです。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年度</th>
                <th className={thc}>就職者数</th>
                <th className={thc}>うち無期雇用</th>
                <th className={thc}>6か月以内の離職者</th>
                <th className="p-3 text-right rounded-tr-lg">離職者の割合（当サイト計算）</th>
              </tr>
            </thead>
            <tbody>
              {MHLW.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className={thc}>{n(x.hired)}人</td>
                  <td className={thc}>{n(x.perm)}人</td>
                  <td className={thc}>{x.quit}人</td>
                  <td className={thc}>{rate(x.quit, x.perm)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※厚生労働省 人材サービス総合サイト（許可番号 13-ユ-300356・東京本社・令和8年11月1日現在の掲載・{CHECKED}確認）。就職者数は4か月以上の有期雇用と無期雇用の合計です。「離職が判明せず」は全年度0人でした。割合は「6か月以内の離職者÷無期雇用の就職者数」で当サイトが計算したもので、厚生労働省が公表している率ではありません。直近の年度は、就職から6か月がたっていない人が含まれる可能性があります。
        </p>
        <p className="mb-10">
          就職者数は令和2年度の401人から令和6年度の284人まで減り、令和7年度は292人でした。6か月以内の離職者の割合は2.8〜7.0%の間で推移しています（当サイト計算）。
          公式の転職支援ページには「入社後定着率99％」と書かれていますが、集計の期間や定義が書かれておらず、厚生労働省の数字（令和7年度 約{((L.quit / L.perm) * 100).toFixed(1)}%が6か月以内に離職）とは単純に比べられません。当サイトでは厚生労働省の数字を基準にしています。
        </p>

        <h2>料金・返戻金と公式サイトの数字</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className="p-3 text-left rounded-tr-lg">公式サイトの記載</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">求職者の手数料</td><td className="p-3">「手数料は一切申し受けません。」</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">求人企業の手数料</td><td className="p-3">就職後1年間に支払われる賃金の最大200%（サーチ型は着手金・活動費が加わる場合あり）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">返戻金制度</td><td className="p-3">「入社後３か月以内に離職した場合　手数料の５０％を返戻します。」</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">求人の年収</td><td className="p-3">「平均年収 1,167 万円」（注記：「当社保有求人の上限年収平均」）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">年収の変化</td><td className="p-3">「当社経由の転職では8割で年収アップが実現しています。」（集計期間の記載なし）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">求人件数</td><td className="p-3">公式サイトに求人検索・件数の表示はなく、「ホームページには掲載されていない非公開求人のご紹介も行なっています」と案内</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※プロフェッショナルバンク 取扱職種の範囲等の明示・転職支援ページ（{CHECKED}確認）。</p>
        <p className="mb-10">
          「平均年収1,167万円」は転職した人の年収ではなく、同社が持つ求人の<strong>上限年収の平均</strong>です。求人件数は公表されていないため、他の転職エージェントとの求人数の比較はできません。
          厚生労働省のサイトの手数料実績率（下表）は、紹介した人の年収に対して企業から受け取った手数料の割合で、求職者が払うものではありませんが、扱っている職種の傾向が分かります。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">取扱業務の職種</th>
                <th className="p-3 text-right rounded-tr-lg">令和7年度の手数料実績率</th>
              </tr>
            </thead>
            <tbody>
              {FEES.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className={thc}>{x.v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">※厚生労働省 人材サービス総合サイト（{CHECKED}確認）。</p>

        <h2>プロフェッショナルバンクが向いている人・ほかのサービスも検討したい人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">向いている人</h3>
            <ul className="list-disc pl-5 text-sm space-y-1">
              <li>経営企画・管理部門の管理職や役員のポジションを探している方</li>
              <li>コンサルタント職への転職を考えている方</li>
              <li>ヘッドハンティング型の紹介も受けてみたい方</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">ほかのサービスも検討したい人</h3>
            <ul className="list-disc pl-5 text-sm space-y-1">
              <li>外資系・管理職の求人を幅広く見たい方 →<Link href="/review/jac/" className="text-teal underline">JACリクルートメント</Link></li>
              <li>金融・コンサルの求人を比べたい方 →<Link href="/review/kotora/" className="text-teal underline">コトラ</Link></li>
              <li>コンサル業界に絞って相談したい方 →<Link href="/review/axis-consulting/" className="text-teal underline">アクシスコンサルティング</Link></li>
            </ul>
          </div>
        </div>

        <h2>プロフェッショナルバンク よくある質問</h2>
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
          プロフェッショナルバンクは、経営・管理/企画系職とコンサルタント職を得意とする無料の転職エージェントです。厚生労働省のデータでは令和7年度の就職者数が{L.hired}人、6か月以内の離職者の割合は約{((L.quit / L.perm) * 100).toFixed(1)}%（当サイト計算）でした。
          2026年6月に人材紹介事業の権利義務がデロイトトーマツヒューマンリソース株式会社に承継されているため、登録時は契約の相手方を確認し、求人件数が公表されていない点も踏まえて他の転職エージェントと併用するとよいでしょう。
        </p>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/review/kotora/" className={link}>コトラの評判</Link></li>
          <li><Link href="/review/axis-consulting/" className={link}>アクシスコンサルティングの評判</Link></li>
          <li><Link href="/review/spencer-stuart/" className={link}>スペンサースチュアートとは</Link></li>
          <li><Link href="/review/jac/" className={link}>JACリクルートメントの評判</Link></li>
          <li><Link href="/review/komon-bank/" className={link}>顧問バンク（経営・管理職経験を顧問として活かす）</Link></li>
          <li><Link href="/knowledge/deloitte-tax-nenshu/" className={link}>デロイト トーマツ税理士法人の年収</Link></li>
          <li><Link href="/industry/consulting/" className={link}>コンサル転職におすすめの転職エージェント</Link></li>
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
