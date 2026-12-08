import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "リクナビNEXTの評判は？運営は2025年4月からIndeed Japan・ヘルプの閲覧数で多いのは退会とメール配信【公式情報で確認】",
  description:
    "リクナビNEXTの評判を、公式ヘルプと厚生労働省の届出情報で確認しました。2025年4月から運営はIndeed Japan株式会社です。公式ヘルプのよくある質問の閲覧数では、退会（約128万ビュー）とメールサービス関連が上位でした。オファーの仕組み・企業ブロック・料金も整理しています。",
  alternates: { canonical: "/review/rikunabi-next/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "リクナビNEXTの評判は？運営会社・オファーの仕組み・ヘルプの閲覧数を公式情報で確認",
    description: "Indeed Japan株式会社が提供する転職サイト「リクナビNEXT」を一次情報で確認しています。",
  },
};

const CHECKED = "2026年12月8日";
const link = "text-teal font-bold hover:underline";
const n = (v: number) => v.toLocaleString("ja-JP");

// リクナビNEXT ヘルプトップ「よくあるご質問」に表示されていた閲覧数（2026年12月8日）
const HELP_VIEWS = [
  { q: "リクナビNEXTの退会について", v: 1276646, cat: "退会" },
  { q: "メールサービスの種類を確認したい", v: 1136268, cat: "メール" },
  { q: "リクナビNEXTからのメール配信を停止したい", v: 1071285, cat: "メール" },
  { q: "オファーとは", v: 220469, cat: "オファー" },
  { q: "登録しているメールアドレス（リクルートID）や電話番号等を変更したい", v: 174268, cat: "登録情報" },
  { q: "リクナビNEXTを退会したはずなのにメールサービスが届く", v: 118357, cat: "メール" },
  { q: "ログインできない", v: 88843, cat: "ログイン" },
  { q: "レジュメの確認・編集方法", v: 85647, cat: "レジュメ" },
  { q: "マッチ分析機能とは？", v: 49367, cat: "機能" },
  { q: "LINE連携について", v: 27682, cat: "LINE" },
];
const mailTotal = HELP_VIEWS.filter((x) => x.cat === "メール").reduce((a, x) => a + x.v, 0);
const top10Total = HELP_VIEWS.reduce((a, x) => a + x.v, 0);

const faqData = [
  {
    q: "リクナビNEXTの運営会社はどこですか？",
    a: "2025年4月1日から、リクナビNEXTの提供会社は株式会社リクルートからIndeed Japan株式会社に変わりました（株式会社リクルートのお知らせ）。厚生労働省の人材サービス総合サイトでも、Indeed Japan株式会社の特定募集情報等提供事業（届出受理番号51-募-000177）のサービスとしてリクナビNEXTが登録されています。",
  },
  {
    q: "リクナビNEXTは無料ですか？",
    a: "公式ヘルプに「サイト利用、応募のための登録料や会費などは不要です」とあり、マイページ・応募・企業とのメッセージ・オファーなどの機能を無料で利用できます。",
  },
  {
    q: "リクナビNEXTとリクルートエージェントは同じサービスですか？",
    a: "別のサービスです。公式ヘルプでは、リクルートエージェントは株式会社インディードリクルートパートナーズが運営し、「リクナビNEXTとは別サービス」と説明されています。リクナビNEXTは自分で求人を探して応募する転職サイト、リクルートエージェントはキャリアアドバイザーから求人の紹介を受ける職業紹介サービスです。",
  },
  {
    q: "今の勤務先にレジュメを見られることはありますか？",
    a: "「企業ブロック設定」で、特定の企業から検索・閲覧・オファー送信をされないようレジュメを非公開にできます。ただし公式ヘルプには、転職エージェントからの紹介として、ブロックした企業のオファーが届く可能性があると書かれています（その場合も求人企業にレジュメや転職状況は公開されないとしています）。",
  },
  {
    q: "メールが多い場合はどうすればよいですか？",
    a: "公式ヘルプに「リクナビNEXTからのメール配信を停止したい」「メールサービスの種類を確認したい」の案内があり、種類ごとに配信を設定できます。この2件と「退会したはずなのにメールサービスが届く」を合わせた閲覧数は、ヘルプトップのよくある質問の上位10件の合計の半分以上（約55%）を占めていました（当サイト計算）。",
  },
  {
    q: "リクナビNEXTの求人数はどのくらいですか？",
    a: `${CHECKED}の確認時点では、リクナビNEXTのサイト全体がメンテナンス中で、現在の求人数を確認できませんでした。インターネットアーカイブに保存された2026年8月16日のトップページでは「掲載求人数 1,760,000 件以上」と表示されています。最新の件数は公式サイトでご確認ください。`,
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "株式会社リクルート「2025年4月1日より提供会社が変更となる対象サービス」", url: "https://www.recruit.co.jp/privacy/notice/250303_list/" },
  { label: "Indeed Japan株式会社 会社概要", url: "https://jp.indeed.com/careers/about" },
  { label: "厚生労働省 人材サービス総合サイト（特定募集情報等提供事業者 51-募-000177）", url: "https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/GICB101010.do?action=initDisp&screenId=GICB101010" },
  { label: "リクナビNEXT ヘルプトップ（よくあるご質問・閲覧数）", url: "https://help.next.rikunabi.com/s/" },
  { label: "リクナビNEXT ヘルプ「リクナビNEXT 機能のご紹介」（料金・機能）", url: "https://help.next.rikunabi.com/s/article/000025515" },
  { label: "リクナビNEXT ヘルプ「オファー」「ダイレクトオファー」について", url: "https://help.next.rikunabi.com/s/article/000025513" },
  { label: "リクナビNEXT ヘルプ「オファーを待つ」の掲載期間", url: "https://help.next.rikunabi.com/s/article/000025506" },
  { label: "リクナビNEXT ヘルプ「グッドポイント診断」", url: "https://help.next.rikunabi.com/s/article/000025367" },
  { label: "リクナビNEXT ヘルプ「リクナビNEXTの退会について」", url: "https://help.next.rikunabi.com/s/article/000025372" },
  { label: "リクナビNEXT ヘルプ「リクルートIDのご利用について」", url: "https://help.next.rikunabi.com/s/article/000025417" },
  { label: "リクナビNEXT ヘルプ 転職支援サービス（リクルートエージェントとの関係）", url: "https://help.next.rikunabi.com/s/article/000025537" },
  { label: "リクナビNEXT ヘルプ 応募時に利用するIndeedのシステムと規約", url: "https://help.next.rikunabi.com/s/article/000029641" },
  { label: "リクナビNEXT ヘルプ「マッチ分析機能とは？」", url: "https://help.next.rikunabi.com/s/article/000032386" },
  { label: "インターネットアーカイブ リクナビNEXT トップページ（2026年8月16日保存）", url: "https://web.archive.org/web/20260816231022/https://next.rikunabi.com/" },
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
      <Breadcrumb items={[{ name: "エージェント一覧", href: "/review/" }, { name: "リクナビNEXTの評判" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            リクナビNEXTの評判は？運営は2025年4月からIndeed Japan・ヘルプの閲覧数で多いのは退会とメール配信【公式情報で確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "Indeed Japan", l: "提供会社（2025年4月1日〜）" },
              { v: "無料", l: "求職者の登録料・会費（公式ヘルプ）" },
              { v: `${n(HELP_VIEWS[0].v)}`, l: `ヘルプ「退会について」の閲覧数（${CHECKED}の表示）` },
              { v: `約${Math.round((mailTotal / top10Total) * 100)}%`, l: "よくある質問の上位10件の閲覧数に占めるメール関連3件（当サイト計算）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            リクナビNEXTは、自分で求人を探して応募する無料の転職サイトです。<strong>2025年4月1日から提供会社は株式会社リクルートからIndeed Japan株式会社に変わり</strong>、求人への応募にはIndeedのシステムが使われています。
            企業や転職エージェントからの「オファー」を受け取る機能もありますが、担当者が求人を紹介するリクルートエージェントとは別のサービスです。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            公式ヘルプの「よくあるご質問」に表示されている閲覧数を当サイトで集計すると、最も多いのは<strong>「退会について」（{n(HELP_VIEWS[0].v)}ビュー）</strong>で、メール配信に関する3件の合計は{n(mailTotal)}ビューでした。利用者がつまずきやすい点として、メール設定と退会の手順をこのページで整理しています。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}にリクナビNEXTの公式ヘルプ・株式会社リクルートのお知らせ・厚生労働省の人材サービス総合サイトで確認した内容です。確認時点でリクナビNEXT本体のサイトはメンテナンス中でした。当サイトでは口コミ・評価点の創作や、出典のない体験談の掲載はしていません。
          </p>
        </div>

        <h2>リクナビNEXTの基本データ【{CHECKED}確認】</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className={th}>提供会社</th><td className={td}>Indeed Japan株式会社（2025年4月1日〜。それ以前は株式会社リクルート）。本社 東京都千代田区丸の内1-9-2 グラントウキョウサウスタワー、2013年10月設立（Indeed Japan 会社概要）</td></tr>
              <tr><th className={th}>サービスの形</th><td className={td}>転職サイト（求人検索・応募・企業とのメッセージ）＋企業・転職エージェントからのオファー</td></tr>
              <tr><th className={th}>届出</th><td className={td}>特定募集情報等提供事業 届出受理番号 51-募-000177（Indeed Japan株式会社・令和4年10月26日受理）。サービス名称の一つとしてリクナビNEXTを登録（人材サービス総合サイト・令和8年11月1日現在）</td></tr>
              <tr><th className={th}>利用料</th><td className={td}>無料（「サイト利用、応募のための登録料や会費などは不要です」公式ヘルプ）</td></tr>
              <tr><th className={th}>ログイン</th><td className={td}>リクルートID（じゃらん・HOTPEPPER・SUUMOなどと共通）</td></tr>
              <tr><th className={th}>応募の仕組み</th><td className={td}>求人への応募にIndeedのシステムを利用（応募時にIndeed利用規約・プライバシー規約などに同意）</td></tr>
              <tr><th className={th}>求人数</th><td className={td}>確認時点はサイトがメンテナンス中のため未確認。2026年8月16日保存のトップページでは「掲載求人数 1,760,000 件以上」</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          求人数は、インターネットアーカイブに保存された公式トップページの表示で、{CHECKED}時点の件数ではありません。集計の定義（重複の扱いなど）は公式ページに記載がありませんでした。
        </p>

        <h2>公式ヘルプでよく見られている質問（閲覧数）</h2>
        <p>リクナビNEXTのヘルプトップ「よくあるご質問」に表示されている各記事の閲覧数を、多い順に10件並べました（{CHECKED}の表示）。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">質問</th>
                <th className="p-3 text-left">分類</th>
                <th className="p-3 text-right rounded-tr-lg">閲覧数</th>
              </tr>
            </thead>
            <tbody>
              {HELP_VIEWS.map((x) => (
                <tr key={x.q} className={`border-b border-gray-100 ${x.cat === "メール" || x.cat === "退会" ? "bg-teal/5" : ""}`}>
                  <td className="p-3">{x.q}</td>
                  <td className="p-3 whitespace-nowrap">{x.cat}</td>
                  <td className="p-3 text-right whitespace-nowrap">{n(x.v)}ビュー</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※出典：<a href="https://help.next.rikunabi.com/s/" target="_blank" rel="nofollow noopener noreferrer" className="hover:underline">リクナビNEXT ヘルプトップ</a>（{CHECKED}確認）。分類は当サイトが付けたものです。閲覧数は記事の公開からの累計とみられ、公開時期の違いで差が出ます。
        </p>
        <p className="mb-10">
          上位3件はいずれも100万ビューを超え、「退会」と「メール」に関する記事です。メール関連3件の合計{n(mailTotal)}ビューは、上位10件の合計（{n(top10Total)}ビュー）の約{Math.round((mailTotal / top10Total) * 100)}%にあたります（当サイト計算）。
          閲覧数は不満の数ではありませんが、メールの種類と配信の設定、退会の手順を確認したい利用者が多いことは読み取れます。登録後はマイページでメールサービスの配信設定を確認しておくと、受信が多すぎる状態を避けやすくなります。
        </p>

        <h2>オファーの仕組みとレジュメの公開範囲</h2>
        <div className="space-y-4 mb-4">
          {[
            { t: "オファー", d: "企業が設定した条件などに基づいて届くオファーです。「オファーを待つ」への掲載期間は3ヵ月間で、受信から3ヵ月が経過すると自動で削除されます。" },
            { t: "ダイレクトオファー", d: "利用すると、企業・転職エージェントに対してレジュメが匿名で公開されます。氏名・生年月日・性別・メールアドレス・電話番号・住所は非公開ですが、生年月日から自動算出された年齢は公開されます。" },
            { t: "企業ブロック設定", d: "レジュメを公開したくない特定の企業に対し、検索・閲覧・オファーの送信をされないようにできます（マイページ →「オファーに関する設定」→［企業ブロック設定］）。転職エージェントからの紹介としてブロックした企業のオファーが届く可能性はあるものの、その企業にレジュメや転職状況は公開されないとされています。" },
            { t: "グッドポイント診断・マッチ分析", d: "グッドポイント診断は18種類の特徴から5つの強みを診断するもので、所要時間は約30分、受検は1人1回限りです（2025年5月のリニューアルで以前の受検データは削除）。マッチ分析はAIが求人とのマッチングしそうな点を自動で生成する機能で、レジュメや求人にない情報が表示される場合があると注意書きがあります。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mb-10">
          リクナビNEXT自体は求人情報を提供するサービスで、書類添削や面接対策などの個別支援はありません。担当者の支援を受けたい場合は、別サービスの<Link href="/review/recruit-agent/" className={link}>リクルートエージェント</Link>など転職エージェントの利用もあわせて検討するとよいでしょう。
        </p>

        <h2>利用前に確認しておきたいこと</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li>提供会社がIndeed Japan株式会社に変わったため、応募時にはIndeedの利用規約・プライバシー規約への同意が必要です。ログインは引き続きリクルートIDを使います。</li>
          <li>退会はサイト上で本人が手続きします（マイページ下部の「リクナビNEXTからの退会手続き」）。退会後もメールが届く場合の案内がヘルプに別途あります。</li>
          <li>ダイレクトオファーを使うと、匿名でも年齢・職務経歴は企業や転職エージェントに見えます。今の勤務先や取引先は企業ブロック設定に入れておくと安心です。</li>
          <li>公式ヘルプには「リクナビNEXTを装った不審なサイト・メール・電話にご注意ください」の案内も掲載されています。</li>
        </ul>

        <h2>リクナビNEXTが向いている人・ほかのサービスも検討したい人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">向いている人</h3>
            <ul className="list-disc pl-5 text-sm space-y-1">
              <li>自分のペースで求人を検索して応募したい方</li>
              <li>匿名のレジュメで企業や転職エージェントからのオファーを受けたい方</li>
              <li>すでにリクルートIDを持っている方</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">ほかのサービスも検討したい人</h3>
            <ul className="list-disc pl-5 text-sm space-y-1">
              <li>担当者から求人の紹介を受けたい方 →<Link href="/review/recruit-agent/" className="text-teal underline">リクルートエージェント</Link></li>
              <li>サイトとエージェントを一体で使いたい方 →<Link href="/review/doda/" className="text-teal underline">doda</Link></li>
              <li>取材記事つきの求人サイトを比べたい方 →<Link href="/review/en-tenshoku/" className="text-teal underline">エン転職</Link></li>
            </ul>
          </div>
        </div>

        <h2>リクナビNEXT よくある質問</h2>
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
          リクナビNEXTは、2025年4月からIndeed Japan株式会社が提供する無料の転職サイトで、応募にはIndeedのシステムが使われています。公式ヘルプの閲覧数では退会とメール配信の記事が上位を占めており、登録後のメール設定と企業ブロック設定を最初に確認しておくのがおすすめです。
          求人数は確認時点でサイトがメンテナンス中のため未確認です。担当者の支援が必要な場合は、転職エージェントと併用して判断するとよいでしょう。
        </p>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/review/recruit-agent/" className={link}>リクルートエージェントの評判</Link></li>
          <li><Link href="/review/doda/" className={link}>dodaの評判</Link></li>
          <li><Link href="/review/en-tenshoku/" className={link}>エン転職の評判</Link></li>
          <li><Link href="/review/nikkei-tenshoku/" className={link}>日経転職版の評判</Link></li>
          <li><Link href="/review/recruit-direct-scout/" className={link}>リクルートダイレクトスカウトの評判</Link></li>
          <li><Link href="/review/" className={link}>転職エージェント一覧</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">インターネットアーカイブを除き、いずれも{CHECKED}に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="nofollow noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
