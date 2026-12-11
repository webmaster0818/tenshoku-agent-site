import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "イーキャリアの評判は？ソフトバンクグループの転職サイトの求人数・スカウトで企業に見える項目・利用規約を公式情報で確認【2026年12月】",
  description:
    "SBヒューマンキャピタル（ソフトバンクグループ）が運営する転職サイト「イーキャリア」を、公式サイト・よくある質問・利用規約で確認しました。求人数、スカウトで企業に公開される項目と非公開の項目、イーキャリアFAへの同時登録、1年ログインしない場合の扱いを掲載しています。",
  alternates: { canonical: "/review/ecareer/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "イーキャリアの評判は？求人数・スカウトの公開範囲・利用規約を公式情報で確認【2026年12月】",
    description: "転職サイト「イーキャリア」の運営会社・求人数・スカウトの仕組みを一次情報で確認しています。",
  },
};

const CHECKED = "2026年12月12日";
const link = "text-teal font-bold hover:underline";

const HIDDEN = ["氏名・氏名（カナ）", "生年月日（年齢は公開）", "郵便番号", "住所の詳細（都道府県・市区町村は公開）", "電話番号", "メールアドレス", "顔写真", "自己紹介ムービー", "Githubなど提供可能なURL", "「職務経歴」内の非公開ワード"];

const faqData = [
  {
    q: "イーキャリアの評判は良いですか、悪いですか？",
    a: "当サイトでは、出典を確認できない口コミの集計は掲載していません。客観的に確認できる事実として、イーキャリアはソフトバンクグループのSBヒューマンキャピタル株式会社が1999年から運営している転職サイトで、2026年12月12日時点で正社員の求人29,517件が掲載されています。運営会社は「100万人以上の会員に利用されています」と説明していますが、時点と定義は書かれていません。",
  },
  {
    q: "イーキャリアは転職エージェントですか？",
    a: "転職サイト（求人サイト）です。利用規約では「就職情報を閲覧し応募ができる、または匿名のキャリアシートを掲載企業に対して公開しスカウトを受けるサービス」と定義されており、自分で求人を探して企業に応募します。運営会社のSBヒューマンキャピタルは、これとは別に人材紹介（転職支援サービス）も行っています。",
  },
  {
    q: "イーキャリアのスカウトで、名前や電話番号は企業に見えますか？",
    a: "見えません。よくある質問では、氏名・生年月日・郵便番号・住所の詳細・電話番号・メールアドレス・顔写真などは企業側に非公開と説明されています。ただし「年齢は公開されます」「都道府県・市区町村は公開されます」とも書かれているため、職務経歴の書き方によっては在籍企業から推測される可能性がある点に注意が必要です。",
  },
  {
    q: "イーキャリアは無料ですか？",
    a: "無料です。利用規約 第4条に「本サービスのご利用料金は不要ですが、本サービスにアクセスするための回線料金やプロバイダ費用等は全て会員のご負担となります。」と書かれています。",
  },
  {
    q: "イーキャリアに登録すると、ほかのサービスにも登録されますか？",
    a: "よくある質問に「イーキャリアに登録すると、関連サイト「イーキャリアFA」にも会員登録されます。」とあります。イーキャリアFAは人材紹介会社（全国300社以上）を探せる関連サイトで、退会はそれぞれのサイトで手続きが必要です。",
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
  { label: "イーキャリア トップページ（求人件数）", url: "https://www.ecareer.ne.jp/" },
  { label: "イーキャリア 正社員の転職情報一覧", url: "https://www.ecareer.ne.jp/q/employment/1" },
  { label: "イーキャリア 会員規約", url: "https://www.ecareer.ne.jp/kiyaku" },
  { label: "イーキャリア よくあるお問い合わせ（スカウトの公開範囲 F-6）", url: "https://www.ecareer.ne.jp/help/article/F-6" },
  { label: "イーキャリア よくあるお問い合わせ（イーキャリアFAへの登録 B-3）", url: "https://www.ecareer.ne.jp/help/article/B-3" },
  { label: "イーキャリア よくあるお問い合わせ（掲載内容と労働条件が違う場合 E-9）", url: "https://www.ecareer.ne.jp/help/article/E-9" },
  { label: "SBヒューマンキャピタル 会社概要（許可番号・設立・資本金）", url: "https://www.softbankhc.co.jp/company/profile/" },
  { label: "SBヒューマンキャピタル 沿革", url: "https://www.softbankhc.co.jp/company/history/" },
  { label: "SBヒューマンキャピタル サービス紹介「イーキャリア」", url: "https://www.softbankhc.co.jp/business/find_work/ecareer/" },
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
      <Breadcrumb items={[{ name: "エージェント一覧", href: "/review/" }, { name: "イーキャリアの評判" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            イーキャリアの評判は？ソフトバンクグループの転職サイトの求人数・スカウトで企業に見える項目・利用規約を公式情報で確認【2026年12月】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "29,517件", l: "正社員の求人（2026年12月12日・一覧ページの表示）" },
              { v: "1999年", l: "サイト開設（運営会社の沿革）" },
              { v: "無料", l: "会員の利用料金（会員規約 第4条）" },
              { v: "年齢・市区町村", l: "スカウトで企業に公開される個人情報（よくある質問）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            イーキャリアは、<strong>ソフトバンクグループのSBヒューマンキャピタル株式会社が運営する転職サイト</strong>です。1999年10月に開設され、自分で求人を探して応募する機能と、匿名のキャリアシートを公開して企業からスカウトを受ける機能があります。
            運営会社は「ソフトウェア関連やゲーム業界の求人を多く掲載」「職種未経験・業界未経験求人、年齢不問の求人も多数掲載」と説明しています。
            スカウトでは氏名や連絡先は企業に公開されませんが、<strong>年齢と都道府県・市区町村は公開されます</strong>。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に、イーキャリアの公式サイト・会員規約・よくあるお問い合わせと、運営会社の会社概要・沿革で確認した内容です。当サイトでは口コミ・評価点の創作や、出典のない体験談の掲載はしていません。
          </p>
        </div>

        <h2>イーキャリアの基本データ【{CHECKED}確認】</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className={th}>サービスの種類</th><td className={td}>転職サイト（求人の検索・応募、匿名のキャリアシートによるスカウト）</td></tr>
              <tr><th className={th}>運営会社</th><td className={td}>SBヒューマンキャピタル株式会社（東京都港区虎ノ門・代表取締役社長 松尾 寿倫・資本金1億円・設立1999年9月30日）。グループ企業はソフトバンク株式会社、SBメディアホールディングス株式会社ほか</td></tr>
              <tr><th className={th}>許可</th><td className={td}>有料職業紹介事業 13-ユ-304266（運営会社の人材紹介事業の許可）</td></tr>
              <tr><th className={th}>沿革</th><td className={td}>1999年10月「イーキャリア」開設／2004年2月「イーキャリアFA」開設／2013年10月に現社名へ変更／2017年11月サイトリニューアル</td></tr>
              <tr><th className={th}>求人件数</th><td className={td}>トップページ 29,890件・正社員の一覧 29,517件（件数の定義は記載なし）</td></tr>
              <tr><th className={th}>会員数</th><td className={td}>「100万人以上の会員に利用されています」（運営会社のサービス紹介・時点と定義の記載なし）</td></tr>
              <tr><th className={th}>利用料</th><td className={td}>無料（回線料金・プロバイダ費用は会員負担）</td></tr>
              <tr><th className={th}>問い合わせ</th><td className={td}>「お電話でのお問い合わせ窓口はご用意しておりません」（よくあるお問い合わせ）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          ※求人一覧にはイーキャリアFAやハローワークの求人も表示され、詳細はそれぞれの求人ページで確認するよう案内されています（よくあるお問い合わせ D-4）。29,517件・29,890件にこれらが含まれるかどうかは公式に書かれていません。
        </p>

        <h2>スカウトで企業に公開される項目・公開されない項目</h2>
        <p>
          よくある質問（F-6）では、スカウトサービスは「名前や電話番号など【個人情報にあたる項目】を伏せた状態でキャリアシートを公開し、企業からスカウトを受けることができるサービス」と説明されています。企業側に非公開となる項目は次のとおりです。
        </p>
        <ul className="list-disc pl-6 text-sm space-y-1 mb-4">
          {HIDDEN.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <p className="mb-10">
          生年月日は非公開でも<strong>年齢は公開</strong>され、住所も<strong>都道府県・市区町村までは公開</strong>されます。職務経歴の本文は公開されるため、社名や固有の実績を書くと在籍企業に推測される可能性があります。職務経歴の中で伏せたい語は「非公開ワード」として設定できます。
          在職中に転職活動を進める場合の注意点は<Link href="/knowledge/bizreach-kaisha-bareru/" className={link}>ビズリーチは会社にばれるか</Link>でも、別のサービスの例として整理しています。
        </p>

        <h2>会員規約とよくある質問の要点</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className="p-3 text-left rounded-tr-lg">公式の記載</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">長期間ログインしない場合</td><td className="p-3">「本サービス登録後１年間以上ログインがない場合には、会員に事前に通知することなく…会員登録から除名することができます」（会員規約 第8条）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">関連サイトへの登録</td><td className="p-3">「イーキャリアに登録すると、関連サイト「イーキャリアFA」にも会員登録されます。」（B-3）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">応募後の変更</td><td className="p-3">「応募内容の変更やキャンセルを行うことはできません」（E-7）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">企業から連絡がない場合</td><td className="p-3">イーキャリア事務局が企業へ確認する。ただし「選考を通過した方のみへのご連絡」と案内されている場合は確認できない（E-8）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">掲載内容と労働条件が違う場合</td><td className="p-3">「イーキャリア事務局より企業へ事実確認をいたします」（E-9）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">掲載内容の保証</td><td className="p-3">「掲載内容の全てを保証するものではありません。労働条件・待遇等については、ご自身で企業に十分確認されることをお勧めいたします。」（D-1）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">※イーキャリア 会員規約・よくあるお問い合わせ（{CHECKED}確認）。括弧内は質問番号です。</p>

        <h2>運営会社の人材紹介事業の実績（参考）</h2>
        <p className="mb-10">
          厚生労働省の人材サービス総合サイトには、運営会社の職業紹介事業（許可番号 13-ユ-304266）の就職者数が掲載されています（令和8年11月1日現在の掲載・{CHECKED}確認）。ただし、これは運営会社が行う人材紹介全体の実績で、<strong>イーキャリアで求人に応募して転職した人の数ではありません</strong>。
          また、令和2〜6年度は「離職が判明せず」の人数が多く（令和6年度は無期雇用の就職者466人のうち415人）、6か月以内の離職の割合を計算しても実態を表さないため、当サイトでは割合を掲載していません。令和7年度の欄は「-」でした。
        </p>

        <h2>イーキャリアが向いている人・ほかのサービスも検討したい人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">向いている人</h3>
            <ul className="list-disc pl-5 text-sm space-y-1">
              <li>自分のペースで求人を探して直接応募したい方</li>
              <li>ソフトウェア・ゲーム業界の求人や、未経験可の求人を探している方</li>
              <li>氏名を伏せたままスカウトを受けてみたい方</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">ほかのサービスも検討したい人</h3>
            <ul className="list-disc pl-5 text-sm space-y-1">
              <li>求人の紹介や面接対策を受けたい方 →<Link href="/review/recruit-agent/" className="text-teal underline">リクルートエージェント</Link></li>
              <li>求人サイトを比べたい方 →<Link href="/review/rikunabi-next/" className="text-teal underline">リクナビNEXT</Link>・<Link href="/review/en-tenshoku/" className="text-teal underline">エン転職</Link></li>
              <li>正社員専門の転職エージェントを使いたい方 →<Link href="/review/elite-network/" className="text-teal underline">エリートネットワーク</Link></li>
            </ul>
          </div>
        </div>

        <h2>イーキャリア よくある質問</h2>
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
          イーキャリアは、ソフトバンクグループのSBヒューマンキャピタルが1999年から運営する無料の転職サイトです。{CHECKED}時点で正社員の求人29,517件が掲載されています。
          スカウトでは氏名や連絡先は伏せられますが、年齢と市区町村は企業に公開されます。また、登録するとイーキャリアFAにも会員登録される点、1年以上ログインしないと除名されることがある点を確認したうえで利用するとよいでしょう。
        </p>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/review/rikunabi-next/" className={link}>リクナビNEXTの評判</Link></li>
          <li><Link href="/review/en-tenshoku/" className={link}>エン転職の評判</Link></li>
          <li><Link href="/review/elite-network/" className={link}>エリートネットワークの評判</Link></li>
          <li><Link href="/knowledge/bizreach-kaisha-bareru/" className={link}>ビズリーチは会社にばれるか</Link></li>
          <li><Link href="/knowledge/rakus-nenshu/" className={link}>ラクスの年収</Link></li>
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
