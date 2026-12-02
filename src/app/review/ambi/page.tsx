import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "AMBI（アンビ）の評判は？年収400万円以上が対象・合格可能性判定の仕組み・会員数を公式データで確認【2026年12月】",
  description:
    "AMBI（アンビ）の評判を公式ヘルプ・決算説明資料で確認しました。対象は年収400万円以上・60歳まで、掲載求人は219,798件（2026年12月3日表示）です。合格可能性判定の3段階の意味、相談・面談を行わない点、退会時の注意点を整理しています。",
  alternates: { canonical: "/review/ambi/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "AMBI（アンビ）の評判は？年収400万円以上が対象・合格可能性判定の仕組みを公式データで確認",
    description: "公式ヘルプ・決算説明資料・ニュースリリースにもとづいて、AMBIの特徴と注意点をまとめています。",
  },
};

const CHECKED = "2026年12月3日";
const HELP = "https://support.en-ambi.com/hc/ja/articles/";

// エン株式会社 2026年3月期 通期決算説明資料「ミドルの転職・AMBIの求職者登録会員数」（各年3月期・万人）
const members = [
  { y: "2021年3月期", v: 222 },
  { y: "2022年3月期", v: 257 },
  { y: "2023年3月期", v: 321 },
  { y: "2024年3月期", v: 382 },
  { y: "2025年3月期", v: 433 },
  { y: "2026年3月期", v: 480 },
];

// エン株式会社 ニュースリリース（AMBI 会員数の節目）
const milestones = [
  { d: "2017年4月24日", t: "サービス開始（「20代の若手対象」「年収500万円以上」の両方を満たす求人のみを掲載）", url: "https://corp.en-japan.com/newsrelease/2017/3507.html" },
  { d: "2019年7月1日", t: "会員数20万人突破", url: "https://corp.en-japan.com/newsrelease/2019/18070.html" },
  { d: "2021年12月23日", t: "会員数50万人突破", url: "https://corp.en-japan.com/newsrelease/2021/28132.html" },
  { d: "2023年6月6日", t: "会員数100万人突破", url: "https://corp.en-japan.com/newsrelease/2023/33213.html" },
  { d: "2025年1月16日", t: "会員数150万人突破", url: "https://corp.en-japan.com/newsrelease/2025/40226.html" },
];

const faqData = [
  {
    q: "AMBIの評判は良いですか、悪いですか？",
    a: "当サイトでは、出典を確認できない口コミの集計は掲載していません。公式に確認できる事実として、AMBIは年収400万円以上の方を対象としたスカウト型の転職サービスで、求人に「興味あり」を押すと企業やヘッドハンターから合格可能性が3段階で返ってくる仕組みがあります。一方、AMBI自体は転職相談や面談を行っていないため、担当者の支援を受けたい場合は紹介会社への応募や転職エージェントの併用が必要です。",
  },
  {
    q: "AMBIは何歳まで、年収いくらから使えますか？",
    a: "会員登録画面には「このサイトは年収400万円以上の方が対象のサービスです。」と表示されます。年齢は公式ヘルプで「～60歳まで」が上限とされ、60歳以上の方は登録できない仕様です。開始時（2017年）は20代の若手を対象としていましたが、現在の年齢の上限は60歳です。",
  },
  {
    q: "AMBIは無料ですか？",
    a: "公式ヘルプでは「『AMBI』をご利用いただくにあたって料金は発生致しません。全て無料ですので、ご安心ください。」と案内されています。",
  },
  {
    q: "合格可能性「大」でも落ちることはありますか？",
    a: "あります。公式ヘルプでは、合格可能性大（◎）は企業・エージェントから「エントリーを歓迎する」返信であり、他の候補者も含めて選考した結果、不合格になることは起こり得ると説明されています。合格可能性は選考結果を約束するものではありません。",
  },
  {
    q: "AMBIを退会するとどうなりますか？",
    a: "WEB履歴書・職務経歴書、これまでのスカウト・メッセージの記録などがすべて抹消され、復旧できません。ただし、AMBIを通じて人材紹介会社に登録された情報は抹消されないため、削除を希望する場合は各紹介会社への問い合わせが必要です。退会せずに「利用停止」を選ぶこともできます。",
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
  { label: "AMBI 公式サイト", url: "https://en-ambi.com/" },
  { label: "AMBI 会員登録画面（年収400万円以上が対象の表示）", url: "https://en-ambi.com/signup/" },
  { label: "AMBI 転職支援サービス利用規約", url: "https://en-ambi.com/about/agreement/" },
  { label: "AMBI ヘルプ「生年月日を選択できない」（年齢上限）", url: `${HELP}30518310335129` },
  { label: "AMBI ヘルプ「サイトの利用にあたり、料金は発生するか」", url: `${HELP}30223275256601` },
  { label: "AMBI ヘルプ「合格可能性判定とは」", url: `${HELP}30518372914201` },
  { label: "AMBI ヘルプ「合格可能性とそのマークの意味を知りたい」", url: `${HELP}30518359794201` },
  { label: "AMBI ヘルプ「『合格可能性大』の求人へエントリーしたのに断られた」", url: `${HELP}30518413914777` },
  { label: "AMBI ヘルプ「興味ありの残数を増やしたい」", url: `${HELP}30518366112153` },
  { label: "AMBI ヘルプ「スカウト・プラチナスカウトとは」", url: `${HELP}30384699022361` },
  { label: "AMBI ヘルプ「スカウト利用時の公開範囲が知りたい」", url: `${HELP}30385070566809` },
  { label: "AMBI ヘルプ「転職相談や面談を希望したい」", url: `${HELP}30518804630297` },
  { label: "AMBI ヘルプ「退会したい」", url: `${HELP}30518578938009` },
  { label: "エン株式会社 2026年3月期 通期決算説明資料", url: "https://s3-ap-northeast-1.amazonaws.com/enjapanhp/wp-content/uploads/20260514155542/2026.3_4Q_presentation_h1.pdf" },
  { label: "エン株式会社 2027年3月期 第2四半期 決算説明資料（2026年11月12日）", url: "https://corp.en-japan.com/company/ir/2027.3_2Q_presentation_h.pdf" },
  ...milestones.map((m) => ({ label: `エン株式会社 ニュースリリース（${m.d}）`, url: m.url })),
];

const th = "bg-gray-50 text-left px-3 py-2 border-b w-36 whitespace-nowrap";
const td = "px-3 py-2 border-b";
const link = "text-teal hover:underline";

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <Breadcrumb items={[{ name: "エージェント一覧", href: "/review/" }, { name: "AMBI（アンビ）の評判" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            AMBI（アンビ）の評判は？年収400万円以上が対象・合格可能性判定の仕組み・会員数を公式データで確認【2026年12月】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "年収400万円以上", l: "対象（会員登録画面の表示）・年齢は60歳まで" },
              { v: "219,798件", l: "掲載求人数（公式サイト・2026年12月3日表示）" },
              { v: "503万人", l: "ミドルの転職と合算の求職者会員数（前年同期比10.3%増）" },
              { v: "無料", l: "利用料金（公式ヘルプ）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            AMBI（アンビ）は、エン株式会社（2025年10月に エン・ジャパン株式会社 から商号変更）が運営する若手ハイキャリア向けのスカウト転職サービスです。<strong>会員登録画面には「年収400万円以上の方が対象」と表示</strong>され、年齢の上限は60歳です。
            求人に「興味あり」を押すと<strong>企業やヘッドハンターが合格可能性を3段階で返信する仕組み</strong>が特徴ですが、<strong>AMBI自体は転職相談や面談を行っていません</strong>。
          </p>
          <p className="text-xs text-text-muted mt-3">数値は{CHECKED}に公式サイト・公式ヘルプ・決算説明資料・ニュースリリースで当サイトが確認した値です。当サイトでは口コミ・数値の創作は行っていません。</p>
        </div>

        <h2>AMBIの基本データ【{CHECKED}確認】</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className={th}>サービスの種類</th><td className={td}>スカウト型の転職サイト。厚生労働省の人材サービス総合サイトでは、エン株式会社の特定募集情報等提供事業（届出受理番号 51-募-000096）のサービスとして登録</td></tr>
              <tr><th className={th}>運営会社</th><td className={td}>エン株式会社（東京都新宿区西新宿・東証プライム 4849）。2025年10月に エン・ジャパン株式会社 から商号変更</td></tr>
              <tr><th className={th}>開始</th><td className={td}>2017年4月（有価証券報告書の沿革「20代の若手ハイキャリア向け求人サイト『AMBI』をオープン」）</td></tr>
              <tr><th className={th}>対象</th><td className={td}>年収400万円以上（会員登録画面の表示）。年齢の上限は60歳（公式ヘルプ）</td></tr>
              <tr><th className={th}>掲載求人数</th><td className={td}>219,798件（公式サイトのトップ表示・{CHECKED}）</td></tr>
              <tr><th className={th}>求職者会員数</th><td className={td}>AMBI単独の数は非公表。ミドルの転職との合算で503万人（2027年3月期 第2四半期 決算説明資料・前年同期比10.3%増）</td></tr>
              <tr><th className={th}>利用企業数</th><td className={td}>ミドルの転職との合算で10,545社（同・前年同期比5.4%減）</td></tr>
              <tr><th className={th}>求人を出す側</th><td className={td}>企業とヘッドハンター（紹介会社）</td></tr>
              <tr><th className={th}>料金</th><td className={td}>利用者は無料（公式ヘルプ）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          出典：AMBI 公式サイト・会員登録画面・ヘルプ、エン株式会社 有価証券報告書・決算説明資料、厚生労働省 人材サービス総合サイト（令和8年11月1日現在の表示）。
        </p>

        <h2>合格可能性判定の仕組み</h2>
        <p>
          AMBIでは、求人に「★興味あり」を押すと、企業またはヘッドハンター（紹介会社）が職務経歴書を見て、合格可能性を大・中・小の3段階で返信します（<a href={`${HELP}30518372914201`} target="_blank" rel="noopener noreferrer" className={link}>公式ヘルプ</a>）。基本的には1週間以内に返信が来るとされています。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">マーク</th>
                <th className="p-3 text-left rounded-tr-lg">公式ヘルプでの意味</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3 whitespace-nowrap">◎ 合格可能性（大）</td><td className="p-3">企業・ヘッドハンターからエントリーを歓迎されている返信</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 whitespace-nowrap">◯ 合格可能性（中）</td><td className="p-3">職務経歴書の更新を求められている返信（そのままエントリーも可能）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3 whitespace-nowrap">△ 合格可能性（小）</td><td className="p-3">この求人より他に向いている求人があるという返信</td></tr>
            </tbody>
          </table>
        </div>
        <div className="space-y-4 mb-10">
          {[
            { t: "企業とヘッドハンターで意味が違う", d: "企業の場合は「企業がどれくらい会いたいか」、ヘッドハンター（紹介会社）の場合は「客観的にどれくらい書類通過できそうに見えるか」を表すと説明されています。ヘッドハンターの◎は、企業の選考に通ることを示すものではありません。" },
            { t: "◎でも不合格になることがある", d: "公式ヘルプでは、他の候補者も含めて選考した結果、不合格になることは起こり得るとしています。選考に関する問い合わせは、AMBIではなく企業に直接行う仕組みです。" },
            { t: "「興味あり」には回数の上限がある", d: "「興味あり」には残数があり、1か月に1回付与されるほか、毎日のログインや求人へのエントリーなどのアクション、不定期のキャンペーンで増やせるとされています。" },
          ].map((x) => (
            <div key={x.t} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-1 text-sm">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

        <h2>スカウトの仕組みと公開される情報</h2>
        <p className="mb-4">
          スカウトは、職務経歴書を匿名で公開し、AMBIに参画している企業やヘッドハンター（紹介会社）からのアプローチを受ける仕組みです。通常のスカウトとは別に、企業やヘッドハンターが「強く会ってみたいと思った時」に送る「プラチナスカウト」があり、登録したスキルのどこに注目されたかが分かるとされています（<a href={`${HELP}30384699022361`} target="_blank" rel="noopener noreferrer" className={link}>公式ヘルプ</a>）。
        </p>
        <p className="mb-10">
          公開されないのは「氏名」「氏名（カナ）」「生年月日」「現住所」「電話番号」「メールアドレス」で、それ以外の項目は企業・紹介会社に公開されます（<a href={`${HELP}30385070566809`} target="_blank" rel="noopener noreferrer" className={link}>公式ヘルプ</a>）。現在の勤務先に見られたくない場合は、職務経歴書を非公開にする企業・紹介会社を指定する機能を使う方法があります。
        </p>

        <h2>会員数の推移（ミドルの転職との合算）</h2>
        <p>エン株式会社の決算説明資料では、AMBIの会員数は「ミドルの転職」と合算した値で開示されています。AMBI単独の最新の会員数は公表されていません。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">時点</th>
                <th className="p-3 text-right rounded-tr-lg">ミドルの転職・AMBIの求職者登録会員数</th>
              </tr>
            </thead>
            <tbody>
              {members.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className="p-3 text-right">{x.v}万人</td>
                </tr>
              ))}
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy">
                <td className="p-3">2026年9月末（2027年3月期 第2四半期）</td>
                <td className="p-3 text-right">503万人</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※2026年3月期の通期決算説明資料と、2027年3月期 第2四半期 決算説明資料から当サイトで作成しました。</p>
        <p className="mb-4">
          会員数は2021年3月期の222万人から約2.3倍に増えた一方、利用企業数は10,545社と前年同期より5.4%減っています。決算説明資料では「戦略見直しの影響もあり利用企業数は減少」と説明されています。AMBI単独の会員数は、ニュースリリースで次の節目が公表されています。
        </p>
        <ul className="list-disc pl-6 space-y-1 mb-10 text-sm">
          {milestones.map((m) => (
            <li key={m.d}>{m.d}：<a href={m.url} target="_blank" rel="noopener noreferrer" className={link}>{m.t}</a></li>
          ))}
        </ul>

        <h2>利用前に確認しておきたい点</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "AMBI自体は転職相談・面談を行わない", d: "公式ヘルプでは、AMBIは求職者が企業や紹介会社のエージェントと直接つながるサービスで、AMBI自体は転職相談や面談サービスを提供していないと案内されています。相談したい場合は、AMBI上の紹介会社の求人にエントリーする必要があります。" },
            { t: "年収400万円未満の方は支援を受けにくい", d: "会員登録画面には「ご希望に沿うご支援ができない可能性がある」と表示されます。年収400万円未満の方は、年収条件のない転職サイトや転職エージェントを併用すると選択肢が広がります。" },
            { t: "退会しても紹介会社の登録情報は残る", d: "退会するとWEB履歴書・職務経歴書やスカウト・メッセージの記録はすべて抹消され、復旧できません。一方、AMBIを通じて人材紹介会社に登録された情報は抹消されないため、各紹介会社に削除を依頼する必要があります。エン転職など他のエンのサービスを退会しても、AMBIは退会になりません。" },
            { t: "1年以上ログインしないと登録が抹消される場合がある", d: "転職支援サービス利用規約第12条では、会員画面に1年以上ログインがない場合は自動的に登録を抹消される場合があると定められています。" },
          ].map((x) => (
            <div key={x.t} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-1 text-sm">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

        <h2>AMBIが向いている人・他のサービスが合う人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">向いている人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>年収400万円以上で、年収アップを狙う20〜30代の方</li>
              <li>応募前に書類が通りそうかの感触を知りたい方</li>
              <li>匿名の職務経歴書で企業やヘッドハンターからのスカウトを受けたい方</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">他のサービスが合う人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>担当者に相談しながら進めたい方 →<Link href="/review/recruit-agent/" className="text-teal underline">リクルートエージェント</Link>・<Link href="/review/doda/" className="text-teal underline">doda</Link></li>
              <li>ハイクラスのスカウトを広く受けたい方 →<Link href="/review/bizreach/" className="text-teal underline">ビズリーチ</Link>・<Link href="/review/recruit-direct-scout/" className="text-teal underline">リクルートダイレクトスカウト</Link></li>
              <li>同じ運営会社の求人サイトを見たい方 →<Link href="/review/en-tenshoku/" className="text-teal underline">エン転職</Link></li>
            </ul>
          </div>
        </div>

        <h2>AMBI（アンビ） よくある質問</h2>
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
          AMBIは、年収400万円以上・60歳までの方を対象としたエン株式会社のスカウト転職サービスで、掲載求人は219,798件（{CHECKED}表示）です。合格可能性判定で応募前に感触を確かめられる一方、判定は選考結果を約束するものではなく、AMBI自体は相談・面談を行いません。
          担当者の支援を受けたい場合は、<Link href="/review/" className="text-teal underline">転職エージェント</Link>との併用をご検討ください。
        </p>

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
