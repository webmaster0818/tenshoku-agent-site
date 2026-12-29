import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/ninkatsu-tenshoku/" },
  title: "妊活中の転職で確認すること｜入社1年未満の育休・給付金の条件と不妊治療の両立支援【厚生労働省の資料で確認】",
  description:
    "妊活中に転職するときに確認したい育児休業・育児休業給付金・出産手当金の加入期間の条件を、法令と厚生労働省・協会けんぽの資料で整理しました。不妊治療の両立支援制度がある企業は26.5%、くるみんプラス認定は202社です。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "妊活中の転職で確認すること｜育休・給付金の条件と両立支援",
    description: "入社1年未満の育児休業、育児休業給付金の12か月要件、不妊治療の両立支援制度の普及状況を公的資料で確認しています。",
  },
};

const CHECKED = "2026年12月6日";
const link = "text-teal font-bold hover:underline";
const th = "p-3 text-right";

// 厚生労働省「不妊治療と仕事の両立に係る諸問題についての総合的調査」（令和5年度）図26 不妊治療中または治療経験者（n=257）
const BALANCE = [
  { l: "両立している（していた）", v: 55.3 },
  { l: "両立できず仕事を辞めた", v: 10.9 },
  { l: "両立できず不妊治療をやめた", v: 7.8 },
  { l: "両立できず雇用形態を変えた", v: 7.4 },
  { l: "治療当時は働いていなかった", v: 18.7 },
];

// 同調査 図6 企業の支援制度（n=1,852）
const COMPANY = [
  { l: "制度化して行っている", v: 10.6 },
  { l: "制度化されていないが個別に対応している", v: 15.9 },
  { l: "行っていない", v: 73.5 },
];

const RULES = [
  {
    item: "育児休業（育児・介護休業法）",
    cond: "法律上は入社直後から申出できる。ただし労使協定があれば「引き続き雇用された期間が一年に満たない労働者」は対象外にできる（第6条第1項）",
    check: "転職先の就業規則・労使協定で入社1年未満を除外しているか",
  },
  {
    item: "育児休業給付金（雇用保険法）",
    cond: "育児休業を開始した日前2年間に、賃金支払基礎日数11日以上（ない場合は就業時間80時間以上）の月が12か月以上",
    check: "前職の加入期間を通算できるか（離職から1年以内に再就職し、失業給付の受給資格決定を受けていない場合）",
  },
  {
    item: "出産手当金（健康保険）",
    cond: "在職中の被保険者が出産のため休み、給与の支払いがない期間に支給。加入期間が12か月未満の場合は、日額の計算に上限（標準報酬月額32万円）がある",
    check: "退職後も受け取るには、退職日までに被保険者期間が継続して1年以上必要",
  },
  {
    item: "出産育児一時金（健康保険）",
    cond: "1児につき50万円（産科医療補償制度加入機関で在胎週数22週以降の出産）",
    check: "退職後6か月以内の出産で前の健康保険から受け取るには、継続して1年以上の被保険者期間が必要",
  },
];

const faq = [
  {
    q: "入社してすぐに妊娠した場合、育児休業は取れますか？",
    a: "育児・介護休業法では、入社直後でも育児休業を申し出ることができます。ただし、労使協定を結んでいる会社では「当該事業主に引き続き雇用された期間が一年に満たない労働者」を対象外にできます（第6条第1項）。転職先の就業規則と労使協定で、入社1年未満の人が除外されていないかを確認する必要があります。",
  },
  {
    q: "転職したばかりでも育児休業給付金はもらえますか？",
    a: "育児休業給付金は、育児休業を開始した日前2年間に賃金支払基礎日数が11日以上ある月が12か月以上あることが条件です（厚生労働省 Q&A）。前職の離職日から1年以内に再就職し、前職の離職で失業給付の受給資格決定を受けていない場合は、前職の加入期間を通算できます（厚生労働省 働く女性の心とからだの応援サイト）。",
  },
  {
    q: "面接で妊活中かどうかを伝える必要はありますか？",
    a: "伝える義務を定めた法令はありません。厚生労働省は、応募者の適性・能力に関係のない事項を面接で質問するなどして把握しないことが重要としており、男女雇用機会均等法の指針では、結婚の予定の有無や子どもが生まれた場合の継続就労の希望などを女性にだけ質問することを、性別による差別的な取扱いの例に挙げています。",
  },
  {
    q: "不妊治療の休暇制度がある会社はどのくらいありますか？",
    a: `厚生労働省の令和5年度調査では、不妊治療を行う従業員が受けられる支援制度等がある企業は26.5%（制度化10.6%・個別対応15.9%）でした。制度がある企業で最も多い内容は「不妊治療に利用可能な休暇制度」（47.8%）です。両立支援に取り組む企業の認定「くるみんプラス」「プラチナくるみんプラス」は、令和8年9月末時点で合計202社です。`,
  },
  {
    q: "不妊治療の保険適用に年齢の上限はありますか？",
    a: "体外受精などの生殖補助医療は、治療開始時に女性の年齢が43歳未満であることが保険適用の条件です。回数は、40歳未満は1子ごとに通算6回まで、40歳以上43歳未満は通算3回までです（こども家庭庁 リーフレット）。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "厚生労働省「不妊治療と仕事の両立に係る諸問題についての総合的調査」（令和5年度・報告書）", url: "https://www.mhlw.go.jp/content/11910000/001168037.pdf" },
  { label: "厚生労働省 不妊治療と仕事との両立", url: "https://www.mhlw.go.jp/stf/newpage_14408.html" },
  { label: "厚生労働省 プラス認定状況（令和8年9月末現在）", url: "https://www.mhlw.go.jp/content/11909000/kurumin.pdf" },
  { label: "厚生労働省 不妊治療を受けながら働き続けられる職場づくりのためのマニュアル（令和8年3月）", url: "https://www.mhlw.go.jp/content/11909000/001663160.pdf" },
  { label: "こども家庭庁 不妊治療の保険適用 リーフレット", url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/bef0ee9a-c14d-4203-b02b-051adf80f495/cf3a6623/20230401_policies_boshihoken_funin_01.pdf" },
  { label: "e-Gov法令検索 育児休業、介護休業等育児又は家族介護を行う労働者の福祉に関する法律", url: "https://laws.e-gov.go.jp/law/403AC0000000076" },
  { label: "e-Gov法令検索 雇用の分野における男女の均等な機会及び待遇の確保等に関する法律", url: "https://laws.e-gov.go.jp/law/347AC0000000113" },
  { label: "厚生労働省 Q&A～育児休業等給付～", url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000158500.html" },
  { label: "厚生労働省 働く女性の心とからだの応援サイト（育児休業給付の加入期間の通算）", url: "https://www.bosei-navi.mhlw.go.jp/senmon/senmon25.html" },
  { label: "協会けんぽ 出産手当金について", url: "https://www.kyoukaikenpo.or.jp/benefit/childbirth/001/index.html" },
  { label: "協会けんぽ 出産育児一時金について", url: "https://www.kyoukaikenpo.or.jp/benefit/childbirth/002/index.html" },
  { label: "厚生労働省 性差別禁止指針（平成18年厚生労働省告示第614号）", url: "https://www.mhlw.go.jp/file/06-Seisakujouhou-11900000-Koyoukintoujidoukateikyoku/0000209450.pdf" },
  { label: "厚生労働省 公正な採用選考の基本", url: "https://www.mhlw.go.jp/www2/topics/topics/saiyo/saiyo1.htm" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "妊活中の転職で確認すること" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            妊活中の転職で確認すること｜入社1年未満の育休・給付金の条件と不妊治療の両立支援
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "12か月", l: "育児休業給付金に必要な雇用保険の加入月数（休業前2年間）" },
              { v: "1年未満", l: "労使協定で育児休業の対象外にできる勤続期間" },
              { v: "26.5%", l: "不妊治療の支援制度等がある企業（令和5年度）" },
              { v: "202社", l: "くるみんプラス等の認定企業（令和8年9月末）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            妊活中に転職する場合は、<strong>転職先で入社1年未満の人が育児休業の対象外になっていないか</strong>と、<strong>雇用保険の加入期間が途切れないか</strong>を先に確認することが大切です。
            育児休業給付金は休業前2年間に12か月以上の加入月が必要で、前職の期間は離職から1年以内に再就職すれば通算できます。
            不妊治療の支援制度がある企業は26.5%にとどまるため、休暇制度や柔軟な働き方の有無は求人票や面接で確かめる必要があります。
          </p>
          <p className="text-xs text-text-muted mt-3">
            法令・厚生労働省・こども家庭庁・協会けんぽの資料は、いずれも{CHECKED}に確認しました。個別の受給可否は、勤務先・ハローワーク・加入している健康保険にご確認ください。
          </p>
        </div>

        <h2>転職直後の妊娠・出産で確認する4つの条件</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">制度</th>
                <th className="p-3 text-left">条件（公的資料の記載）</th>
                <th className="p-3 text-left rounded-tr-lg">転職時に確認すること</th>
              </tr>
            </thead>
            <tbody>
              {RULES.map((x) => (
                <tr key={x.item} className="border-b border-gray-100">
                  <td className="p-3 font-bold text-navy">{x.item}</td>
                  <td className="p-3">{x.cond}</td>
                  <td className="p-3 text-text-secondary">{x.check}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※育児・介護休業法 第6条第1項（e-Gov）、厚生労働省「Q&amp;A～育児休業等給付～」、厚生労働省 働く女性の心とからだの応援サイト、協会けんぽ「出産手当金について」「出産育児一時金について」（{CHECKED}確認）。
        </p>
        <p className="mb-10">
          4つのうち、転職のタイミングで差が出やすいのは育児休業と育児休業給付金です。たとえば前職を退職して3か月の空白期間を置いてから入社し、入社半年で育児休業に入る場合、休業前2年間の加入月数が12か月に届くかどうかは前職の勤続月数と空白期間の長さで決まります。
          空白期間に失業給付の受給資格決定を受けると前職の期間は通算できなくなるため、転職活動中に失業給付を申請するかどうかも、妊活の予定と合わせて考える必要があります。
        </p>

        <h2>不妊治療と仕事の両立：経験者の約4人に1人が働き方を変えている</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">不妊治療中・治療経験者の状況（n=257）</th>
                <th className="p-3 text-right rounded-tr-lg">割合</th>
              </tr>
            </thead>
            <tbody>
              {BALANCE.map((x) => (
                <tr key={x.l} className="border-b border-gray-100">
                  <td className="p-3">{x.l}</td>
                  <td className={th}>{x.v}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※厚生労働省「不妊治療と仕事の両立に係る諸問題についての総合的調査」（令和5年度・有限責任監査法人トーマツ）図26。労働者アンケートは2023年8月にインターネット調査で2,000人が回答（{CHECKED}確認）。
        </p>
        <p className="mb-10">
          厚生労働省は、不妊治療を経験した人のうち26.1%が両立できずに離職・雇用形態の変更・治療の中止のいずれかをしていると説明しています。
          生殖補助医療で生まれた子どもは2023年に85,048人で、全出生児の11.7%（約8.6人に1人）にあたります（厚生労働省マニュアル（令和8年3月）。出典は日本産科婦人科学会「ARTデータブック（2023年）」と人口動態統計）。
          通院の頻度や時期は治療の段階で変わり、急に通院日が決まることもあるため、今の職場で調整が難しいことが転職を考えるきっかけになる場合があります。
        </p>

        <h2>企業の支援制度は4社に1社程度</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">不妊治療を行う従業員が受けられる支援制度等（n=1,852）</th>
                <th className="p-3 text-right rounded-tr-lg">割合</th>
              </tr>
            </thead>
            <tbody>
              {COMPANY.map((x) => (
                <tr key={x.l} className="border-b border-gray-100">
                  <td className="p-3">{x.l}</td>
                  <td className={th}>{x.v}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※同調査 図6。企業アンケートは従業員10人以上の6,000社に送付し1,859社が回答（回収率31.0%・2023年7〜8月）。企業規模別の集計は公表されていません（{CHECKED}確認）。
        </p>
        <p className="mb-10">
          支援制度がある企業で最も多い内容は「不妊治療に利用可能な休暇制度」（47.8%）です。
          両立支援に取り組む企業を外から見分ける目安として、次世代育成支援対策推進法に基づく「くるみんプラス」認定（令和4年4月開始）があります。
          くるみん等の認定に加えて、不妊治療のための休暇制度と柔軟な働き方の制度の両方を整え、方針の周知・研修・両立支援担当者の選任を行った企業が認定され、令和8年9月末時点でくるみんプラス85社・プラチナくるみんプラス117社の合計202社です。
          厚生労働省のプラス認定状況の一覧で、応募先が認定を受けているかを確認できます。
        </p>

        <h2>妊活中の転職の進め方</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "入社日と妊活の予定から加入期間を数える", d: "育児休業給付金は休業前2年間で12か月以上の加入月が必要です。前職の勤続月数・空白期間・転職先での勤続見込みを月単位で書き出し、通算できる条件（離職から1年以内の再就職・失業給付の受給資格決定なし）に当てはまるかを確認します。" },
            { t: "内定後に就業規則と労使協定を確認する", d: "入社1年未満の人を育児休業の対象外にしているかどうかは会社ごとに異なります。内定後の条件確認で、育児休業の対象者と、不妊治療に使える休暇（特別休暇・時間単位の年休など）の有無を確認しておくと、入社後の予定が立てやすくなります。" },
            { t: "面接では働き方の条件として確認する", d: "妊活の予定を伝える義務はありません。通院との両立が必要な場合は、フレックスタイム・テレワーク・時間単位の年休など、働き方の制度として質問すると確認しやすくなります。" },
            { t: "保険適用の年齢と回数も合わせて考える", d: "生殖補助医療の保険適用は治療開始時に女性が43歳未満で、40歳未満は通算6回・40歳以上43歳未満は通算3回までです。転職のために治療を先送りする場合は、この上限も考慮に入れる必要があります。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mb-10">
          転職エージェントとの面談の準備は<Link href="/knowledge/interview-prep/" className={link}>転職エージェントとの面談の進め方</Link>、30代女性の転職は<Link href="/knowledge/30dai-josei-tenshoku/" className={link}>30代女性の転職</Link>、条件交渉の進め方は<Link href="/knowledge/how-to-choose/" className={link}>転職エージェントの選び方</Link>にまとめています。
          女性向けの転職支援は<Link href="/type/women/" className={link}>女性向けの転職エージェント比較</Link>、入社時から時短勤務ができる正社員求人を扱うサービスは<Link href="/review/realme-career/" className={link}>リアルミーキャリアの口コミ・評判</Link>に掲載しています。
        </p>

        <p className="mb-10">
          結婚の予定も重なる場合は、<Link href="/knowledge/kekkon-tenshoku-timing/" className={link}>結婚と転職のタイミング</Link>で、有給休暇や失業給付の条件を確認できます。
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
