import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "エリートネットワークの評判は？厚労省の就職者数296人・6か月以内の離職4人と利用規約を公式情報で確認【2026年12月】",
  description:
    "正社員専門の転職エージェント「エリートネットワーク」を、厚生労働省の人材サービス総合サイト（就職者数・6か月以内の離職者数）、職業紹介優良事業者の認定、公式サイトの利用規約で確認しました。対象年齢・面談の形式・サポート期間・2年以内の再利用の制限も掲載しています。",
  alternates: { canonical: "/review/elite-network/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "エリートネットワークの評判は？厚労省の就職者数と公式情報で確認【2026年12月】",
    description: "株式会社エリートネットワークの転職支援サービスを一次情報で確認しています。",
  },
};

const CHECKED = "2026年12月12日";
const link = "text-teal font-bold hover:underline";
const n = (v: number) => v.toLocaleString("ja-JP");

// 厚生労働省 人材サービス総合サイト（許可番号 13-ユ-010274・令和8年11月1日現在の掲載）
// hired＝4か月以上の有期および無期・perm＝うち無期・quit＝無期雇用のうち就職後6か月以内の離職者
const MHLW = [
  { y: "令和2年度", hired: 130, perm: 130, quit: 6 },
  { y: "令和3年度", hired: 230, perm: 230, quit: 1 },
  { y: "令和4年度", hired: 288, perm: 288, quit: 1 },
  { y: "令和5年度", hired: 298, perm: 298, quit: 2 },
  { y: "令和6年度", hired: 318, perm: 318, quit: 2 },
  { y: "令和7年度", hired: 296, perm: 296, quit: 4 },
];
const rate = (q: number, h: number) => `${((q / h) * 100).toFixed(1)}%`;
const L = MHLW[MHLW.length - 1];
const total = MHLW.reduce((a, x) => a + x.hired, 0);

// 同サイト「手数料実績率」（令和7年度・取扱業務の職種別）
const FEES = [
  { k: "総務・人事・企画事務の職業", v: "35.2%" },
  { k: "営業の職業", v: "33.0%" },
  { k: "製造技術者", v: "32.7%" },
  { k: "情報処理・通信技術者（ソフトウェア開発を除く）", v: "32.5%" },
  { k: "その他の総務等事務の職業", v: "32.5%" },
];

const faqData = [
  {
    q: "エリートネットワークの評判は良いですか、悪いですか？",
    a: `当サイトでは、出典を確認できない口コミの集計は掲載していません。客観的に確認できる事実として、厚生労働省の人材サービス総合サイトでは、エリートネットワーク（許可番号 13-ユ-010274）の令和7年度の就職者数は${L.hired}人（全員が無期雇用）、そのうち就職後6か月以内に離職した人は${L.quit}人（当サイト計算で約${((L.quit / L.perm) * 100).toFixed(1)}%）と掲載されています。また、職業紹介優良事業者に認定されています（有効期限 2027年3月31日）。`,
  },
  {
    q: "エリートネットワークはどんな人向けですか？",
    a: "公式のよくある質問では、対象を「20代から30代前半の一般社員から、30代の管理職、そして30代後半から45歳位迄の部長、執行役員、取締役、COO…」と説明しています。年齢制限は設けていない一方で、「5社～6社以上転職を重ねておられる方や50代・60代の方に対しても、残念ながら実際に寄せられる求人案件は、あまり多くないと言わざるを得ません」とも書かれています。厚生労働省のサイトに登録された得意職種は「管理部門全般、エグゼクティブ、法人営業」です。",
  },
  {
    q: "エリートネットワークの利用は無料ですか？",
    a: "無料です。公式サイトの職業紹介事業の取扱内容に「求職受付の際、一切申し受けません。尚、転・就職が叶った場合も一切無料です。」と書かれています。",
  },
  {
    q: "面談は対面ですか、オンラインですか？",
    a: "公式サイトのページによって書き方が異なります。サービス案内では「面談は銀座オフィスまたはオンライン、お電話で承ります」、サービスの特徴のページでは「遠方在住などの特段の事情がない限り、必ず一度は銀座のオフィスへお越しいただき、直接お会いすることを原則としております」と書かれています。登録時に面談の方法を確認するとよいでしょう。",
  },
  {
    q: "以前エリートネットワーク経由で転職した人は、また利用できますか？",
    a: "利用規約 第6条に「過去2年以内に就職した場合、職業安定法に基づき再度の転職支援サービスの提供を行うことは一切できません」とあります。前回の就職から2年以内かどうかは、登録前に確認しておくとよいでしょう。",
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
  { label: "エリートネットワーク 会社概要（設立・資本金・許可番号・優良事業者認定番号）", url: "https://www.elite-network.co.jp/company/outline.html" },
  { label: "エリートネットワーク 職業紹介事業の取扱内容（手数料・返戻金・取扱職種）", url: "https://www.elite-network.co.jp/company/jigyokyokanaiyou.html" },
  { label: "エリートネットワーク 転職支援サービス（面談の方法）", url: "https://www.elite-network.co.jp/support/" },
  { label: "エリートネットワーク サービスの特徴（対面面談の原則・紹介企業の選定）", url: "https://www.elite-network.co.jp/support/feature.html" },
  { label: "エリートネットワーク サービスの流れ", url: "https://www.elite-network.co.jp/support/process.html" },
  { label: "エリートネットワーク よくある質問（対象年齢・正社員の求人）", url: "https://www.elite-network.co.jp/tenshoku/qa/abouten/" },
  { label: "エリートネットワーク 利用規約（2024年10月1日改定）", url: "https://www.elite-network.co.jp/company/terms.html" },
  { label: "エリートネットワーク 職業紹介優良事業者の認定", url: "https://www.elite-network.co.jp/company/yuryoshokai.html" },
  { label: "厚生労働省 人材サービス総合サイト 職業紹介事業検索（許可番号 13-ユ-010274 で検索）", url: "https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/GICB101010.do?screenId=GICB101010&action=initDisp" },
  { label: "職業紹介優良事業者認定制度 認定事業者 株式会社エリートネットワーク", url: "https://www.jesra.or.jp/yuryoshokai/certification/16/" },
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
      <Breadcrumb items={[{ name: "エージェント一覧", href: "/review/" }, { name: "エリートネットワークの評判" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            エリートネットワークの評判は？厚労省の就職者数296人・6か月以内の離職4人と利用規約を公式情報で確認【2026年12月】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: `${L.hired}人`, l: "就職者数（令和7年度・厚生労働省 人材サービス総合サイト）" },
              { v: rate(L.quit, L.perm), l: "うち6か月以内に離職した割合（当サイト計算）" },
              { v: "認定あり", l: "職業紹介優良事業者（有効期限 2027年3月31日）" },
              { v: "無料", l: "求職者の利用料（職業紹介事業の取扱内容）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            エリートネットワークは、1997年に設立された<strong>正社員専門の転職エージェント</strong>で、派遣や短期の仕事は扱っていません。法人営業とカウンセラーを分けない体制（両面型）で、銀座のオフィスを拠点にしています。
            厚生労働省の人材サービス総合サイトでは、令和7年度の就職者数が<strong>{L.hired}人</strong>（全員が無期雇用）、就職後6か月以内に離職した人が{L.quit}人と掲載されており、当サイトで計算した割合は約{((L.quit / L.perm) * 100).toFixed(1)}%です。
            令和2〜7年度の6年間の就職者数は合計{n(total)}人です。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に、エリートネットワークの公式サイト・利用規約・厚生労働省の人材サービス総合サイト・職業紹介優良事業者認定制度のサイトで確認した内容です。当サイトでは口コミ・評価点の創作や、出典のない体験談の掲載はしていません。
          </p>
        </div>

        <h2>エリートネットワークの基本データ【{CHECKED}確認】</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className={th}>運営会社</th><td className={td}>株式会社エリートネットワーク（東京都中央区銀座2丁目・代表取締役 松井 隆・資本金5,000万円）</td></tr>
              <tr><th className={th}>設立</th><td className={td}>1997年12月12日</td></tr>
              <tr><th className={th}>許可</th><td className={td}>有料職業紹介事業 13-ユ-010274（許可 平成10年4月1日）</td></tr>
              <tr><th className={th}>事業内容</th><td className={td}>正社員専門の人材紹介・エグゼクティブサーチ・人事組織コンサルティング</td></tr>
              <tr><th className={th}>取扱範囲</th><td className={td}>全職種（港湾運送業務・建設現場の作業員などを除く）・全国。得意職種は「管理部門全般、エグゼクティブ、法人営業」（厚生労働省のサイト）</td></tr>
              <tr><th className={th}>雇用形態</th><td className={td}>「ほとんどが正社員（一部、長期雇用を前提とした契約社員）のポジションです」（よくある質問）</td></tr>
              <tr><th className={th}>利用料</th><td className={td}>無料（「転・就職が叶った場合も一切無料です。」）</td></tr>
              <tr><th className={th}>認定</th><td className={td}>職業紹介優良事業者 第2004019(04)号（認定日 2024年3月6日・有効期限 2027年3月31日）</td></tr>
              <tr><th className={th}>従業員数</th><td className={td}>公式サイトに記載なし</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          トップページには「2026年9月24日 ハイクラス転職サービス「doda X」の「HeadHunter of the Year 2026」にて、メーカー・商社部門の＜法人賞・個人賞＞を受賞しました」と掲載されています。当サイトでは主催者側の発表までは確認していないため、会社の記載として紹介しています。
        </p>

        <h2>厚生労働省のデータで見る就職者数と6か月以内の離職</h2>
        <p>
          有料職業紹介事業者は、職業安定法にもとづき、紹介で就職した人の数と、そのうち無期雇用で6か月以内に離職した人の数を公開することになっています。エリートネットワークの掲載内容は次のとおりです。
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
          ※厚生労働省 人材サービス総合サイト（許可番号 13-ユ-010274・令和8年11月1日現在の掲載・{CHECKED}確認）。就職者数は4か月以上の有期雇用と無期雇用の合計で、全年度で無期雇用と同数です。4か月未満の有期雇用は全年度0でした。割合は「6か月以内の離職者÷無期雇用の就職者数」で当サイトが計算したもので、厚生労働省が公表している率ではありません。直近の年度は、就職から6か月がたっていない人が含まれる可能性があります。
        </p>
        <p className="mb-10">
          就職者数は令和2年度の130人から令和6年度の318人まで増え、令和7年度は296人でした。6か月以内の離職者の割合は令和3年度以降0.3〜1.4%で推移しています（当サイト計算）。
          公式サイトには「高い定着率」という表現がありますが、数値と定義は書かれていないため、当サイトでは厚生労働省の数字を基準にしています。
          同じ方法で計算した他社の値は、<Link href="/review/professional-bank/" className={link}>プロフェッショナルバンク</Link>（令和7年度 就職者292人・約4.1%）などの各社ページに掲載しています。
        </p>

        <h2>対象年齢・面談・サポート期間（公式の記載）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className="p-3 text-left rounded-tr-lg">公式サイトの記載</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">対象</td><td className="p-3">「20代から30代前半の一般社員から、30代の管理職、そして30代後半から45歳位迄の部長、執行役員、取締役、COO…」。年齢制限は設けていない</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">求人が少ない層</td><td className="p-3">「5社～6社以上転職を重ねておられる方や50代・60代の方」</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">社会人経験のない方</td><td className="p-3">「登録は可能です。社会人経験のない方の紹介実績もございます。」</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">面談</td><td className="p-3">銀座オフィス・オンライン・電話（サービス案内）。特徴のページでは一度は銀座のオフィスで会うことを原則としている</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">登録後の連絡</td><td className="p-3">「お申し込みから3～4営業日以内に、電話かメールにて連絡」。求人状況により面談・相談の提供が難しい場合がある</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">サポート期間</td><td className="p-3">「原則としてサービス開始日から最大3カ月間提供し、その後は…延長することもあります」（利用規約 第5条）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">再利用の制限</td><td className="p-3">「過去2年以内に就職した場合…再度の転職支援サービスの提供を行うことは一切できません」（利用規約 第6条）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">他社経由の応募</td><td className="p-3">「同時期に複数の人材紹介会社から同じ企業に応募することは出来ません」（よくある質問）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※エリートネットワーク 公式サイト・利用規約（{CHECKED}確認）。</p>
        <p className="mb-10">
          利用規約では、一定期間応募がない場合や連絡が途絶えた場合にサービスの提供を終了することがあるとされ、「転職の実現が保証されるものではない」とも書かれています（第15条）。
          トップページの「転職体験記」は{CHECKED}時点で1,761名分が掲載されていますが、これは記事の数で、利用者数や就職者数ではありません。紹介先企業数は代表挨拶で「約1,700社」、採用サイトで「2,000社以上」と2通りの記載があり、いずれも時点の記載はありません。
        </p>

        <h2>求人企業の手数料と手数料実績率</h2>
        <p>
          求職者は無料で、費用は求人企業が払います。公式の取扱内容では、求人企業の手数料は「想定見込み年収額…の40%」（2023年10月1日改定・税別）で、入社後3か月未満で退職した場合は手数料の50%を返金するとしています。
          厚生労働省のサイトに登録された令和7年度の手数料実績率は次のとおりです。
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
        <p className="text-xs text-text-muted mb-10">※厚生労働省 人材サービス総合サイト（{CHECKED}確認）。手数料実績率は紹介した人の年収に対して企業から受け取った手数料の割合で、求職者が払うものではありません。</p>

        <h2>エリートネットワークが向いている人・ほかのサービスも検討したい人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">向いている人</h3>
            <ul className="list-disc pl-5 text-sm space-y-1">
              <li>20代〜40代前半で、正社員の求人に絞って探したい方</li>
              <li>管理部門・法人営業・管理職のポジションを探している方</li>
              <li>同じ担当者に企業側の情報も含めて相談したい方（両面型）</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2 text-sm">ほかのサービスも検討したい人</h3>
            <ul className="list-disc pl-5 text-sm space-y-1">
              <li>50代以上で求人を幅広く見たい方 →<Link href="/review/jac/" className="text-teal underline">JACリクルートメント</Link></li>
              <li>スカウトで市場価値を確かめたい方 →<Link href="/review/bizreach/" className="text-teal underline">ビズリーチ</Link></li>
              <li>経営・管理職やコンサル職に絞りたい方 →<Link href="/review/professional-bank/" className="text-teal underline">プロフェッショナルバンク</Link></li>
            </ul>
          </div>
        </div>

        <h2>エリートネットワーク よくある質問</h2>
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
          エリートネットワークは、正社員の求人に絞った無料の転職エージェントで、職業紹介優良事業者に認定されています。厚生労働省のデータでは令和7年度の就職者数が{L.hired}人、6か月以内の離職者の割合は約{((L.quit / L.perm) * 100).toFixed(1)}%（当サイト計算）でした。
          50代以上や転職回数が多い方は求人が少ないと公式が説明しているため、該当する方は他の転職エージェントと併用するとよいでしょう。
        </p>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/review/professional-bank/" className={link}>プロフェッショナルバンクの評判</Link></li>
          <li><Link href="/review/jac/" className={link}>JACリクルートメントの評判</Link></li>
          <li><Link href="/review/bizreach/" className={link}>ビズリーチの評判</Link></li>
          <li><Link href="/type/high-class/" className={link}>ハイクラス向けの転職エージェント</Link></li>
          <li><Link href="/review/ecareer/" className={link}>イーキャリアの評判（転職サイト）</Link></li>
          <li><Link href="/knowledge/mitsui-fudosan-dai2-shinsotsu/" className={link}>三井不動産に第二新卒で入れるか</Link></li>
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
