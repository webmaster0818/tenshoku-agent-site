import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/bizreach-kaisha-bareru/" },
  title: "ビズリーチは会社にばれる？氏名が企業に見えるのはスカウト返信・応募の時点から【公式FAQ・利用規約で確認】ブロック設定の範囲と5つの注意点",
  description:
    "ビズリーチに登録すると今の会社にばれるのかを、公式FAQ・利用規約・プライバシーポリシーで確認しました。氏名・連絡先が企業に見えるタイミング、ブロック設定でできること・できないこと、「気になる」が企業から見える点など、在職中に注意したい点を整理しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ビズリーチは会社にばれる？氏名が見えるタイミングとブロック設定【公式FAQで確認】",
    description: "氏名はスカウトへの返信・求人への応募の時点で公開されます。ブロック設定の範囲と在職中の注意点を公式情報で確認しています。",
  },
};

const CHECKED = "2026年12月11日";
const link = "text-teal font-bold hover:underline";
const th = "p-3 text-left bg-warm-gray text-navy font-bold whitespace-nowrap align-top w-1/3";
const td = "p-3 border-b border-gray-100";

// 公式FAQ（https://www.bizreach.jp/faq/）の記載をもとに、段階ごとに企業・ヘッドハンターに見える情報を当サイトで整理
const STAGES = [
  { s: "会員審査で承認された時点", v: "プロフィール（職務経歴書）", h: "「個人を特定できる情報を除きます」。ブロック設定した企業・ヘッドハンターには公開されない" },
  { s: "求人に「気になる」を付けたとき", v: "「気になる」をした会員であること", h: "「求人に気になるをしている会員は、企業やヘッドハンターから確認することができます」" },
  { s: "スカウトに返信した時点", v: "氏名・生年月日", h: "メールアドレス・電話番号は、返信欄の「連絡先を公開」がONの場合に限り公開（初期設定はON）" },
  { s: "求人に応募した時点", v: "氏名・生年月日・メールアドレス・電話番号", h: "応募と同時に4項目が公開される" },
];

const faqData = [
  {
    q: "ビズリーチに登録しただけで会社にばれますか？",
    a: `公式FAQによると、会員審査で承認されるとプロフィール（職務経歴書）が採用担当者に公開されますが、個人を特定できる情報は除かれます。氏名・生年月日が企業やヘッドハンターに公開されるのは、スカウトに返信した時点か求人に応募した時点です（${CHECKED}確認）。ただし、職務経歴書の内容（担当業務・実績・役職など）から本人が推測される可能性はあるため、記載の書き方に注意が必要です。`,
  },
  {
    q: "今の会社をブロックすることはできますか？",
    a: "できます。公式FAQの「ブロック設定」は、特定の企業やヘッドハンターからプロフィール（職務経歴書）を閲覧されないようにする機能で、設定ページで企業の追加・確認・解除ができます。ブロックしたい企業が一覧に見つからない場合は、カスタマーサービスへ問い合わせるよう案内されています。",
  },
  {
    q: "ブロックした会社の求人は見られなくなりますか？",
    a: "見られます。公式FAQには「ブロックした企業やヘッドハンターの求人は閲覧可能です」と書かれています。ブロックは、相手からの閲覧を制限する機能です。",
  },
  {
    q: "在籍している会社名を書かずに登録できますか？",
    a: "公式FAQでは、企業名を公開したくない場合は「（例）国内大手IT系コンサルティング会社」などと登録することも可能とされています。ただし、具体的な事業内容・業種・資本・規模などが分かる内容を記載するよう求められています。",
  },
  {
    q: "スカウトを止めたい・退会したい場合はどうすればよいですか？",
    a: "プロフィール（職務経歴書）を非公開にするとスカウトを受信できなくなります（非公開でも求人への応募と、過去にメッセージを送った相手とのやりとりは可能）。退会は公式FAQで案内されている退会ページから手続きします。利用規約第28条では、会員でなくなった場合に職務経歴書等の情報が削除されることを了承するとしつつ、会社は削除の義務を負わないとしています。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
};

const sources = [
  { label: "ビズリーチ よくある質問（ブロック設定・公開される情報・職務経歴書の公開設定・企業名の登録・退会）", url: "https://www.bizreach.jp/faq/" },
  { label: "ビズリーチ 利用規約（第2条 定義・第5条 会員資格の取消し・第16条 職務経歴書の審査・第28条 退会）", url: "https://www.bizreach.jp/pages/service/rules/" },
  { label: "ビズリーチ プライバシーポリシー（個人情報の第三者提供・第三者から取得する情報・免責）", url: "https://www.bizreach.jp/pages/service/privacypolicy/" },
  { label: "ビズリーチ 公式トップ（累計導入企業 45,800社以上・登録ヘッドハンター数 9,500人以上：2026年7月末時点）", url: "https://www.bizreach.jp/" },
  { label: "株式会社ビズリーチ 企業ブロック設定ページ（ログインが必要）", url: "https://www.bizreach.jp/setting/companyblock/" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "ビズリーチは会社にばれるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ビズリーチは会社にばれる？氏名が企業に見えるのはスカウト返信・応募の時点から【公式FAQ・利用規約で確認】
          </h1>
          <p className="text-text-secondary leading-relaxed">
            ビズリーチの公式FAQによると、会員審査で承認されると職務経歴書が採用担当者に公開されますが、<strong>氏名・生年月日などの個人を特定できる情報は、スカウトに返信するか求人に応募するまで公開されません</strong>。
            また、<strong>ブロック設定</strong>で今の勤務先などを指定すれば、その企業から職務経歴書を閲覧されないようにできます。
          </p>
          <p className="text-text-secondary leading-relaxed mt-3">
            一方で、職務経歴書の内容から本人が推測される可能性や、求人に「気になる」を付けると企業側から確認できる点など、公式情報から分かる注意点もあります。このページでは、公開されるタイミングとブロック設定の範囲を整理しています。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に、ビズリーチの公式FAQ・利用規約・プライバシーポリシーで確認した内容です。当サイトでは口コミ・評価点の創作や、出典のない体験談の掲載はしていません。
          </p>
        </div>

        <h2>企業・ヘッドハンターに見える情報は段階ごとに変わる</h2>
        <p>公式FAQの記載をもとに、利用の段階ごとに企業やヘッドハンターに見える情報を当サイトで整理しました。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">段階</th>
                <th className="p-3 text-left">企業・ヘッドハンターに見える情報</th>
                <th className="p-3 text-left rounded-tr-lg">公式FAQの補足</th>
              </tr>
            </thead>
            <tbody>
              {STAGES.map((x) => (
                <tr key={x.s} className="border-b border-gray-100">
                  <td className="p-3 font-bold text-navy whitespace-nowrap">{x.s}</td>
                  <td className="p-3">{x.v}</td>
                  <td className="p-3 text-text-secondary">{x.h}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※ビズリーチ よくある質問（{CHECKED}確認）をもとに当サイトで整理。</p>
        <p className="mb-10">
          プライバシーポリシーでも、氏名と生年月日は「採用企業等と個別にメッセージをやりとりする場合および求人に応募する場合」に提供し、電話番号とメールアドレスは「求人に応募する場合のほか、ご本人の同意を得た場合」に提供すると定めています。
          つまり、<strong>スカウトを読むだけ・求人を見るだけでは氏名は伝わりません</strong>。注意したいのは、スカウトに返信する際の「連絡先を公開」が初期設定でONになっている点です。連絡先を伝える前に相手の企業を確かめたい場合は、返信時にこの設定を確認してください。
        </p>

        <h2>ブロック設定でできること・できないこと</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className={th}>対象</th><td className={td}>特定の企業とヘッドハンター。企業は設定ページで追加・確認・解除、ヘッドハンターはそのヘッドハンターのプロフィールページで「このヘッドハンターをブロック」を選択</td></tr>
              <tr><th className={th}>効果</th><td className={td}>ブロックした相手から、プロフィール（職務経歴書）を閲覧されないようにする</td></tr>
              <tr><th className={th}>ブロックしても可能なこと</th><td className={td}>ブロックした企業・ヘッドハンターの求人を閲覧すること</td></tr>
              <tr><th className={th}>企業が一覧にない場合</th><td className={td}>「ブロックしたい企業が見つからない場合は、カスタマーサービスへお問い合わせください」</td></tr>
              <tr><th className={th}>登録できる数の上限</th><td className={td}>公式FAQ・利用規約には記載がありません（設定ページはログインが必要なため当サイトでは未確認）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※ビズリーチ よくある質問（{CHECKED}確認）。</p>
        <p className="mb-10">
          公式FAQのブロック設定は、指定した<strong>企業・ヘッドハンター単位</strong>の機能です。グループ会社や関連会社、取引先、社名変更前後の扱いについて、公式FAQには説明がありません。
          勤務先のグループ会社や、勤務先の採用を担当している可能性があるヘッドハンターにも見られたくない場合は、該当する会社を個別に追加するか、カスタマーサービスに問い合わせて確認することをおすすめします。
        </p>

        <h2>在職中に注意したい5つの点（公式情報から分かること）</h2>
        <ol className="list-decimal pl-5 space-y-3 mb-10">
          <li>
            <strong>今の勤務先をブロックする</strong>：登録後すぐに企業ブロックの設定ページで勤務先を追加します。一覧にない場合はカスタマーサービスに問い合わせます。
          </li>
          <li>
            <strong>在籍企業名を伏せて書く</strong>：公式FAQでは「（例）国内大手IT系コンサルティング会社」のような登録も可能とされています。ただし、事業内容・業種・資本・規模などが分かる内容にする必要があります。
          </li>
          <li>
            <strong>職務経歴書から本人が推測されないようにする</strong>：氏名を伏せても、プロジェクト名・社内の役職名・受賞歴などの固有の情報から本人が分かる場合があります。プライバシーポリシーでも、利用者が投稿した情報によって第三者に本人が特定された場合は免責とされています。
          </li>
          <li>
            <strong>「気になる」の扱いを知っておく</strong>：求人に「気になる」を付けた会員は、企業やヘッドハンターから確認できます。勤務先のグループ会社などの求人に付ける場合は注意してください。
          </li>
          <li>
            <strong>スカウト返信時の「連絡先を公開」を確認する</strong>：初期設定はONで、ONのまま返信するとメールアドレスと電話番号が相手に公開されます。
          </li>
        </ol>

        <h2>スカウトを止める・退会する場合</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className={th}>職務経歴書を非公開にする</th><td className={td}>スカウトを受信できなくなる。非公開でも求人への応募と、過去にメッセージを送った相手とのやりとりは可能。PC版は「設定＞メール・スカウトの配信管理＞職務経歴書公開設定」、スマートフォン版は「設定＞メール／SMS配信設定＞スカウトサービス」</td></tr>
              <tr><th className={th}>退会</th><td className={td}>公式FAQで案内されている退会ページ（https://www.bizreach.jp/bye/）から手続き</td></tr>
              <tr><th className={th}>退会後の情報</th><td className={td}>利用規約第28条：職務経歴書等の情報が削除されることを了承する一方、「当社は、これらについて削除の義務を負うものではありません」</td></tr>
              <tr><th className={th}>長期間ログインしない場合</th><td className={td}>利用規約第5条：「会員登録後1年以上、本システムに一度もログインしなかった場合」は会員資格の取消しの対象</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">※ビズリーチ よくある質問・利用規約（{CHECKED}確認）。</p>

        <h2>職務経歴書を閲覧できるのは契約した企業と審査を経たヘッドハンター</h2>
        <p className="mb-4">
          利用規約第2条では、職務経歴書を閲覧できる「採用企業」を「当社と別途契約の上、求人者用システムに登録している企業」と定義しています。また第16条で、登録された職務経歴書は会社が掲載基準に適うかを審査し、基準を満たした場合にのみ求人者が閲覧できる状態にするとしています。
          公式トップでは、累計導入企業は45,800社以上、登録ヘッドハンター数は9,500人以上と掲載されています（いずれも2026年7月末時点）。
        </p>
        <p className="mb-10">
          プライバシーポリシーには、選考の進捗状況・内定の事実・入社予定会社などの情報を、個人情報を提供した事業者を含む第三者から取得することがあるとも書かれています。
          なお、企業の審査基準やブロック設定の上限数は公式の公開ページに記載がないため、気になる場合は登録前にカスタマーサービスへ確認するとよいでしょう。ビズリーチの料金プランは
          <Link href="/knowledge/bizreach-premium-stage/" className={link}>ビズリーチのプレミアムステージ</Link>、サービス全体の特徴は<Link href="/review/bizreach/" className={link}>ビズリーチの評判</Link>にまとめています。
        </p>

        <h2>よくある質問</h2>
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
          ビズリーチでは、氏名・生年月日が企業やヘッドハンターに公開されるのはスカウトへの返信か求人への応募の時点で、登録しただけでは個人を特定できる情報は公開されません。
          今の勤務先は企業ブロックで閲覧を制限できますが、ブロックは指定した企業・ヘッドハンター単位で、職務経歴書の書き方や「気になる」の扱いにも注意が必要です。同業他社への転職を考えている場合は
          <Link href="/knowledge/dougyo-tasha-tenshoku/" className={link}>同業他社への転職と競業避止義務</Link>もご覧ください。
        </p>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/review/bizreach/" className={link}>ビズリーチの評判</Link></li>
          <li><Link href="/knowledge/bizreach-premium-stage/" className={link}>ビズリーチのプレミアムステージ</Link></li>
          <li><Link href="/knowledge/bizreach-dai2-shinsotsu/" className={link}>ビズリーチは第二新卒でも使えるか</Link></li>
          <li><Link href="/review/recruit-direct-scout/" className={link}>リクルートダイレクトスカウトの評判</Link></li>
          <li><Link href="/type/high-class/" className={link}>ハイクラス向けの転職エージェント</Link></li>
          <li><Link href="/review/taishoku-jobs/" className={link}>退職代行Jobsの評判（退職の手続きを任せたい場合）</Link></li>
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
