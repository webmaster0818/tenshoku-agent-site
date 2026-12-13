import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/zangyo-shitakunai/" },
  title: "残業したくないのはわがまま？若年正社員で転職したい人の50.0%が労働時間・休日の条件を重視・残業を断れる場合と断れない場合【厚生労働省の統計・最高裁判決で確認】",
  description:
    "残業したくないと考えることはわがままなのかを、厚生労働省の統計と労働基準法・最高裁判決で確認しました。初めての会社を辞めた理由の1位は「労働時間・休日・休暇の条件がよくなかった」28.5%です。36協定と就業規則がある場合の残業義務と、残業の少ない職場への転職で確かめる点を掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "残業したくないのはわがまま？厚生労働省の統計と最高裁判決で確認",
    description: "労働時間を理由にした退職・転職の割合と、残業を断れる場合・断れない場合を一次情報で整理しています。",
  },
};

const CHECKED = "2026年12月13日";
const link = "text-teal font-bold hover:underline";
const thc = "p-3 text-right";

// 厚生労働省「令和5年 若年者雇用実態調査」表17 初めて勤務した会社をやめた理由のうち「労働時間・休日・休暇の条件がよくなかった」（3つまでの複数回答・%）
const YAMETA = [
  { k: "総数", v: 28.5 },
  { k: "男性", v: 27.2 },
  { k: "女性", v: 29.5 },
  { k: "20〜24歳", v: 31.0 },
  { k: "25〜29歳", v: 26.8 },
  { k: "30〜34歳", v: 28.6 },
  { k: "正社員", v: 33.3 },
  { k: "正社員以外", v: 21.8 },
];

// 同 表19 転職したいと思っている若年正社員の転職希望理由（複数回答・%）の推移
const KAWARITAI = [
  { y: "平成25年", v: 40.4 },
  { y: "平成30年", v: 46.1 },
  { y: "令和5年", v: 50.0 },
];

const faqData = [
  {
    q: "残業したくないと考えるのはわがままですか？",
    a: "統計上、労働時間を重視する人は少数派ではありません。厚生労働省「令和5年 若年者雇用実態調査」では、初めて勤務した会社を辞めた理由の1位が「労働時間・休日・休暇の条件がよくなかった」（28.5%）で、転職したいと思っている若年正社員の50.0%が「労働時間・休日・休暇の条件がよい会社にかわりたい」と答えています。ただし、36協定と就業規則の定めがある職場では、残業命令に従う義務が生じる場合があります。",
  },
  {
    q: "残業は断れますか？",
    a: "36協定の締結・届出がなければ、使用者は1日8時間・週40時間を超えて働かせることはできません（労働基準法 第32条・第36条）。一方、最高裁（平成3年11月28日判決）は、36協定を届け出たうえで就業規則に業務上の事由があれば残業させることができる旨の合理的な定めがある場合、労働者は「労働契約に定める労働時間を超えて労働をする義務を負う」と判断しています。個別の事情は労働基準監督署などに相談してください。",
  },
  {
    q: "残業時間には上限がありますか？",
    a: "あります。36協定で定める残業の限度時間は原則として月45時間・年360時間で、臨時的な特別の事情がある場合（特別条項）も、年720時間以内、休日労働を含め月100時間未満、2〜6か月平均80時間以内、月45時間を超えられるのは年6か月までです（労働基準法 第36条）。新技術・新商品等の研究開発業務など、適用が除外される業務もあります。",
  },
  {
    q: "残業の平均は月何時間ですか？",
    a: "厚生労働省「毎月勤労統計調査 令和7年分結果確報」では、事業所規模5人以上の一般労働者の所定外労働時間は月13.2時間です。業種別の値は当サイトの残業時間の平均のページにまとめています。",
  },
  {
    q: "残業したくないことを転職理由にしてよいですか？",
    a: "転職者の実態として珍しい理由ではありません。令和7年 転職者実態調査では、自己都合で離職した転職者の23.4%が「労働条件（賃金以外）がよくなかったから」を理由に挙げています（3つまでの複数回答）。面接では、残業を避けたい理由を、業務の成果や働き方の希望と結び付けて説明するとよいでしょう。",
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
  { label: "厚生労働省「令和5年 若年者雇用実態調査の概況」個人調査 表17（初めて勤務した会社をやめた理由）", url: "https://www.mhlw.go.jp/toukei/list/dl/4-21c-jyakunenkoyou-r05_07.pdf" },
  { label: "厚生労働省「令和5年 若年者雇用実態調査の概況」個人調査 表18・表19（転職の希望と理由）", url: "https://www.mhlw.go.jp/toukei/list/dl/4-21c-jyakunenkoyou-r05_08.pdf" },
  { label: "厚生労働省「令和7年 転職者実態調査の概況」個人調査 表11（自己都合の離職理由）", url: "https://www.mhlw.go.jp/toukei/list/dl/6-18c-r07-2-02.pdf" },
  { label: "厚生労働省「毎月勤労統計調査 令和7年分結果確報」第2表", url: "https://www.mhlw.go.jp/toukei/itiran/roudou/monthly/r07/25cr/dl/pdf25cr.pdf" },
  { label: "e-Gov法令検索 労働基準法（第32条・第36条・第37条）", url: "https://laws.e-gov.go.jp/law/322AC0000000049" },
  { label: "e-Gov法令検索 労働基準法第三十七条第一項の時間外及び休日の割増賃金に係る率の最低限度を定める政令", url: "https://laws.e-gov.go.jp/law/406CO0000000005" },
  { label: "裁判所 最高裁判所第一小法廷 平成3年11月28日判決（昭和61(オ)840）", url: "https://www.courts.go.jp/hanrei/52731/detail2/index.html" },
];

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "残業したくないのはわがままか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            残業したくないのはわがまま？労働時間を理由にした退職・転職の割合と、残業を断れる場合・断れない場合
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "28.5%", l: "初めての会社を辞めた理由「労働時間・休日・休暇の条件」（1位・令和5年）" },
              { v: "50.0%", l: "転職したい若年正社員のうち労働時間・休日の条件がよい会社を希望（令和5年）" },
              { v: "月45時間", l: "36協定で定める残業の原則の上限（年360時間）" },
              { v: "13.2時間", l: "一般労働者の月の所定外労働時間（令和7年）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            残業したくないと考える人は少数派ではありません。厚生労働省の調査では、初めて勤務した会社を辞めた理由の1位は<strong>「労働時間・休日・休暇の条件がよくなかった」（28.5%）</strong>で、
            転職したいと思っている若年正社員の<strong>50.0%</strong>が労働時間・休日・休暇の条件がよい会社を希望しています。
            一方で、<strong>36協定と就業規則に合理的な定めがある職場では、残業命令に従う義務が生じる</strong>とした最高裁判決があります。残業を避けたい場合は、入社前に残業の実態を確かめて職場を選ぶことが現実的です。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に、厚生労働省の統計調査、e-Gov法令検索の労働基準法、裁判所の判例検索で確認した内容です。個別の労働問題についての法的な判断は、労働基準監督署や弁護士にご相談ください。
          </p>
        </div>

        <h2>労働時間・休日を理由に辞める人・転職したい人の割合</h2>
        <p>
          厚生労働省「令和5年 若年者雇用実態調査」は、15〜34歳の若年労働者に初めて勤務した会社を辞めた理由を聞いています（3つまでの複数回答）。
          「労働時間・休日・休暇の条件がよくなかった」は28.5%で最も多く、「人間関係がよくなかった」26.4%、「賃金の条件がよくなかった」21.8%を上回りました。
        </p>
        <div className="overflow-x-auto mb-4 mt-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">区分</th>
                <th className="p-3 text-right rounded-tr-lg">「労働時間・休日・休暇の条件がよくなかった」</th>
              </tr>
            </thead>
            <tbody>
              {YAMETA.map((x) => (
                <tr key={x.k} className={`border-b border-gray-100 ${x.k === "総数" ? "bg-teal/5 font-bold text-navy" : ""}`}>
                  <td className="p-3">{x.k}</td>
                  <td className={thc}>{x.v.toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※厚生労働省「令和5年 若年者雇用実態調査の概況」個人調査 表17（初めて勤務した会社をやめた若年労働者＝100）。正社員・正社員以外は初めて勤務した会社での雇用形態です。{CHECKED}確認。
        </p>
        <p className="mb-4">
          同じ調査で、今後「転職したいと思っている」若年正社員は31.2%で、そのうち「労働時間・休日・休暇の条件がよい会社にかわりたい」と答えた人の割合は次のように増えています（表19）。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">調査年</th>
                <th className="p-3 text-right rounded-tr-lg">「労働時間・休日・休暇の条件がよい会社にかわりたい」</th>
              </tr>
            </thead>
            <tbody>
              {KAWARITAI.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className={thc}>{x.v.toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※同 表19（転職したいと思っている若年正社員＝100・複数回答）。令和5年の1位は「賃金の条件がよい会社にかわりたい」59.9%です。{CHECKED}確認。</p>
        <p className="mb-10">
          年齢を限らない転職者全体でも、令和7年 転職者実態調査では、自己都合で離職した転職者の23.4%が「労働条件（賃金以外）がよくなかったから」を理由に挙げています（表11・3つまでの複数回答）。
          最も多い理由は「賃金が低かったから」25.5%で、労働条件は賃金と並ぶ主要な転職理由の1つです。
          自分に合わない仕事かどうかを統計から考える方法は<Link href="/knowledge/shigoto-muitenai/" className={link}>仕事が向いていないと感じたとき</Link>にまとめています。
        </p>

        <h2>残業を断れる場合・断れない場合</h2>
        <p>
          労働基準法は、休憩時間を除き1週間40時間・1日8時間を超えて働かせることを禁止しています（第32条）。
          この時間を超えて働かせるには、労働者の過半数で組織する労働組合（ない場合は過半数代表者）と書面で協定を結び、労働基準監督署に届け出る必要があります（第36条・いわゆる36協定）。
        </p>
        <div className="overflow-x-auto mb-4 mt-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職場の状況</th>
                <th className="p-3 text-left rounded-tr-lg">残業命令の扱い（根拠）</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">36協定を締結・届出していない</td><td className="p-3">法定労働時間を超えて働かせることはできない（労働基準法 第32条・第36条第1項）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">36協定の上限を超える残業</td><td className="p-3">原則 月45時間・年360時間。特別条項でも年720時間以内・月100時間未満（休日労働を含む）・2〜6か月平均80時間以内・月45時間超は年6か月まで（第36条第4項〜第6項）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">36協定を届け出て、就業規則に業務上の事由で残業させることができる合理的な定めがある</td><td className="p-3">労働者は「労働契約に定める労働時間を超えて労働をする義務を負う」（最高裁 平成3年11月28日判決）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※e-Gov法令検索 労働基準法、裁判所 最高裁判所第一小法廷 平成3年11月28日判決（昭和61(オ)840・民集45巻8号1270頁）。判決は昭和62年改正前の労働基準法の事案です。新技術・新商品等の研究開発業務には第36条の上限の一部が適用されません（第36条第11項）。{CHECKED}確認。
        </p>
        <p className="mb-10">
          最高裁判決は、36協定の範囲内で「一定の業務上の事由があれば」労働時間を延長して働かせることができる旨を就業規則で定め、その内容が合理的である場合に残業の義務を認めたものです。
          つまり、残業そのものを一律に断る権利が法律で保障されているわけではありませんが、36協定の上限を超える残業や、届出のない残業を命じることは認められていません。
          残業をした場合、使用者は25%以上（月60時間を超えた部分は50%以上）の割増賃金を支払う必要があります（第37条・割増賃金令）。月70時間前後の残業の違法性は<Link href="/knowledge/zangyo-70jikan/" className={link}>残業70時間は違法か</Link>で詳しく説明しています。
        </p>

        <h2>残業の少ない職場に転職するときに確かめること</h2>
        <p>
          厚生労働省「毎月勤労統計調査 令和7年分結果確報」では、事業所規模5人以上の一般労働者の所定外労働時間は月13.2時間です（第2表）。業種によって差があるため、平均と比べて応募先の残業時間を確かめることが大切です。
        </p>
        <ul className="list-disc pl-6 text-sm space-y-2 mb-4">
          <li>求人票の「時間外労働の有無」と「月平均時間外労働時間」、固定残業代（みなし残業）の時間数</li>
          <li>企業が公表している平均残業時間・有給休暇取得率（厚生労働省「女性の活躍推進企業データベース」や「しょくばらぼ」で確認できる場合があります）</li>
          <li>36協定の特別条項の有無と、繁忙期の残業の見込み（面接や内定後の条件確認で質問できます）</li>
        </ul>
        <p className="mb-10">
          残業の少ない職種は<Link href="/knowledge/teiji-kaereru-shigoto/" className={link}>定時で帰れる仕事</Link>、業種別の残業時間は<Link href="/knowledge/zangyo-average/" className={link}>残業時間の平均</Link>にまとめています。
          面接で働き方の希望をどう伝えるかは<Link href="/knowledge/mensetsu-shitsumon-kotaekata/" className={link}>面接でよく聞かれる質問と答え方</Link>も参考にしてください。
          転職エージェントを使うと、求人票に書かれていない残業の実態を担当者経由で確認できる場合があります（<Link href="/knowledge/how-to-choose/" className={link}>転職エージェントの選び方</Link>）。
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

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/knowledge/zangyo-average/" className={link}>残業時間の平均（業種別）</Link></li>
          <li><Link href="/knowledge/zangyo-70jikan/" className={link}>残業70時間は違法か</Link></li>
          <li><Link href="/knowledge/teiji-kaereru-shigoto/" className={link}>定時で帰れる仕事</Link></li>
          <li><Link href="/knowledge/shigoto-muitenai/" className={link}>仕事が向いていないと感じたとき</Link></li>
          <li><Link href="/knowledge/mensetsu-shitsumon-kotaekata/" className={link}>面接でよく聞かれる質問と答え方</Link></li>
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
