import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/bizreach-dai2-shinsotsu/" },
  title: "ビズリーチは第二新卒でも使える？登録に年齢条件はなし・登録後に非公開基準の審査あり【公式FAQ・有価証券報告書で確認】",
  description:
    "ビズリーチに第二新卒が登録できるかを公式FAQ・利用規約・Visionalの有価証券報告書で確認しました。登録は誰でも可能ですが、登録後に非公開の基準で審査があり、求人は年収1,000万円以上が5割以上です。料金と若手が併用したいサービスも掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ビズリーチは第二新卒でも使える？登録条件・審査・料金を公式で確認",
    description: "登録に年齢条件はなく、登録後に非公開の基準で審査があります。第二新卒が使うときの注意点をまとめています。",
  },
};

const CHECKED = "2026年12月6日";
const link = "text-teal font-bold hover:underline";
const PREMIUM_WEB = 5478;

const facts = [
  { k: "登録条件", v: "「登録はどなたでも可能です」（日本語でのコミュニケーションが可能な方が対象）", s: "公式FAQ" },
  { k: "審査", v: "「登録後には、独自の基準（非公開）で審査を行っています」。承認された時点で職務経歴書が採用担当者に公開される", s: "公式FAQ" },
  { k: "年齢・年収の基準", v: "数値の公表なし。利用規約には「年収等の会員基準」を満たさない場合に強制退会とする規定がある", s: "利用規約 第4条・第5条" },
  { k: "第二新卒への言及", v: "FAQ・利用規約には記載なし。公式コラムで「25歳からの転職活動はビズリーチへ」と案内", s: "公式コラム" },
  { k: "求人の年収帯", v: "「年収1,000万円以上の求人が5割以上」（2026年1月末時点）", s: "公式トップ" },
  { k: "サービスの位置づけ", v: "「プロフェッショナル人材（管理職・専門職等）」に特化した採用プラットフォーム", s: "Visional 有価証券報告書" },
];

const faq = [
  {
    q: "ビズリーチは第二新卒でも登録できますか？",
    a: "登録できます。公式FAQでは「登録はどなたでも可能です」としており、年齢の条件はありません。ただし、登録後に「独自の基準（非公開）」で審査があり、承認されると職務経歴書が採用担当者に公開されます。利用規約には「年収等の会員基準」という記載もありますが、具体的な数値は公表されていません。",
  },
  {
    q: "第二新卒がビズリーチを使うときの注意点は何ですか？",
    a: "公式トップでは「年収1,000万円以上の求人が5割以上」（2026年1月末時点）と案内されており、管理職・専門職向けの求人が中心です。社会人経験が3年未満の場合、応募条件を満たす求人やスカウトの数は限られる可能性があります。若手向けのエージェントとの併用を検討するとよいでしょう。",
  },
  {
    q: "ビズリーチは無料で使えますか？",
    a: "無料のスタンダードステージで、求人の閲覧・応募とスカウトの閲覧・返信ができます。有料のプレミアムステージはWeb決済で30日5,478円（税込）、App Store決済で月5,500円（税込）で、1回限り1週間の無料体験があります。Web決済の無料体験は6日目までに自動更新を停止しないと料金が発生します。",
  },
  {
    q: "第二新卒とは何年目までですか？",
    a: "法令上の定義はありません。厚生労働省の資料で紹介されている労働政策研究・研修機構の調査では、企業に定義がない場合は「学校卒業後、おおむね3年以内の者」（新卒者を除き、職務経験の有無は問わない）としています。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "ビズリーチ よくある質問（登録条件・審査・料金・無料体験）", url: "https://www.bizreach.jp/faq/" },
  { label: "ビズリーチ 利用規約（2026年1月27日改訂・第4条・第5条・第23条）", url: "https://www.bizreach.jp/pages/service/rules/" },
  { label: "ビズリーチ プレミアムステージの案内（料金）", url: "https://www.bizreach.jp/lp/premium/" },
  { label: "ビズリーチ 公式トップ（導入企業数・ヘッドハンター数・求人の年収帯）", url: "https://www.bizreach.jp/" },
  { label: "ビズリーチ 公式コラム「25歳の転職市場での評価とは？」", url: "https://www.bizreach.jp/column/age25/" },
  { label: "ビジョナル株式会社 有価証券報告書 第7期（2026年10月21日提出・EDINET S100Z8ZJ）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100Z8ZJ.pdf" },
  { label: "厚生労働省「若年者雇用を取り巻く現状」資料1（第二新卒の定義の注記）", url: "https://www.mhlw.go.jp/file/05-Shingikai-12602000-Seisakutoukatsukan-Sanjikanshitsu_Roudouseisakutantou/0000065181.pdf" },
];

const th = "bg-gray-50 text-left px-3 py-2 border-b w-36 whitespace-nowrap";
const td = "px-3 py-2 border-b";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "ビズリーチは第二新卒でも使えるか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ビズリーチは第二新卒でも使える？登録に年齢条件はなし・登録後に審査あり【公式で確認】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "なし", l: "登録の年齢条件（公式FAQ「どなたでも可能」）" },
              { v: "非公開", l: "登録後の審査の基準" },
              { v: "5割以上", l: "年収1,000万円以上の求人（2026年1月末）" },
              { v: "無料", l: "スタンダードステージ（有料は30日5,478円〜）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            ビズリーチは第二新卒でも登録できます。公式FAQでは<strong>「登録はどなたでも可能です」</strong>としており、年齢の条件はありません。
            ただし、<strong>登録後に「独自の基準（非公開）」で審査</strong>があり、承認されて初めて職務経歴書が企業やヘッドハンターに公開されます。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            求人は「年収1,000万円以上の求人が5割以上」（2026年1月末時点）で、運営会社の有価証券報告書でも「プロフェッショナル人材（管理職・専門職等）」向けのサービスと位置づけられています。社会人経験が浅い第二新卒の方は、届くスカウトや応募できる求人が限られる可能性があるため、若手向けの転職エージェントと併用するのが現実的です。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に、ビズリーチの公式FAQ・利用規約・公式トップと、ビジョナル株式会社の有価証券報告書で確認しています。審査の基準は公表されていないため、承認されるかどうかは当サイトでは判断できません。
          </p>
        </div>

        <h2>ビズリーチの登録条件と第二新卒に関する公式の記載</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {facts.map((x) => (
                <tr key={x.k}><th className={th}>{x.k}</th><td className={td}>{x.v}<span className="block text-xs text-text-muted mt-1">出典：{x.s}</span></td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          公式FAQ・利用規約には「第二新卒」「20代」に限った記載はありません。一方、公式コラム「25歳の転職市場での評価とは？」では、第二新卒を「一般的に社会人経験がおおむね3年未満で、新卒入社から数年以内の層」と説明したうえで、「25歳からの転職活動はビズリーチへ」と案内しています。
          登録そのものは可能で、審査の結果によって職務経歴書が公開されるかどうかが決まる、というのが公式の記載から確認できる範囲です。
        </p>

        <h2>第二新卒の定義とビズリーチの対象との関係</h2>
        <p className="mb-4">
          第二新卒に法令上の定義はありません。厚生労働省の資料で紹介されている労働政策研究・研修機構の調査では、企業に定義がない場合は「学校卒業後、おおむね3年以内の者」（新卒者を除き、職務経験の有無は問わない）としています。
          詳しくは<Link href="/knowledge/dai2-shinsotsu-itsumade/" className={link}>第二新卒はいつまでか</Link>で整理しています。
        </p>
        <p className="mb-10">
          これに対し、ビズリーチは運営会社の有価証券報告書で「プロフェッショナル人材（管理職・専門職等）」に特化したプラットフォームと説明されています。
          第二新卒が対象外とされているわけではありませんが、サービスの中心は経験を積んだ人材向けの求人です。社会人経験1〜3年で、専門職としての経験や語学力などのアピール材料がある方は、スカウトを受けられる可能性があります。
        </p>

        <h2>料金：無料のスタンダードと有料のプレミアム</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">プラン</th>
                <th className="p-3 text-left">料金（税込）</th>
                <th className="p-3 text-left rounded-tr-lg">できること</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">スタンダードステージ</td><td className="p-3">無料</td><td className="p-3">求人の閲覧・応募、スカウトの閲覧・返信</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">プレミアムステージ</td><td className="p-3">Web決済 30日5,478円／App Store決済 月5,500円</td><td className="p-3">上記に加え、シゴト観診断、ビズリーチキャリアコンシェルジュの利用</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          プレミアムステージには1回限り1週間の無料体験があり、Web決済では6日目までに自動更新を停止しないと料金が発生します。日割りの払い戻しはありません（利用規約 第23条）。有料期間が終わっても、スタンダードステージの機能は使えます。
          Web決済で3か月続けた場合の料金は{(PREMIUM_WEB * 3).toLocaleString("ja-JP")}円です（当サイト計算）。第二新卒の方は、まず無料のスタンダードステージで届くスカウトの数と内容を確かめてから、有料にするか判断するとよいでしょう。
        </p>

        <h2>ビズリーチの規模（公式・有価証券報告書）</h2>
        <ul className="list-disc pl-6 space-y-2 mb-4 text-sm">
          <li>累計導入企業数 45,800社以上、登録ヘッドハンター数 9,500人以上（2026年7月末時点・公式トップ）</li>
          <li>スカウト可能会員数 353万人以上、年次利用中企業数 23,100以上（2026年7月期・有価証券報告書。スカウト可能会員は職務経歴書を「公開」にしている会員の数）</li>
          <li>BizReach事業の外部顧客向け売上高 801億26百万円で、連結売上高の80.7%（2026年7月期・有価証券報告書）</li>
          <li>ログインしない状態で、求人検索に条件を付けずに表示される件数は64,995件（{CHECKED}・当サイト確認）</li>
        </ul>
        <p className="text-xs text-text-muted mb-10">※求人検索の件数は公式が公表する「公開求人数」ではなく、当サイトが検索画面で確認した表示件数です。</p>

        <h2>第二新卒がビズリーチを使うときのポイント</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "職務経歴書を具体的に書く", d: "審査の基準は非公開ですが、承認されると職務経歴書が採用担当者に公開され、スカウトの判断材料になります。担当した業務・数値で示せる成果・使えるツールや資格を具体的に書いておくと、経験年数が短くても強みが伝わりやすくなります。" },
            { t: "若手向けのエージェントと併用する", d: "ビズリーチは求人の半数以上が年収1,000万円以上で、管理職・専門職が中心です。応募できる求人を確保するため、20代・第二新卒向けのエージェントと並行して使う方法が現実的です。" },
            { t: "有料プランは無料で試してから", d: "無料のスタンダードステージでも応募とスカウトへの返信はできます。プレミアムの無料体験を使う場合は、自動更新の停止期限（Web決済は6日目まで）に注意してください。" },
          ].map((x) => (
            <div key={x.t} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-1 text-sm">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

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
          <li><Link href="/knowledge/dai2-shinsotsu-itsumade/" className={link}>第二新卒はいつまでか</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link></li>
          <li><Link href="/review/mynavi-job20s/" className={link}>マイナビジョブ20'sの評判</Link></li>
          <li><Link href="/knowledge/sony-dai2-shinsotsu/" className={link}>ソニーに第二新卒で入れるか</Link></li>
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
