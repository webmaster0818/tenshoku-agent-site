import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "退職代行Jobsの評判は？料金27,000円・労働組合ユニオンジャパンとの連携・返金の条件を公式情報と利用規約で確認【2026年12月】",
  description:
    "退職代行Jobs（運営：株式会社アレス）を、公式サイト・特定商取引法に基づく表記・利用規約と、連携する合同労働組合ユニオンジャパンの公式サイトで確認しました。料金と組合費、返金の条件、代行の範囲、公式の数字の注記、料金の推移を整理しています。",
  alternates: { canonical: "/review/taishoku-jobs/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "退職代行Jobsの評判は？料金・労働組合との連携・返金の条件を公式情報で確認【2026年12月】",
    description: "退職代行Jobsの料金・運営会社・労働組合との連携・利用規約の返金条件を一次情報で確認しています。",
  },
};

const CHECKED = "2026年12月11日";
const link = "text-teal font-bold hover:underline";
const th = "p-3 text-left bg-warm-gray text-navy font-bold whitespace-nowrap align-top w-1/3";
const td = "p-3 border-b border-gray-100";

const PRICE_HISTORY = [
  { t: "2019年8月", v: "29,800円（税込）", n: "「期間限定の特別価格です。期間終了後は正規料金49,800円」と記載" },
  { t: "2021年6月", v: "27,000円＋労働組合費2,000円", n: "「労働組合費2,000円が別途必要です」と記載" },
  { t: "2026年12月（現在）", v: "27,000円（税込）／組合同時加入は29,000円", n: "「組合加入は任意です」と記載。2名以上の同時申込みなどは19,800円の割引プラン" },
];

const faqData = [
  {
    q: "退職代行Jobsの料金はいくらですか？",
    a: `公式サイトの料金は、正社員・契約社員・派遣社員・パート・アルバイトとも27,000円（税込）です（${CHECKED}確認）。合同労働組合ユニオンジャパンに同時に加入する「安心パックプラン」は29,000円（税込）で、同時加入の場合は組合加入金2,000円が免除され、組合費2,000円のみが必要とされています。組合への加入は任意です。特定商取引法に基づく表記では、振込手数料・退職届や貸与品の送料・通信料金が販売価格以外の必要料金として挙げられています。`,
  },
  {
    q: "退職できなかった場合は返金されますか？",
    a: "利用規約第4条では、代行サービスを利用しても退職できなかった場合、「当社と利用者様の合意により」利用代金を全額返金するとしています。ただし、第5条1項の各号に該当する場合や、退職できなかった理由が会社（株式会社アレス）の責めに帰する事由ではないと同社が合理的理由に基づき判断した場合は対象外です。",
  },
  {
    q: "退職代行Jobsは会社と交渉してくれますか？",
    a: "利用規約第2条3項では、代行サービスは「利用者様の意思決定を代替する代理交渉その他の法律事務を行うものではなく」と定めています。公式サイトでは、交渉が必要な場合は連携する合同労働組合ユニオンジャパンが対応すると案内されています。労働組合は労働組合法第6条により使用者と交渉する権限を持ちますが、ユニオンジャパンの公式サイトには「労働組合は裁判での代理人になれません」とも書かれています。",
  },
  {
    q: "退職代行Jobsは弁護士が運営していますか？",
    a: "運営会社は株式会社アレス（大阪市東淀川区）で、弁護士や法律事務所ではありません。公式サイトには「顧問弁護士監修」と書かれていますが、現在の公式サイトで監修弁護士の氏名・所属事務所は確認できませんでした（当サイト確認時点）。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
};

const sources = [
  { label: "退職代行Jobs 公式サイト（料金プラン・お支払い方法・公式の数字）", url: "https://jobs1.jp/" },
  { label: "退職代行Jobs 特定商取引法に基づく表記", url: "https://jobs1.jp/law/" },
  { label: "退職代行Jobs 利用規約（2019年5月1日制定・2026年7月1日改定）", url: "https://jobs1.jp/terms/" },
  { label: "株式会社アレス 公式サイト（会社概要）", url: "https://www.ales-corp.com/" },
  { label: "合同労働組合ユニオンジャパン 公式サイト（組合費・執行委員長・よくある質問）", url: "https://www.union-j.com/" },
  { label: "e-Gov法令検索 弁護士法（第72条・第77条）", url: "https://laws.e-gov.go.jp/law/324AC1000000205" },
  { label: "e-Gov法令検索 労働組合法（第6条・第7条）", url: "https://laws.e-gov.go.jp/law/324AC0000000174" },
  { label: "東京弁護士会 退職代行サービスと弁護士法違反", url: "https://www.toben.or.jp/know/iinkai/hiben/taishokudaiko/post_3.html" },
  { label: "東京弁護士会 退職代行サービスと弁護士法違反 その2", url: "https://www.toben.or.jp/know/iinkai/hiben/taishokudaiko/post_4.html" },
  { label: "Internet Archive（Wayback Machine）jobs1.jp の過去の掲載内容（2019年8月・2021年6月）", url: "https://web.archive.org/web/2019*/jobs1.jp" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ name: "エージェント一覧", href: "/review/" }, { name: "退職代行Jobsの評判" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            退職代行Jobsの評判は？料金27,000円・労働組合ユニオンジャパンとの連携・返金の条件を公式情報と利用規約で確認【2026年12月】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "27,000円", l: "料金（税込・雇用形態にかかわらず同額）" },
              { v: "29,000円", l: "労働組合に同時加入する場合（安心パックプラン）" },
              { v: "株式会社アレス", l: "運営会社（2021年1月設立・大阪市）" },
              { v: "条件つき", l: "退職できなかった場合の全額返金（利用規約第4条）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            退職代行Jobsは、株式会社アレスが運営する<strong>民間企業の退職代行サービス</strong>で、料金は<strong>正社員・アルバイトとも27,000円（税込）</strong>です。
            会社との交渉が必要な場合は、連携する<strong>合同労働組合ユニオンジャパン</strong>に加入（任意・同時加入で合計29,000円）して対応する仕組みです。
            利用規約では、退職代行Jobs自体は代理交渉などの法律事務を行わないと定めています。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に、退職代行Jobsの公式サイト・特定商取引法に基づく表記・利用規約、株式会社アレスとユニオンジャパンの公式サイトで確認した内容です。当サイトでは口コミ・評価点の創作や、出典のない体験談の掲載はしていません。
          </p>
        </div>

        <h2>退職代行Jobsの基本データ【{CHECKED}確認】</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className={th}>運営会社</th><td className={td}>株式会社アレス（大阪市東淀川区上新庄・代表取締役 佐藤美代子・設立 2021年1月8日・資本金100万円・従業員14名（パート含む））。特定商取引法に基づく表記の事業責任者は佐藤英一郎氏</td></tr>
              <tr><th className={th}>連携する労働組合</th><td className={td}>合同労働組合ユニオンジャパン（連絡先は株式会社アレスと同じ所在地。組合の公式サイトの執行委員長は東憲子氏）</td></tr>
              <tr><th className={th}>料金</th><td className={td}>27,000円（税込）。組合同時加入の安心パックプランは29,000円（税込）。後から組合に加入する場合は合計31,000円</td></tr>
              <tr><th className={th}>支払い方法</th><td className={td}>銀行振込（一括）・クレジットカード・PayPay・バモス後払い・Paidy（特定商取引法に基づく表記）。公式サイトにはコンビニ決済・現金翌月払いも掲載</td></tr>
              <tr><th className={th}>対応時間・連絡手段</th><td className={td}>「24時間365日対応」。LINE・メールフォーム・電話（0120-852-700）</td></tr>
              <tr><th className={th}>付帯サービス</th><td className={td}>「無料の求人紹介で転職もフォロー」のほか、提携の転職・引っ越し・給付金・スキルアップ・クリニック紹介サポート</td></tr>
              <tr><th className={th}>弁護士の関与</th><td className={td}>公式サイトに「顧問弁護士監修」と記載。監修弁護士の氏名・所属は現在の公式サイトでは確認できず</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          ※退職代行Jobs 公式サイト・特定商取引法に基づく表記、株式会社アレス 公式サイト、合同労働組合ユニオンジャパン 公式サイト（{CHECKED}確認）。株式会社アレスはヨガスタジオ・オンラインショップの事業も行っています。
          なお、退職代行Jobsの著者紹介ページには佐藤英一郎氏を「労働組合ユニオンジャパン 執行委員長」とする記載があり、組合の公式サイトの執行委員長（東憲子氏）と食い違っています。
        </p>

        <h2>料金と労働組合費の内訳</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">プラン</th>
                <th className="p-3 text-right">料金（税込）</th>
                <th className="p-3 text-left rounded-tr-lg">内容</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">シンプルプラン</td><td className="p-3 text-right whitespace-nowrap">27,000円</td><td className="p-3">退職代行のみ（組合に加入しない）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">安心パックプラン</td><td className="p-3 text-right whitespace-nowrap">29,000円</td><td className="p-3">退職代行27,000円＋労働組合2,000円。同時加入の場合は組合加入金2,000円が免除</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">後から組合に加入</td><td className="p-3 text-right whitespace-nowrap">31,000円</td><td className="p-3">新規加入金2,000円＋組合費2,000円の4,000円が加わる</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">特別割引料金プラン</td><td className="p-3 text-right whitespace-nowrap">19,800円</td><td className="p-3">2名以上の同時申込みなど。事前にLINEで希望を伝える必要あり</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※退職代行Jobs 公式サイト 料金プラン＆お支払い方法（{CHECKED}確認）。</p>
        <p className="mb-10">
          ユニオンジャパンの公式サイトでは、組合費は「1,000円/月」、新規加入者は別に新規加入金2,000円が必要と案内されています。退職代行Jobsの安心パックプランで支払う組合費2,000円が何か月分にあたるかは、公式サイトに説明がありません。
          また、ユニオンジャパンの公式サイトには「提携･協力企業様のご紹介を除き、退職代行を目的にした入会は原則お断りしています」と書かれています。組合費の扱いや退会の手続きは、申込み前に確認しておくと安心です。
        </p>

        <h2>料金の推移（公式サイトの過去の掲載内容）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">時期</th>
                <th className="p-3 text-left">料金</th>
                <th className="p-3 text-left rounded-tr-lg">公式サイトの記載</th>
              </tr>
            </thead>
            <tbody>
              {PRICE_HISTORY.map((x) => (
                <tr key={x.t} className="border-b border-gray-100">
                  <td className="p-3 whitespace-nowrap">{x.t}</td>
                  <td className="p-3">{x.v}</td>
                  <td className="p-3 text-text-secondary">{x.n}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          ※2019年・2021年はInternet Archive（Wayback Machine）に保存された jobs1.jp の掲載内容、2026年12月は公式サイト（{CHECKED}確認）。同じ公式ドメインには、見出しの料金が21,000円・24,000円となっているページもあり、料金表は27,000円のままです。申込み時は料金表と見積もりの金額を確認してください。
        </p>

        <h2>利用規約で確認したい「返金」と「代行の範囲」</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className={th}>全額返金（第4条1項）</th><td className={td}>退職できなかった場合、「当社と利用者様の合意により」全額返金。第5条1項の各号に該当する場合や、退職できなかった理由が同社の責めに帰する事由ではないと同社が合理的理由に基づき判断した場合は対象外</td></tr>
              <tr><th className={th}>返金の対象外の例（第5条1項）</th><td className={td}>勤務先とのトラブルや勤務先からの借入れなどを申告していなかった場合など</td></tr>
              <tr><th className={th}>キャンセル（第4条2項）</th><td className={td}>キャンセル後の返金はなし</td></tr>
              <tr><th className={th}>代行の範囲（第2条3項）</th><td className={td}>「利用者様の意思決定を代替する代理交渉その他の法律事務を行うものではなく」と定め、退職届等の書類の作成・提出などは行わないと列挙</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※退職代行Jobs 利用規約（2019年5月1日制定・2026年7月1日改定・{CHECKED}確認）。</p>
        <p className="mb-10">
          公式サイトのトップには「退職できなければ全額返金」と大きく書かれていますが、利用規約では「合意により」とされ、対象外になる条件があります。
          退職日・未払い賃金・退職金・有給休暇の消化などを会社と話し合う必要がある場合は、退職代行Jobsではなく、労働組合（ユニオンジャパン）が団体交渉として対応する形になります。
        </p>

        <h2>公式サイトの数字と注記</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">公式サイトの表記</th>
                <th className="p-3 text-left rounded-tr-lg">当サイトで確認できた内容</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">「相談実績60,000人突破」</td><td className="p-3">集計の期間・時点・「相談」の定義の記載なし。Wayback Machine では2025年12月の掲載から表示</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">「退職成功率100％」</td><td className="p-3">「過去の退職率は100%。必ず退職できるので返金保証制度の適用は一度もありません」と記載。母数（件数）・期間の記載なし</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">他社との料金比較</td><td className="p-3">「依頼費用の相場は当社調べ」と注記</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">求人紹介</td><td className="p-3">「無料の求人紹介」と記載。厚生労働省の人材サービス総合サイトで株式会社アレス（大阪市東淀川区）の有料職業紹介事業の許可は見つからず（{CHECKED}検索）。求人紹介は提携先のサービスとして案内</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          集計方法が書かれていない数字は、他社の数字と比べられません。当サイトでは「60,000人」「100％」をサービスの実績として評価に使わず、公式サイトの表記として紹介しています。
        </p>

        <h2>労働組合と連携する退職代行の法的な位置づけ</h2>
        <p className="mb-4">
          弁護士法第72条は、弁護士または弁護士法人でない者が報酬を得る目的で法律事務を取り扱うことを業とすることを禁じており、違反には2年以下の拘禁刑または300万円以下の罰金が定められています（同法第77条）。
          一方、労働組合法第6条は、労働組合の代表者または組合の委任を受けた者に使用者と交渉する権限を認め、正当な理由のない団体交渉の拒否は不当労働行為とされています（同法第7条）。
        </p>
        <p className="mb-10">
          東京弁護士会は、「労働組合が交渉をする場合であっても、労働組合の行為が必ずしも非弁行為にならないとは限りません」とし、労働組合という組織・制度を形式的に利用しているだけの場合は適法な労働組合とはいえず、団体交渉はできないとの見解を示しています。
          未払い賃金の請求や損害賠償など、法的な争いになる可能性がある場合は、弁護士に相談することをおすすめします。ユニオンジャパンの公式サイトでも、裁判に発展する場合は弁護士に相談するよう案内されています。
        </p>

        <h2>退職代行Jobsが向いている人・ほかのサービスも検討したい人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">向いている人</h3>
            <ul className="list-disc pl-5 text-sm space-y-1">
              <li>退職の意思を伝えてもらうことが主な目的の方</li>
              <li>雇用形態にかかわらず同じ料金で依頼したい方（パート・アルバイトも27,000円）</li>
              <li>LINEで夜間・休日も相談したい方</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">ほかのサービスも検討したい人</h3>
            <ul className="list-disc pl-5 text-sm space-y-1">
              <li>未払い賃金・退職金の請求など法的な対応が必要な方 →弁護士への相談</li>
              <li>後払いの退職代行を比べたい方 →<Link href="/review/yamedoki/" className="text-teal underline">退職代行ヤメドキ</Link></li>
              <li>退職後の転職先を探したい方 →<Link href="/type/second-new-grad/" className="text-teal underline">第二新卒向けの転職エージェント</Link></li>
            </ul>
          </div>
        </div>

        <h2>退職代行Jobs よくある質問</h2>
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
          退職代行Jobsは、株式会社アレスが運営する料金27,000円（税込）の退職代行サービスで、交渉が必要な場合は合同労働組合ユニオンジャパンへの加入（任意・合計29,000円）で対応する仕組みです。
          利用規約の返金は「合意により」とされ対象外の条件があること、「相談実績60,000人」「退職成功率100％」には集計方法の記載がないことを踏まえ、申込み前に料金・組合費・返金の条件を確認するとよいでしょう。
          退職後の転職活動は、<Link href="/knowledge/kaisha-yamekata/" className={link}>会社の辞め方</Link>や無料の転職エージェントの比較もあわせてご覧ください。
        </p>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/review/yamedoki/" className={link}>退職代行ヤメドキの評判</Link></li>
          <li><Link href="/review/otoko-taishoku/" className={link}>男の退職代行の評判</Link></li>
          <li><Link href="/review/watashi-next/" className={link}>わたしNEXTの評判</Link></li>
          <li><Link href="/knowledge/kaisha-yamekata/" className={link}>会社の辞め方</Link></li>
          <li><Link href="/knowledge/bizreach-kaisha-bareru/" className={link}>在職中の転職活動：ビズリーチは会社にばれるか</Link></li>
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
