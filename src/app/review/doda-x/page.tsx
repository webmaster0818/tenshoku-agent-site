import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "doda X（デューダエックス）の評判は？旧iX転職のヘッドハンター型スカウトの仕組み・求人紹介サービス休止後の使い方・利用規約を公式情報で確認【2026年12月】",
  description:
    "パーソルキャリアが運営するハイクラス転職サービス「doda X」（旧 iX転職）を、公式サイト・利用規約・よくある質問・プレスリリースで確認しました。ヘッドハンター約7,400人のスカウトの仕組み、2026年1月の求人紹介サービス休止、ヘッドハンターに公開される項目、運営会社の紹介実績を掲載しています。",
  alternates: { canonical: "/review/doda-x/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "doda X（デューダエックス）の評判は？スカウトの仕組み・利用規約を公式情報で確認【2026年12月】",
    description: "旧 iX転職「doda X」の運営会社・ヘッドハンター数・公開範囲・サービス変更を一次情報で確認しています。",
  },
};

const CHECKED = "2026年12月13日";
const link = "text-teal font-bold hover:underline";
const thc = "p-3 text-right";

// 厚生労働省 人材サービス総合サイト パーソルキャリア株式会社（13-ユ-304785）令和8年11月1日現在の掲載
// 無期雇用の就職者のうち就職後6か月以内の離職者
const JINZAI = [
  { y: "令和2年度", mukii: 25858, rishoku: 1493 },
  { y: "令和3年度", mukii: 31414, rishoku: 1807 },
  { y: "令和4年度", mukii: 44169, rishoku: 2210 },
  { y: "令和5年度", mukii: 53839, rishoku: 2983 },
  { y: "令和6年度", mukii: 58056, rishoku: 3188 },
];

const HISTORY = [
  { d: "2019年3月5日", t: "ハイクラス転職サービス「iX」の利用登録を開始" },
  { d: "2022年10月3日", t: "サービス名称を「iX」から「doda X（デューダエックス）」に変更" },
  { d: "2024年4月1日", t: "企業から直接スカウトが届く「企業スカウトサービス」を開始" },
  { d: "2026年1月5日", t: "doda X の求人紹介サービスを休止。求人への応募依頼には「dodaエージェントサービス」への登録が必要に" },
  { d: "2026年9月30日", t: "有料の「doda X キャリアコーチング」の提供を終了" },
];

const faqData = [
  {
    q: "doda Xの評判は良いですか、悪いですか？",
    a: "当サイトでは、出典を確認できない口コミの集計は掲載していません。客観的に確認できる事実として、doda Xはパーソルキャリア株式会社が運営するハイクラス向けの転職サービスで、在籍するヘッドハンターは約7,400人（2026年7月時点）、公開求人は122,753件（2026年12月13日の表示）です。運営会社は2025年のオリコン顧客満足度調査「転職スカウトサービス」で総合1位になったと発表しています。",
  },
  {
    q: "doda Xとdodaの違いは何ですか？",
    a: "dodaは転職サイトと転職エージェントのサービスで、doda Xは提携する外部のヘッドハンター（職業紹介事業者）や企業からスカウトを受けるハイクラス向けのサービスです。2026年1月5日からdoda Xの求人紹介サービスは休止され、求人への応募依頼には「dodaエージェントサービス」への登録が必要になりました。",
  },
  {
    q: "doda Xは無料ですか？",
    a: "無料です。よくある質問に「doda Xは、すべてのサービスを無料で提供しているため、料金はかかりません。」とあります。以前は有料の「doda X キャリアコーチング」がありましたが、2026年9月30日に提供を終了しています。",
  },
  {
    q: "doda Xに登録すると、名前や勤務先がヘッドハンターに見えますか？",
    a: "利用規約 第14条では、ヘッドハンティングサービスで面談を希望するまで「氏名、年齢を除く生年月日、都道府県を除く住所、電話番号、およびメールアドレスは公開されません」と定めています。一方、年齢・都道府県・現年収・直近の在籍企業などはヘッドハンターに表示されます。登録時の直近の勤務先は自動的にブロックされます（第8条）。",
  },
  {
    q: "doda Xに年齢や年収の条件はありますか？",
    a: "よくある質問では「年齢に制限は設けておりません。」と回答しており、トップページには「登録にあたっての審査もありません」と書かれています。年収の登録条件は公式に記載がありませんが、サービスは「年収600万～2,000万円台の求人多数」と案内されています。海外在住の方はヘッドハンティングサービスを利用できません。",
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
  { label: "doda X トップページ（求人数・ヘッドハンター数）", url: "https://doda-x.jp/" },
  { label: "doda X 利用規約（2026年2月26日改定）", url: "https://doda-x.jp/terms/" },
  { label: "doda X ヘッドハンティングサービス", url: "https://doda-x.jp/service/headhunting/" },
  { label: "doda X ヘッドハンターに公開される情報", url: "https://doda-x.jp/service/headhunting/privacy/" },
  { label: "doda X よくある質問 No.587（料金）", url: "https://faq.doda.jp/faq/show/587?site_domain=dodaX_default" },
  { label: "doda X よくある質問 No.590（年齢）", url: "https://faq.doda.jp/faq/show/590?site_domain=dodaX_default" },
  { label: "doda X よくある質問 No.600（ヘッドハンターのランク）", url: "https://faq.doda.jp/faq/show/600?site_domain=dodaX_default" },
  { label: "doda X お知らせ 2025年12月4日（求人紹介サービスの休止）", url: "https://doda-x.jp/pressroom/info/20251204_01/" },
  { label: "doda X お知らせ 2026年9月30日（キャリアコーチングの提供終了）", url: "https://doda-x.jp/pressroom/info/20260930_01/" },
  { label: "パーソルキャリア ニュースリリース 2022年10月3日（doda X への名称変更）", url: "https://www.persol-career.co.jp/newsroom/news/service/2022/20221003_868/" },
  { label: "パーソルキャリア ニュースリリース 2024年4月1日（企業スカウトサービスの開始）", url: "https://www.persol-career.co.jp/newsroom/news/service/2024/20240401_1409/" },
  { label: "doda X ニュース 2019年3月5日（iX の利用登録開始）", url: "https://doda-x.jp/pressroom/news/20190305_01/" },
  { label: "パーソルキャリア 会社概要", url: "https://www.persol-career.co.jp/corporate/overview/" },
  { label: "厚生労働省 人材サービス総合サイト（パーソルキャリア 13-ユ-304785）", url: "https://jinzai.hellowork.mhlw.go.jp/" },
];

const th = "bg-gray-50 text-left px-3 py-2 border-b w-36 whitespace-nowrap";
const td = "px-3 py-2 border-b";

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <Breadcrumb items={[{ name: "エージェント一覧", href: "/review/" }, { name: "doda Xの評判" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            doda X（デューダエックス）の評判は？旧iX転職のスカウトの仕組み・求人紹介サービス休止後の使い方・利用規約を公式情報で確認【2026年12月】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "約7,400人", l: "在籍ヘッドハンター（2026年7月時点）" },
              { v: "122,753件", l: "公開求人（2026年12月13日の表示）" },
              { v: "無料", l: "求職者の利用料金（よくある質問 No.587）" },
              { v: "2026年1月", l: "doda X の求人紹介サービスを休止" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            doda Xは、<strong>パーソルキャリア株式会社が運営するハイクラス向けの転職サービス</strong>で、2022年10月3日に「iX転職」から名称が変わりました。
            登録した経歴を見た<strong>提携ヘッドハンター（外部の職業紹介事業者）や企業からスカウトを受ける仕組み</strong>で、利用は無料です。
            2026年1月5日からdoda X独自の求人紹介サービスは休止され、求人への応募依頼には「dodaエージェントサービス」への登録が必要になっています。古い評判記事の説明とは仕組みが変わっている点に注意が必要です。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に、doda Xの公式サイト・利用規約・よくある質問・お知らせと、運営会社のニュースリリース・会社概要、厚生労働省の人材サービス総合サイトで確認した内容です。当サイトでは口コミ・評価点の創作や、出典のない体験談の掲載はしていません。
          </p>
        </div>

        <h2>doda Xの基本データ【{CHECKED}確認】</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className={th}>サービスの種類</th><td className={td}>ヘッドハンティングサービス・企業スカウトサービスなどの総称（利用規約 第1条）。ヘッドハンターは「当社との間で本サービスの利用に関する契約を締結した職業紹介事業者」</td></tr>
              <tr><th className={th}>運営会社</th><td className={td}>パーソルキャリア株式会社（東京都港区麻布台・代表取締役社長 瀬野尾 裕・資本金1,127百万円・従業員数（単体）6,721名 2026年3月1日時点）</td></tr>
              <tr><th className={th}>許可</th><td className={td}>有料職業紹介事業 13-ユ-304785（運営会社の許可）・職業紹介優良事業者 第2304002（02）号</td></tr>
              <tr><th className={th}>求人</th><td className={td}>公開求人122,753件（{CHECKED}のトップページ表示・日々変動）。「年収600万～2,000万円台の求人多数」</td></tr>
              <tr><th className={th}>ヘッドハンター</th><td className={td}>約7,400人（2026年7月時点）。上位約2〜5%を「S」ランク、上位約12〜20%を「A」ランクと表示（よくある質問 No.600）</td></tr>
              <tr><th className={th}>会員数</th><td className={td}>29万人突破（2024年7月末時点・2024年9月6日のお知らせ）</td></tr>
              <tr><th className={th}>利用料</th><td className={td}>無料（「すべてのサービスを無料で提供」よくある質問 No.587）</td></tr>
              <tr><th className={th}>対象</th><td className={td}>「年齢に制限は設けておりません。」（No.590）。海外在住の方はヘッドハンティングサービスの対象外（No.588）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          ※会員数は2025年9月のリリースに「40万人を突破」との記載がありますが、時点の表記に誤りがあるため、当サイトでは時点が明記された2024年7月末の値を掲載しています。
        </p>

        <h2>iX転職からdoda Xへのサービスの変遷</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">時期</th>
                <th className="p-3 text-left rounded-tr-lg">内容（公式発表）</th>
              </tr>
            </thead>
            <tbody>
              {HISTORY.map((h) => (
                <tr key={h.d} className="border-b border-gray-100">
                  <td className="p-3 whitespace-nowrap">{h.d}</td>
                  <td className="p-3">{h.t}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          2025年12月4日のお知らせでは、doda X経由の求人紹介スカウトは2025年12月19日で配信を停止し、2026年1月5日以降はdoda Xで求人の「応募依頼」ボタンを押すとdodaのサービスに移る仕組みになったと説明されています。
          現在のdoda Xの中心は、外部のヘッドハンターからのスカウト（ヘッドハンティングサービス）と、企業から直接届くスカウト（企業スカウトサービス）です。
          dodaの転職エージェントサービスについては<Link href="/review/doda/" className={link}>dodaの評判</Link>にまとめています。
        </p>

        <h2>ヘッドハンターに公開される項目と利用規約の要点</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className="p-3 text-left rounded-tr-lg">公式の記載</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">面談希望前に非公開の情報</td><td className="p-3">「氏名、年齢を除く生年月日、都道府県を除く住所、電話番号、およびメールアドレスは公開されません」（第14条・ヘッドハンティングサービス）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">ヘッドハンターに表示される情報</td><td className="p-3">性別・年齢・都道府県・現年収・直近の在籍企業など。最終ログイン日時・スカウト受信数などの行動履歴も表示され、開示の可否は会員ページで選べる</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">企業ブロック</td><td className="p-3">登録時の直近の勤務先は自動でブロック。企業名の変更や誤登録などでは機能しない場合があり、「反映完了までに一定の時間を要することがあります」（第8条）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">スカウトの保証</td><td className="p-3">「すべての利用者にヘッドハンターまたは求人者からの勧誘の通知が届くことを保証するものではありません」（第13条）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">禁止事項</td><td className="p-3">虚偽情報の提供、無断での面談・面接の欠席、同一のヘッドハンターへの面談希望の繰り返し送信など（第10条）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">退会</td><td className="p-3">「当社所定の手続きを行うことにより、いつでも本契約を終了することができます」（第12条）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">職務経歴書の添削</td><td className="p-3">「doda Xでは職務経歴書の添削サービスを行っていません」（No.682・面談時の相談は可）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">※doda X 利用規約（2026年2月26日改定）・ヘッドハンターに公開される情報・よくある質問（{CHECKED}確認）。</p>

        <h2>運営会社の人材紹介事業の実績（参考）</h2>
        <p>
          厚生労働省の人材サービス総合サイトには、運営会社パーソルキャリアの職業紹介事業（許可番号 13-ユ-304785）の就職者数と、無期雇用で就職した人のうち6か月以内に離職した人数が掲載されています（令和8年11月1日現在の掲載）。
          これは<strong>dodaなどを含む運営会社の人材紹介全体の実績で、doda X単独の数字ではありません</strong>。
        </p>
        <div className="overflow-x-auto mb-4 mt-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年度</th>
                <th className={thc}>無期雇用の就職者</th>
                <th className={thc}>6か月以内の離職者</th>
                <th className="p-3 text-right rounded-tr-lg">割合（当サイト計算）</th>
              </tr>
            </thead>
            <tbody>
              {JINZAI.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className={thc}>{x.mukii.toLocaleString("ja-JP")}人</td>
                  <td className={thc}>{x.rishoku.toLocaleString("ja-JP")}人</td>
                  <td className={thc}>{((x.rishoku / x.mukii) * 100).toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          ※厚生労働省 人材サービス総合サイト（{CHECKED}確認）。令和7年度の離職者数は「-」（未掲載）です。「離職が判明せず」は令和5年度61人・令和6年度56人で、割合の計算には含めていません。令和7年度の手数料実績率は営業32.4%、ソフトウェア開発33.1%などです。
        </p>

        <h2>doda Xが向いている人・ほかのサービスも検討したい人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">向いている人</h3>
            <ul className="list-disc pl-5 text-sm space-y-1">
              <li>年収600万円以上の求人を中心に、複数のヘッドハンターから提案を受けたい方</li>
              <li>氏名・連絡先を伏せたまま、まずスカウトの内容を見てみたい方</li>
              <li>すでにdodaを使っていて、ハイクラス向けのスカウトも受けたい方</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">ほかのサービスも検討したい人</h3>
            <ul className="list-disc pl-5 text-sm space-y-1">
              <li>ほかのスカウト型と比べたい方 →<Link href="/review/bizreach/" className="text-teal underline">ビズリーチ</Link>・<Link href="/review/recruit-direct-scout/" className="text-teal underline">リクルートダイレクトスカウト</Link></li>
              <li>担当者から求人紹介や書類添削を受けたい方 →<Link href="/review/doda/" className="text-teal underline">doda</Link>・<Link href="/review/jac/" className="text-teal underline">JACリクルートメント</Link></li>
              <li>海外在住の方 →ヘッドハンティングサービスは対象外のため、ほかのサービスを検討</li>
            </ul>
          </div>
        </div>

        <h2>doda X よくある質問</h2>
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
          doda Xは、パーソルキャリアが運営する無料のハイクラス向けスカウトサービスで、約7,400人のヘッドハンターと企業からスカウトを受けられます。
          2026年1月からdoda X独自の求人紹介は休止され、求人への応募にはdodaエージェントサービスの登録が必要です。ヘッドハンターには年齢・現年収・直近の在籍企業などが表示されるため、企業ブロックの設定と公開範囲を確認したうえで利用するとよいでしょう。
        </p>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/knowledge/tenshoku-site-koshinbi/" className="text-teal font-bold hover:underline">転職サイトの更新日一覧（曜日・掲載期間）</Link></li>
          <li><Link href="/review/doda/" className={link}>dodaの評判</Link></li>
          <li><Link href="/review/bizreach/" className={link}>ビズリーチの評判</Link></li>
          <li><Link href="/review/recruit-direct-scout/" className={link}>リクルートダイレクトスカウトの評判</Link></li>
          <li><Link href="/review/jac/" className={link}>JACリクルートメントの評判</Link></li>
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
