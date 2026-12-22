import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "日経転職版の評判は？求人413,807件の年収帯別の件数と運営会社・スカウトの仕組みを公式情報で確認【2026年12月】",
  description:
    "日経転職版（運営：株式会社日経HR）の求人件数413,807件を、年収の検索条件ごとに当サイトで数えました（800万円以上195,452件）。料金・日経IDの要否・4種類のスカウト・2026年12月10日の規約改定も公式情報で解説しています。",
  alternates: { canonical: "/review/nikkei-tenshoku/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "日経転職版の評判は？年収帯別の求人件数と運営会社・スカウトの仕組みを公式情報で確認【2026年12月】",
    description: "日本経済新聞社グループの株式会社日経HRが運営する転職サイト「日経転職版」を一次情報で確認しています。",
  },
};

const CHECKED = "2026年12月7日";
const link = "text-teal font-bold hover:underline";
const TOTAL = 413807;

// 日経転職版の求人件数API（career.nikkei.com/api/v1.0/search/jobcount?incomeFrom=<万円>）で取得した件数（2026年12月7日）
const bands = [
  { k: "400万円以上", v: 408453 },
  { k: "600万円以上", v: 328428 },
  { k: "800万円以上", v: 195452 },
  { k: "1,000万円以上", v: 108402 },
  { k: "1,500万円以上", v: 24606 },
  { k: "2,000万円以上", v: 9963 },
];
const pct = (a: number, b: number) => `${((a / b) * 100).toFixed(1)}%`;
const n = (v: number) => v.toLocaleString("ja-JP");

const faqData = [
  {
    q: "日経転職版の評判は良いですか、悪いですか？",
    a: "当サイトでは、出典を確認できない口コミの集計は掲載していません。客観的に確認できる事実として、日経転職版のトップページには2026年12月7日時点で413,807件の求人件数が表示されており、年収の検索条件を「800万円以上」にした件数は195,452件（当サイト計算で約47.2%）でした。運営会社の株式会社日経HRは、2025年6月のリリースで「会員の3人に1人が年収800万円以上」と公表しています。",
  },
  {
    q: "日経転職版はどこが運営していますか？",
    a: "株式会社日経HRです（利用規約 第1条）。日経HRの会社概要では、株主は株式会社日本経済新聞社（92.3%）と株式会社日経BP（7.7%）で、設立は1979年3月1日です。日経転職版は2020年に開設され、それまでの「日経キャリアNET」事業は終了しています（日経HR 沿革）。",
  },
  {
    q: "日経転職版の利用は無料ですか？",
    a: "無料です。利用規約 第3条に「本サービスの利用は無料です。」と記載されています。なお、2026年12月10日施行の改定後の規約では、会員の登録・利用の対価として日経HRが会員に金銭等を提供しないことが追記されています。",
  },
  {
    q: "登録に日経IDは必要ですか？",
    a: "必要です。利用規約 第3条では、日経IDを取得したうえで本サービスに定める方法に従って登録するよう定めています。日経転職版を退会しても日経IDは退会にならないため、日経IDを削除したい場合は別に手続きが必要です。",
  },
  {
    q: "どのようなスカウトが届きますか？",
    a: "公式のスカウトの説明ページでは、ゴールドスカウト・求人スカウト・面談オファー・カジュアル面談の4種類が案内されています。企業や転職エージェントには氏名・メールアドレス・住所・電話番号などの個人を特定する情報は公開されず、スカウトを受け取らない設定や、特定の企業からのスカウトをブロックする設定もできます。",
  },
  {
    q: "日経新聞社の個人情報漏洩の影響はありますか？",
    a: "日経HRは2026年10月18日に、日本経済新聞社のシステムへの不正アクセスによる個人情報漏洩について、日経HRのサービスの利用者の情報も一部含まれている可能性があると発表しました。10月28日の続報では、10月21日以降に日本経済新聞社から対象者へ順次個別に連絡しているとしています。日経転職版の利用者が対象かどうかは、日経HRのお知らせと日本経済新聞社からの連絡で確認してください。",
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
  { label: "日経転職版 トップページ（求人件数の表示）", url: "https://career.nikkei.com/" },
  { label: "日経転職版 利用規約（第1条 運営・第3条 無料・日経ID）", url: "https://career.nikkei.com/kiyaku/kiyaku.html" },
  { label: "日経転職版 利用規約改定のお知らせ（2026年12月10日施行）", url: "https://career.nikkei.com/info/261201/" },
  { label: "日経転職版 サービス紹介（ファスト・マッチ・AGENTセレクション・求人登録案件数）", url: "https://career.nikkei.com/guide/intro/" },
  { label: "日経転職版 スカウトの説明（4種類のスカウト）", url: "https://career.nikkei.com/guide/scout/" },
  { label: "日経転職版 転職エージェント一覧（参画社数の表示）", url: "https://career.nikkei.com/agent/list/" },
  { label: "株式会社日経HR 会社概要（株主・許可番号・届出受理番号）", url: "https://www.nikkeihr.co.jp/company/about/" },
  { label: "株式会社日経HR 沿革", url: "https://www.nikkeihr.co.jp/company/history/" },
  { label: "株式会社日経HR ニュース「日経転職版」アプリをリリース（2025年6月27日）", url: "https://www.nikkeihr.co.jp/news/2025/0627614.html" },
  { label: "株式会社日経HR ニュース 個人情報漏洩に関するお知らせ（2026年10月18日）", url: "https://www.nikkeihr.co.jp/news/2026/1018640.html" },
  { label: "株式会社日経HR ニュース 個人情報漏洩に関する続報（2026年10月28日）", url: "https://www.nikkeihr.co.jp/news/2026/1028644.html" },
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
      <Breadcrumb items={[{ name: "エージェント一覧", href: "/review/" }, { name: "日経転職版の評判" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            日経転職版の評判は？求人413,807件の年収帯別の件数と運営会社・スカウトの仕組みを公式情報で確認【2026年12月】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: `${n(TOTAL)}件`, l: `求人件数（トップページの表示・${CHECKED}）` },
              { v: pct(195452, TOTAL), l: "年収800万円以上の条件に当たる求人の割合（当サイト計算）" },
              { v: "209社", l: "参画している転職エージェント（一覧ページの表示）" },
              { v: "無料", l: "求職者の利用料（利用規約 第3条）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            日経転職版は、日本経済新聞社グループの<strong>株式会社日経HRが運営する無料の転職サイト</strong>です。2020年に「日経キャリアNET」の後継として開設され、求人への応募に加えて、企業や転職エージェントからスカウトを受け取れます。
            トップページには{CHECKED}時点で<strong>{n(TOTAL)}件</strong>の求人件数が表示され、年収の検索条件を「800万円以上」にすると{n(195452)}件（{pct(195452, TOTAL)}）、「1,000万円以上」では{n(108402)}件（{pct(108402, TOTAL)}）でした（当サイト計算）。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            登録には日経IDが必要です。2026年10月には日本経済新聞社のシステムへの不正アクセスによる個人情報漏洩が発表され、日経HRのサービス利用者の情報も一部含まれている可能性があるとされています。利用前に確認しておきたい点として、このページで整理しています。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に日経転職版の公式サイト・利用規約・株式会社日経HRの公式サイトで確認した内容です。当サイトでは口コミ・評価点の創作や、出典のない体験談の掲載はしていません。
          </p>
        </div>

        <h2>日経転職版の基本データ【{CHECKED}確認】</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className={th}>運営会社</th><td className={td}>株式会社日経HR（利用規約 第1条）。株主は株式会社日本経済新聞社92.3%・株式会社日経BP 7.7%、設立1979年3月1日（会社概要）</td></tr>
              <tr><th className={th}>開設</th><td className={td}>2020年（「日経キャリアNET」事業を終了して開設・日経HR 沿革）。2025年6月27日にスマートフォンアプリを公開</td></tr>
              <tr><th className={th}>サービスの形</th><td className={td}>転職サイト（求人検索・応募）＋企業・転職エージェントからのスカウト。規約上、日経HRは個別の雇用契約の仲介をしないとしています</td></tr>
              <tr><th className={th}>届出・許可</th><td className={td}>特定募集情報等提供事業 届出受理番号 51－募－000152、優良募集情報等提供事業者 認定番号 2301015（01）1030、有料職業紹介事業 13－ユ－301393（いずれも日経HRの会社概要の記載で、会社全体の番号）</td></tr>
              <tr><th className={th}>利用料</th><td className={td}>無料（利用規約 第3条）</td></tr>
              <tr><th className={th}>登録に必要なもの</th><td className={td}>日経ID（利用規約 第3条）。登録項目は氏名・生年月日・現住所・経験業種・経験職種・現在の年収・希望年収・最終学歴など（第12条）</td></tr>
              <tr><th className={th}>参画エージェント</th><td className={td}>転職エージェント一覧に209件（{CHECKED}の表示）</td></tr>
              <tr><th className={th}>規約の改定</th><td className={td}>2026年12月10日に一部改定（個人情報の取り扱い・禁止事項・免責などの見直し）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          求人件数の公式の表記は、サービス紹介ページで「約30万件以上（2026年1月現在）」、2025年6月27日のリリースで「37万件以上（2025年6月時点）」と、ページによって時点と数字が異なります。このページではトップページに表示されていた件数（{CHECKED}）を使っています。
        </p>

        <h2>年収の条件ごとの求人件数</h2>
        <p>日経転職版の求人検索で使われている件数取得の仕組みに、年収の下限の条件を指定して取得した件数です（{CHECKED}取得）。割合はトップページの求人件数（{n(TOTAL)}件）に対する当サイト計算です。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年収の条件</th>
                <th className={thc}>件数</th>
                <th className="p-3 text-right rounded-tr-lg">求人件数全体に対する割合</th>
              </tr>
            </thead>
            <tbody>
              {bands.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className={thc}>{n(x.v)}件</td>
                  <td className={thc}>{pct(x.v, TOTAL)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※年収の条件は求人に記載された年収の幅で判定されるため、「800万円以上」の件数には、年収の上限が800万円以上で下限がそれより低い求人も含まれる可能性があります。条件ごとの判定方法は公式に説明されていないため、割合は目安としてご覧ください。</p>
        <p className="mb-10">
          年収の条件を「600万円以上」にすると全体の{pct(328428, TOTAL)}、「800万円以上」で{pct(195452, TOTAL)}、「1,000万円以上」で{pct(108402, TOTAL)}が残ります（当サイト計算）。「1,500万円以上」は{n(24606)}件（{pct(24606, TOTAL)}）、「2,000万円以上」は{n(9963)}件（{pct(9963, TOTAL)}）でした。
          日経HRが「ハイクラス人材向け転職サイト」と位置づけているとおり、年収800万円以上の条件に当たる求人が半数近くを占めています。一方で、年収400万円以上の条件でも{pct(408453, TOTAL)}が当たり、年収600万円未満の求人を探す用途にも使えます。
        </p>

        <h2>スカウトと転職エージェントの紹介の仕組み</h2>
        <div className="space-y-4 mb-4">
          {[
            { t: "4種類のスカウト", d: "公式の説明ページでは、送信数に制限がある「ゴールドスカウト」、応募してほしい求人が添付された「求人スカウト」、転職エージェントのコンサルタントからの「面談オファー」、選考前に話をする「カジュアル面談」の4種類が案内されています。職務経歴を500文字以上にするとスカウトが届く確率が高まるとも説明されています。" },
            { t: "個人を特定する情報は公開されない", d: "企業・転職エージェントが見られるのは匿名のプロフィールで、氏名・メールアドレス・住所・電話番号などは公開されません。会員専用ページでスカウトを受け取らない設定や、特定の企業をブロックする設定ができます（利用規約 第12条・スカウトの説明ページ）。" },
            { t: "ファスト・マッチとAGENTセレクション", d: "ファスト・マッチは、登録後に経験に強みを持つ転職エージェント最大5社とマッチングする仕組みで、「すべての会員に提供するサービスではございません」と注記されています。AGENTセレクションは、最大5社の転職エージェントに一括でエントリーできる機能です。" },
          ].map((x) => (
            <div key={x.t} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-1 text-sm">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mb-10">
          日経転職版自体は求人情報を提供するサービスで、内定までの面談・推薦は、スカウトを送った企業や参画している転職エージェントとのやり取りになります。担当者による書類添削や面接対策を中心に受けたい場合は、転職エージェントを直接利用する方法と比べて検討するとよいでしょう。
        </p>

        <h2>利用前に確認しておきたいこと</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li>2026年10月18日、日経HRは日本経済新聞社のシステムへの不正アクセスによる個人情報漏洩について、日経HRのサービス利用者の情報も一部含まれている可能性があると発表しました。10月28日の続報では、10月21日以降に日本経済新聞社から順次個別に連絡しているとしています（{CHECKED}時点の公表内容）。</li>
          <li>利用規約は2026年12月10日に改定されます。改定後の規約では、登録・利用の対価として会員に金銭等を提供しないことが追記されています。</li>
          <li>日経転職版を退会しても日経IDは退会になりません（利用規約）。</li>
          <li>サービス紹介ページには「ユーザーの声」が掲載されていますが、氏名や時期の記載がないため、当サイトでは評判の根拠として扱っていません。</li>
        </ul>

        <h2>日経転職版が向いている人・ほかのサービスも検討したい人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">向いている人</h3>
            <ul className="list-disc pl-5 text-sm space-y-1">
              <li>年収800万円以上の求人を中心に、自分のペースで探したい方</li>
              <li>企業や転職エージェントからのスカウトで、市場での評価を確かめたい方</li>
              <li>すでに日経IDを持っている方</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">ほかのサービスも検討したい人</h3>
            <ul className="list-disc pl-5 text-sm space-y-1">
              <li>ヘッドハンターのスカウトを幅広く受けたい方 →<Link href="/review/bizreach/" className="text-teal underline">ビズリーチ</Link></li>
              <li>企業から直接スカウトを受けたい方 →<Link href="/review/recruit-direct-scout/" className="text-teal underline">リクルートダイレクトスカウト</Link></li>
              <li>担当者の支援を受けて進めたい方 →<Link href="/review/jac/" className="text-teal underline">JACリクルートメント</Link></li>
            </ul>
          </div>
        </div>

        <h2>日経転職版 よくある質問</h2>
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
          日経転職版は、株式会社日経HRが運営する無料の転職サイトで、{CHECKED}時点の求人件数は{n(TOTAL)}件、年収800万円以上の条件に当たる求人はその約47%でした（当サイト計算）。
          スカウトは4種類あり、個人を特定する情報は公開されません。登録には日経IDが必要で、2026年10月の個人情報漏洩の発表と12月10日の規約改定もあわせて確認したうえで、他の転職サイト・スカウトサービスと比べて利用を判断するとよいでしょう。
        </p>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/knowledge/tenshoku-site-koshinbi/" className="text-teal font-bold hover:underline">転職サイトの更新日一覧（曜日・掲載期間）</Link></li>
          <li><Link href="/review/bizreach/" className={link}>ビズリーチの評判</Link></li>
          <li><Link href="/review/recruit-direct-scout/" className={link}>リクルートダイレクトスカウトの評判</Link></li>
          <li><Link href="/knowledge/yakuzaishi-tenshoku-site-erabikata/" className={link}>薬剤師の転職サイトの選び方（転職サイトの確認項目）</Link></li>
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
