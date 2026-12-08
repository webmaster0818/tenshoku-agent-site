import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/bizreach-premium-stage/" },
  title: "ビズリーチのプレミアムステージとは？料金はWeb決済30日5,478円・無料プランとの違いは2つのコンテンツだけ【公式FAQ・利用規約で確認】",
  description:
    "ビズリーチの有料プラン「プレミアムステージ」を公式FAQ・利用規約・有価証券報告書で確認しました。料金、無料のスタンダードステージとの違い、1週間の無料体験と自動更新の停止期限、返金の扱いを決済方法別に整理しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ビズリーチのプレミアムステージとは？料金・無料プランとの違い・解約の期限",
    description: "料金はWeb決済30日5,478円、App Store決済月5,500円です。無料プランとの違いと自動更新の停止期限を公式情報で確認しています。",
  },
};

const CHECKED = "2026年12月9日";
const link = "text-teal font-bold hover:underline";
const n = (v: number) => v.toLocaleString("ja-JP");

// 公式の料金（税込）
const WEB = 5478; // 30日
const APP = 5500; // 1か月
// 当サイト計算：1年（365日）利用した場合の目安
const webYear = Math.round((WEB / 30) * 365);
const appYear = APP * 12;
const webDay = WEB / 30;
const appDay = appYear / 365;

// Visional 有価証券報告書 第7期（2026年7月期）BizReach事業の指標
const KPI = [
  { k: "スカウト可能会員数", a: "353万人以上", b: "307万人以上" },
  { k: "利用ヘッドハンター数", a: "9,500人以上", b: "9,000人以上" },
  { k: "累計導入企業数", a: "45,800社以上", b: "38,100社以上" },
];

const faq = [
  {
    q: "ビズリーチのプレミアムステージの料金はいくらですか？",
    a: `Web決済は30日${n(WEB)}円（税込）、iOSアプリのApp Store決済は月${n(APP)}円（税込）です（公式のプレミアム案内ページ・${CHECKED}確認）。キャンペーンなどで配られるプレミアムチケットを使う場合は無料です。`,
  },
  {
    q: "無料のスタンダードステージと何が違いますか？",
    a: "公式FAQの比較では、スタンダードステージでも求人の閲覧・応募とスカウトの閲覧・返信ができます。プレミアムステージで加わるのは「シゴト観診断」と「ビズリーチキャリアコンシェルジュ」の利用です。",
  },
  {
    q: "プレミアムステージの無料体験はありますか？",
    a: "公式FAQに「ビズリーチ会員であればどなたでも1回限り、『プレミアムステージ』を1週間無料で体験することができます」とあります。Web決済はクレジットカードの登録が必要で、6日目までに自動更新を停止しないと有料に切り替わります。App Store決済の期限は5日目までです。",
  },
  {
    q: "プレミアムステージを解約したら返金されますか？",
    a: "公式FAQには「支払い後（自動更新後）の返金には対応しておりません」とあり、利用規約 第23条でも途中で終了した場合の日割りの払い戻しは行わないと定めています（同社の責めに帰すべき事由がある場合を除く）。App Store決済の返金はAppleへの問い合わせになります。",
  },
  {
    q: "プレミアムステージをやめたらスカウトに返信できなくなりますか？",
    a: "公式のプレミアム案内ページに「有料の期間が終了しても、プラチナスカウトの返信など、ビズリーチのスタンダードステージ会員向け機能は利用可能です」と記載されています。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "ビズリーチ よくある質問（利用プラン・無料体験・自動更新の停止・返金）", url: "https://www.bizreach.jp/faq/" },
  { label: "ビズリーチ プレミアム案内ページ（料金・シゴト観診断・キャリアコンシェルジュ）", url: "https://www.bizreach.jp/lp/premium/" },
  { label: "ビズリーチ 公式コラム「ビズリーチとは」（2026年11月更新）", url: "https://www.bizreach.jp/column/introduction-05/" },
  { label: "ビズリーチ 利用規約（2025年3月26日改訂）", url: "https://www.bizreach.jp/pages/service/rules/" },
  { label: "ビズリーチ 特定商取引法に基づく表記", url: "https://www.bizreach.jp/pages/service/laws/" },
  { label: "株式会社Visional 有価証券報告書 第7期（2026年7月期・EDINET）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100Z8ZJ.pdf" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "ビズリーチのプレミアムステージ" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ビズリーチのプレミアムステージとは？料金はWeb決済30日5,478円・無料プランとの違いは2つのコンテンツだけ【公式FAQ・利用規約で確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: `${n(WEB)}円`, l: "Web決済（30日・税込）" },
              { v: `${n(APP)}円`, l: "App Store決済（月額・税込）" },
              { v: "1週間", l: "無料体験（1回限り）" },
              { v: "2つ", l: "無料プランに加わるコンテンツ" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            プレミアムステージは、ビズリーチの求職者向けの<strong>有料プラン</strong>です。料金はWeb決済で30日{n(WEB)}円、iOSアプリのApp Store決済で月{n(APP)}円（いずれも税込）です。
            公式FAQの比較表では、求人の閲覧・応募とスカウトの閲覧・返信は無料のスタンダードステージでもでき、プレミアムステージで加わるのは<strong>「シゴト観診断」と「ビズリーチキャリアコンシェルジュ」の利用</strong>です。
            転職活動そのもの（応募・スカウトへの返信）のために有料プランへ申し込む必要はない、というのが現在の公式の記載です。
          </p>
          <p className="text-xs text-text-muted mt-3">
            ビズリーチの公式FAQ・プレミアム案内ページ・利用規約・特定商取引法に基づく表記、Visionalの有価証券報告書は、いずれも{CHECKED}に確認しました。料金と提供内容は変わることがあります。
          </p>
        </div>

        <h2>スタンダードステージとプレミアムステージの違い</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className="p-3 text-left">スタンダードステージ（無料）</th>
                <th className="p-3 text-left rounded-tr-lg">プレミアムステージ（有料）</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">求人の閲覧・応募</td><td className="p-3">できる</td><td className="p-3">できる</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">スカウトの閲覧・返信</td><td className="p-3">できる</td><td className="p-3">できる</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">シゴト観診断</td><td className="p-3">―</td><td className="p-3">利用できる</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">ビズリーチキャリアコンシェルジュ</td><td className="p-3">―</td><td className="p-3">利用できる</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">料金（税込）</td><td className="p-3">0円</td><td className="p-3">Web決済 30日{n(WEB)}円／App Store決済 月{n(APP)}円</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※ビズリーチ公式FAQ「利用プラン」の比較表と、プレミアム案内ページの記載（{CHECKED}確認）。</p>
        <p className="mb-10">
          シゴト観診断は、公式の案内では「仕事をするうえでの動機や価値観、自分の行動特性に対する他者の認識や、自己認識との差異を把握できます」と説明されています。ビズリーチキャリアコンシェルジュは、コンシェルジュがキャリア形成を支援するコンテンツです。
          公式コラム（2026年11月更新）も「会員審査で承認されると企業やヘッドハンターからスカウトを受け取れます。また、すべての求人の検索、閲覧、応募も可能です」としています。
          {CHECKED}時点の公式ページには、有料プランでないとスカウトを読めない・返信できないといった制限の記載はありませんでした。提供内容が過去に変わったかどうか、変わった時期を示す公式の告知は見つけられていません。
        </p>

        <h2>Web決済とApp Store決済の違い（料金・期限）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className="p-3 text-left">Web決済（PC・スマホのブラウザ・Androidアプリ）</th>
                <th className="p-3 text-left rounded-tr-lg">App Store決済（iOSアプリ）</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">料金（税込）</td><td className="p-3">30日{n(WEB)}円</td><td className="p-3">月{n(APP)}円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">1日あたり（当サイト計算）</td><td className="p-3">約{webDay.toFixed(1)}円</td><td className="p-3">約{appDay.toFixed(1)}円（年{n(appYear)}円÷365日）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">1年続けた場合（当サイト計算）</td><td className="p-3">約{n(webYear)}円</td><td className="p-3">{n(appYear)}円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">支払い方法</td><td className="p-3">クレジットカード（決済代行サービス）</td><td className="p-3">Apple IDに登録した支払い方法</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">無料体験の停止期限</td><td className="p-3">6日目まで</td><td className="p-3">5日目まで</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">自動更新の停止期限</td><td className="p-3">有効期限の1日前</td><td className="p-3">更新日の前々日（例：12月25日更新なら12月23日中）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">停止の操作</td><td className="p-3">「設定」＞「購入状況」＞「自動更新を停止する」</td><td className="p-3">App Storeの「アカウント」＞「サブスクリプション」＞「ビズリーチ」＞「サブスクリプションをキャンセル」（ビズリーチアプリからは停止できない）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">返金</td><td className="p-3">支払い後（自動更新後）の返金なし</td><td className="p-3">Appleに問い合わせ</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※公式FAQ・特定商取引法に基づく表記・利用規約（{CHECKED}確認）。1日あたり・1年の金額は公式の料金から当サイトが計算した目安で、公式の表示ではありません。</p>
        <p className="mb-10">
          Web決済は「30日」単位、App Store決済は「月」単位のため、1年続けるとWeb決済のほうが約{n(webYear - appYear)}円多くかかる計算です（当サイト計算）。ただし短期間だけ使う場合の差は数十円で、決済方法を選ぶ理由としては、期限と操作の違いのほうが大きいといえます。
          公式FAQには「自動更新前のご案内は行っていません」とあり、更新前に通知は届きません。期限の数え方が決済方法で違うため、申し込んだ日に停止の期限をカレンダーに入れておくと安全です。
          なお、プランの状態はPCのマイページ右側「あなたの現在のステータス」、アプリのプロフィール右上のアイコン＞「プラン」で確認できますが、公式FAQによると有効期限はスマートフォン版では確認できません。
        </p>

        <h2>無料体験とプレミアムチケット</h2>
        <p className="mb-4">
          公式FAQによると、プレミアムステージは会員1人につき1回限り、1週間無料で体験できます。Web決済で始める場合はクレジットカードの登録が必要で、6日目までに自動更新を停止しないと期間終了後に有料に切り替わります。
          利用規約 第10条には、無料体験は「プレミアムステージ機能のすべてを無制限で使えるものではありません」とも書かれています。
        </p>
        <p className="mb-10">
          キャンペーンなどで配られる「プレミアムチケット」は、プレミアムステージを一定期間無料で使えるチケットです。公式FAQでは、有効期間を過ぎると自動的に終了し「自動で課金されることはありません」とされています。
          Web決済で有料利用中の方はチケットの日数だけ期間が延び、App Store決済の方は自動更新を停止しないとチケットの期間が始まりません。{CHECKED}時点で、公式サイトに実施中のキャンペーンの告知は見つかりませんでした。
        </p>

        <h2>会員審査とプレミアムステージの関係</h2>
        <p className="mb-4">
          公式FAQでは、ビズリーチは「登録はどなたでも可能」で、登録後に「独自の基準（非公開）で審査を行っています」とされています。会員審査で承認された時点で、職務経歴書が採用担当者に公開されます。
          利用規約では、プレミアムステージ会員を「ビズリーチ会員のうち、当社の承諾によりプレミアムステージの登録がなされた者」と定めており、有料プランは審査を通った会員が申し込むものです。料金を払えば審査が不要になる仕組みではありません。
        </p>
        <p className="mb-10">
          運営会社Visionalの有価証券報告書では、求職者からの収入を「『BizReach』におけるプレミアム会員に対する月額課金モデル」と説明し、「一定の機能制限はあるが、無料のスタンダード会員としてサービスを利用することも可能」と記載しています。
          BizReach事業の売上高は801億2,600万円（2026年7月期）で、そのうち求職者のプレミアム課金だけの金額は開示されていません。
        </p>

        <h2>ビズリーチの規模（有価証券報告書）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">指標</th>
                <th className="p-3 text-right">2026年7月期</th>
                <th className="p-3 text-right rounded-tr-lg">2025年7月期</th>
              </tr>
            </thead>
            <tbody>
              {KPI.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.a}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※株式会社Visional 有価証券報告書 第7期（2026年10月21日提出）。スカウト可能会員数は職務経歴書を採用企業またはヘッドハンターに公開している会員数で、登録者の総数ではありません。累計導入企業数はヘッドハンターを除きます。
        </p>
        <p className="mb-10">
          有料プランを使うかどうかにかかわらず、スカウトが届くかは職務経歴書の内容と公開設定で決まります。スカウトの数を増やしたい場合は、まず無料のまま職務経歴書を整え、公開設定を確認するのが順番です。
          ビズリーチの評判やサービス全体の特徴は<Link href="/review/bizreach/" className={link}>ビズリーチの評判</Link>、若手の利用については<Link href="/knowledge/bizreach-dai2-shinsotsu/" className={link}>ビズリーチは第二新卒でも使えるか</Link>にまとめています。
        </p>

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
          <li><Link href="/review/bizreach/" className={link}>ビズリーチの評判</Link></li>
          <li><Link href="/knowledge/bizreach-dai2-shinsotsu/" className={link}>ビズリーチは第二新卒でも使えるか</Link></li>
          <li><Link href="/type/high-class/" className={link}>ハイクラス向け転職エージェントおすすめ</Link></li>
          <li><Link href="/knowledge/kpmg-consulting-nenshu/" className={link}>KPMGコンサルティングの年収</Link></li>
          <li><Link href="/type/freeter/" className={link}>フリーターにおすすめの就職エージェント</Link></li>
          <li><Link href="/knowledge/gesshu-43man-tedori/" className={link}>月収43万円の手取り</Link></li>
          <li><Link href="/knowledge/how-to-choose/" className={link}>転職エージェントの選び方</Link></li>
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
