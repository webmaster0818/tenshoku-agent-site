import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "Wantedly(ウォンテッドリー)の評判は？給与が載らない理由・有価証券報告書の数値・現職に見られない設定を確認【2026年12月】",
  description:
    "Wantedly(ウォンテッドリー)の評判を、有価証券報告書・公式ヘルプ・利用規約・厚生労働省の届出で確認しました。登録個人ユーザーは457万人に増えた一方、営業収益は8.8%減です。給与が載らない理由、「話を聞きに行きたい」の仕組み、現職に見られない設定も整理しています。",
  alternates: { canonical: "/review/wantedly/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "Wantedly(ウォンテッドリー)の評判は？給与が載らない理由・有価証券報告書の数値を確認【2026年12月】",
    description: "有価証券報告書・公式ヘルプ・利用規約・厚生労働省の届出にもとづき、Wantedlyの仕組みと注意点をまとめています。",
  },
};

const CHECKED = "2026年12月1日";
const YUHO16 = "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100ZJKG.pdf";
const YUHO15 = "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100X6HU.pdf";

// ウォンテッドリー株式会社 有価証券報告書（第15期・第16期）連結。千円
const FY = [
  { y: "2025年8月期（第15期）", rev: 4908830, op: 1644847, users: 432, corps: 4.3 },
  { y: "2026年8月期（第16期）", rev: 4477093, op: 735170, users: 457, corps: 4.5 },
];
const pct = (a: number, b: number) => `${((a / b) * 100).toFixed(1)}%`;
const oku = (k: number) => `${(k / 100000).toLocaleString("ja-JP", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}億円`;

const faqData = [
  {
    q: "Wantedlyの評判は良いですか、悪いですか？",
    a: "当サイトでは、出典を確認できない口コミの集計は掲載していません。客観的に確認できる数値として、運営会社の有価証券報告書では、2026年8月末の国内の登録個人ユーザーは457万人、登録企業は4.5万社です。一方、2026年8月期の営業収益は前期比8.8%減で、主な理由は「Wantedly Visit」の新規受注数の減少と説明されています。",
  },
  {
    q: "Wantedlyは無料で使えますか？",
    a: "個人ユーザーは無料で利用できます。個人向けの有料プランとして「Premium Basic」（1か月3,300円・税込、初回7日間無料）があり、受け取るスカウトの数が約10倍になると案内されています。企業側は月額6〜22万円の料金を支払うサブスクリプション型で、採用が決まったときの成功報酬はありません（2026年8月期 決算説明資料）。",
  },
  {
    q: "Wantedlyの募集に給与が書かれていないのはなぜですか？",
    a: "公式ヘルプでは「ビジョンや想いへの共感」を大切にしているため、給与や福利厚生といった条件面の記載を控えてもらっていると説明しています。ただし、2025年10月から、職業安定法などで表示が求められる「賃金」などの募集条件を登録する仕組みが導入されています。企業には、遅くとも正式な選考に入って最初に接触する時点（初回の採用面談時）までに労働条件を明示するよう案内されています。",
  },
  {
    q: "「話を聞きに行きたい」を押すと選考に応募したことになりますか？",
    a: "なりません。公式ヘルプでは「面接に申し込むようなエントリーではなく、企業に『興味がある』ことを知らせるボタン」と説明しています。ただし、押した後に取り消すことはできず、企業から必ず返信があるわけではないと記載されています。",
  },
  {
    q: "今の会社にWantedlyの利用を知られませんか？",
    a: "公式ヘルプでは、所属している企業と職歴に登録されている企業は、自動的にスカウトの候補者一覧に表示させない企業として登録され、この設定は解除できないと案内されています。ただし、特定の企業を完全にブロックする機能はなく、プロフィールを非公開にすることもできません。名前と肩書きは公開範囲を設定できないため、心配な場合は公開範囲を「自分のみ」にするなどの設定を確認してください。",
  },
  {
    q: "Wantedlyは転職エージェントですか？",
    a: "Wantedly Visitは転職エージェント（職業紹介）ではなく、企業の募集情報を掲載するサービスです。利用規約には「職業紹介行為は行っておりません」と記載されており、厚生労働省には特定募集情報等提供事業（51-募-000227）として届け出ています。運営会社は有料職業紹介事業の許可（13-ユ-307912）も持っていますが、厚生労働省のサイトに公開された令和2〜7年度の就職者数はいずれも0人です。",
  },
  {
    q: "退会するにはどうすればよいですか？",
    a: "設定画面の「アカウントの管理」から「アカウントの削除へ」に進んで申請します。公式ヘルプでは、申請から24時間以内に削除され（即時削除ではない）、削除後は復元できないと案内されています。",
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
  { label: "ウォンテッドリー株式会社 第16期 有価証券報告書（2026年11月24日提出・EDINET）", url: YUHO16 },
  { label: "ウォンテッドリー株式会社 第15期 有価証券報告書（EDINET）", url: YUHO15 },
  { label: "ウォンテッドリー株式会社 IRライブラリ（2026年8月期 決算説明資料）", url: "https://wantedlyinc.com/ir/" },
  { label: "Wantedly ヘルプ「募集に給与や福利厚生を記載できない理由」", url: "https://help.wantedly.com/hc/ja/articles/9313707157273" },
  { label: "Wantedly ヘルプ「募集条件について」（2025年10月導入）", url: "https://help.wantedly.com/hc/ja/articles/48268349698329" },
  { label: "Wantedly ヘルプ「労働条件の確認について」", url: "https://help.wantedly.com/hc/ja/articles/360028277672" },
  { label: "Wantedly ヘルプ「話を聞きに行きたいとは」", url: "https://help.wantedly.com/hc/ja/articles/9923360468761" },
  { label: "Wantedly ヘルプ「スカウトの受け取り設定」", url: "https://help.wantedly.com/hc/ja/articles/900005314563" },
  { label: "Wantedly ヘルプ「特定の企業をブロックしたい」", url: "https://help.wantedly.com/hc/ja/articles/19350548178201" },
  { label: "Wantedly ヘルプ「プロフィールの公開範囲」", url: "https://help.wantedly.com/hc/ja/articles/9827740510873" },
  { label: "Wantedly ヘルプ「Premium Basic」", url: "https://help.wantedly.com/hc/ja/articles/9864505066265" },
  { label: "Wantedly ヘルプ「アカウントを削除したい」", url: "https://help.wantedly.com/hc/ja/articles/204214389" },
  { label: "Wantedly 利用規約（2026年4月23日改定）", url: "https://service-terms.wantedly.com/user_terms/ja_JP" },
  { label: "Wantedly 掲載規程（2025年10月23日改定）", url: "https://service-terms.wantedly.com/posting_policy/ja_JP" },
  { label: "厚生労働省 人材サービス総合サイト（職業紹介事業・特定募集情報等提供事業でウォンテッドリー株式会社を検索）", url: "https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/GICB101010.do" },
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
      <Breadcrumb items={[{ name: "エージェント一覧", href: "/review/" }, { name: "Wantedlyの評判" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            Wantedly(ウォンテッドリー)の評判は？給与が載らない理由・有価証券報告書の数値を確認【2026年12月】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "457万人", l: "国内の登録個人ユーザー（2026年8月末）" },
              { v: "4.5万社", l: "国内の登録企業（2026年8月末）" },
              { v: "−8.8%", l: "営業収益の前期比（2026年8月期）" },
              { v: "0円", l: "個人ユーザーの利用料（有料プランあり）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            Wantedly（ウォンテッドリー）は、ウォンテッドリー株式会社（東証グロース上場）が運営するサービスで、「Wantedly Visit」は給与などの条件ではなく、企業のビジョンや価値観への「共感」で個人と会社をつなぐ会社訪問アプリと説明されています。
            転職エージェントのように担当者が求人を紹介する職業紹介ではなく、募集を見て自分から「話を聞きに行きたい」を押すか、企業からのスカウトを受け取る仕組みです。
            有価証券報告書では、<strong>登録個人ユーザーは457万人</strong>（前期比5.8%増・当サイト計算）と増えている一方、<strong>営業収益は前期比8.8%減</strong>となっています。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に有価証券報告書・決算説明資料・公式ヘルプ・利用規約・厚生労働省のサイトで確認した内容です。当サイトでは口コミ・数値の創作は行っていません。
          </p>
        </div>

        <h2>Wantedlyの基本データ【{CHECKED}確認】</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className={th}>運営会社</th><td className={td}>ウォンテッドリー株式会社（東証グロース・証券コード3991）</td></tr>
              <tr><th className={th}>サービスの種類</th><td className={td}>募集情報の掲載・スカウト（特定募集情報等提供事業 51-募-000227・対象サービス Wantedly Visit）。利用規約では職業紹介行為は行っていないと記載</td></tr>
              <tr><th className={th}>登録者数</th><td className={td}>国内の登録個人ユーザー457万人、登録企業4.5万社（2026年8月末）</td></tr>
              <tr><th className={th}>個人の料金</th><td className={td}>無料。有料プラン「Premium Basic」は1か月3,300円（税込・初回7日間無料）</td></tr>
              <tr><th className={th}>企業の料金</th><td className={td}>Wantedly Visit は月額6〜22万円（契約期間6・12・24か月）。成功報酬なし（決算説明資料）</td></tr>
              <tr><th className={th}>応募の方法</th><td className={td}>募集に「話を聞きに行きたい」を押す（選考への応募ではない）／企業からのスカウトを受け取る</td></tr>
              <tr><th className={th}>給与の表示</th><td className={td}>募集の本文では給与・福利厚生の記載を控えるよう企業に求めている。法令で表示が必要な賃金は「募集条件」として登録する仕組み（2025年10月導入）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">出典：ウォンテッドリー株式会社 第16期有価証券報告書・2026年8月期 決算説明資料・公式ヘルプ・利用規約・厚生労働省 人材サービス総合サイト。</p>

        <h2>有価証券報告書で確認できる数値</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">決算期</th>
                <th className="p-3 text-right">営業収益</th>
                <th className="p-3 text-right">営業利益</th>
                <th className="p-3 text-right">営業利益率（当サイト計算）</th>
                <th className="p-3 text-right">登録個人ユーザー</th>
                <th className="p-3 text-right rounded-tr-lg">登録企業</th>
              </tr>
            </thead>
            <tbody>
              {FY.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className="p-3 text-right">{oku(x.rev)}</td>
                  <td className="p-3 text-right">{oku(x.op)}</td>
                  <td className="p-3 text-right">{pct(x.op, x.rev)}</td>
                  <td className="p-3 text-right">{x.users}万人</td>
                  <td className="p-3 text-right">{x.corps}万社</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※連結の値。登録ユーザー数は各期の8月末時点の国内の値です。営業収益・営業利益は千円単位の値を億円に換算しています。</p>
        <p className="mb-4">
          登録個人ユーザーは1年で25万人（5.8%）増えた一方、営業収益は8.8%減り、営業利益は55.3%減りました。有価証券報告書では、減収の理由を「『Wantedly Visit』の新規受注数の減少等に伴い、ストック収益とフロー収益がともに」減少したためと説明しています。
          営業収益の約44.8億円は、第12期から第16期までの5期の中で最も低い値です。会社は2027年8月期も営業収益42億円（前期比6%減）を計画しています（決算説明資料）。
        </p>
        <p className="mb-10">
          企業が支払う料金は月額制で、採用が決まったときの成功報酬はありません。利用者にとっては、掲載企業の数は多い一方、企業の契約状況によって募集やスカウトの数が変わる可能性がある点を理解しておくとよいでしょう。
        </p>

        <h2>募集に給与が載らない理由と、労働条件を確認する時期</h2>
        <div className="space-y-4 mb-4">
          {[
            { t: "給与・福利厚生の記載を控える方針", d: "公式ヘルプでは「『ビジョンや想いへの共感』を大切にしています。そのため、給与や福利厚生といった条件面の記載をお控えいただいております」と説明しています。" },
            { t: "法令で必要な賃金は「募集条件」として登録", d: "掲載規程（2025年10月23日改定）では、職業安定法などで表示が求められる「賃金」は記載を控える対象から除かれています。2025年10月から募集条件を登録する仕組みが導入され、募集条件が登録されていない募集は移行期間の終了後に自動で募集停止になると案内されています。募集ページでの表示のされ方は、公式ヘルプのページによって説明が異なるため、気になる場合は企業に直接確認してください。" },
            { t: "労働条件は初回の採用面談までに明示", d: "企業向けのヘルプでは、会社訪問の後、遅くとも「正式な選考過程に入ってから候補者と最初に接触する時点（初回の採用面談時）」までに労働条件を明示するよう求めています。給与を確認しないまま選考を進めないよう注意してください。" },
          ].map((x) => (
            <div key={x.t} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-1 text-sm">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-text-muted mb-10">※出典：Wantedly 公式ヘルプ・掲載規程（{CHECKED}確認）。</p>

        <h2>現職の会社に見られないための設定</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">できること</th>
                <th className="p-3 text-left rounded-tr-lg">できないこと</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">所属中の会社・職歴の会社は、自動でスカウトの候補者一覧に表示されない（解除不可）</td><td className="p-3">特定の企業を完全にブロック・閲覧制限すること</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">プロフィールの公開範囲を5段階で選ぶ（「自分のみ」など）</td><td className="p-3">プロフィールを非公開にすること。名前・肩書きの公開範囲の設定</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">スカウトを「受け取らない」「月5通まで」「何通でも」から選ぶ</td><td className="p-3">応募先・スカウトを受け取る設定のときに採用担当者へプロフィールを隠すこと</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">※出典：Wantedly 公式ヘルプ（スカウトの受け取り設定・特定の企業をブロックしたい・プロフィールの公開範囲）。{CHECKED}確認。</p>

        <h2>「話を聞きに行きたい」とカジュアル面談の仕組み</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "選考への応募ではなく、興味を伝えるボタン", d: "公式ヘルプでは「面接に申し込むようなエントリーではなく、企業に『興味がある』ことを知らせるボタン」と説明しています。興味の度合いは3段階から選びます。押した後の取り消しはできず、企業から必ず返信があるわけではありません。" },
            { t: "カジュアル面談で書類・適性検査は求めないよう案内", d: "企業向けのヘルプでは、「話を聞きに行きたい」を受けた段階で、履歴書などの書類提出や適性検査の受験を求めないよう案内しています。" },
            { t: "職業紹介ではないため、選考の調整は自分で行う", d: "転職エージェントのように担当者が日程調整や条件交渉を代行するサービスではありません。年収交渉や選考の進め方の相談をしたい場合は、転職エージェントとの併用が向いています。" },
          ].map((x) => (
            <div key={x.t} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-1 text-sm">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

        <h2>Wantedlyが向いている人・他のサービスが合う人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">向いている人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>選考の前に、企業の話を聞いて事業や働き方を知りたい人</li>
              <li>企業のビジョンや価値観を重視して転職先を探したい人</li>
              <li>自分のペースで企業とやり取りしたい人</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">他のサービスが合う人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>給与などの条件を最初に比べたい人 →<Link href="/review/doda/" className="text-teal underline">doda</Link>・<Link href="/review/en-tenshoku/" className="text-teal underline">エン転職</Link></li>
              <li>担当者に求人紹介や年収交渉を任せたい人 →<Link href="/review/recruit-agent/" className="text-teal underline">リクルートエージェント</Link></li>
              <li>スカウトで年収の高い求人を探したい人 →<Link href="/review/bizreach/" className="text-teal underline">ビズリーチ</Link>・<Link href="/review/recruit-direct-scout/" className="text-teal underline">リクルートダイレクトスカウト</Link></li>
            </ul>
          </div>
        </div>

        <h2>Wantedly よくある質問</h2>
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
          Wantedlyは、給与などの条件ではなく共感で企業と個人をつなぐことを掲げる募集情報サービスで、国内の登録個人ユーザーは457万人です。個人は無料で使え、「話を聞きに行きたい」で選考前に企業と話せる一方、担当者が求人を紹介する転職エージェントではありません。
          給与は初回の採用面談までに企業から明示される仕組みのため、条件面は面談で必ず確認し、必要に応じて転職エージェントや求人サイトと併用することをおすすめします。
        </p>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/review/green/" className="text-teal font-bold hover:underline">転職サイトGreenの評判</Link></li>
          <li><Link href="/review/jobtalk/" className="text-teal font-bold hover:underline">転職会議の評判</Link></li>
          <li><Link href="/review/bizreach/" className="text-teal font-bold hover:underline">ビズリーチの評判</Link></li>
          <li><Link href="/review/miidas/" className="text-teal font-bold hover:underline">ミイダスの評判</Link></li>
          <li><Link href="/knowledge/multiple/" className="text-teal font-bold hover:underline">転職サービスの複数利用・掛け持ちのコツ</Link></li>
          <li><Link href="/age/20s/" className="text-teal font-bold hover:underline">20代におすすめの転職エージェント</Link></li>
          <li><Link href="/review/pasona-career/" className="text-teal font-bold hover:underline">パソナキャリアの評判</Link></li>
          <li><Link href="/knowledge/20dai-nenshu-700man/" className="text-teal font-bold hover:underline">20代で年収700万円の人の割合</Link></li>
          <li><Link href="/knowledge/tekishoku-shindan/" className="text-teal font-bold hover:underline">無料の適職診断の比較</Link></li>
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
