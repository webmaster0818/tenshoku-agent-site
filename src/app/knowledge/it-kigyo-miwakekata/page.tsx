import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/it-kigyo-miwakekata/" },
  title: "入ってはいけないIT企業の見分け方｜情報通信業の残業は月15.8時間で全産業の約1.6倍・偽装請負と多重下請を公的資料で確認",
  description:
    "入ってはいけないIT企業を見分けるために確認したい項目を、毎月勤労統計・雇用動向調査・過労死等の労災補償状況と、厚生労働省の偽装請負の判断基準、公正取引委員会の下請取引調査で整理しました。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "入ってはいけないIT企業の見分け方【公的データで確認】",
    description: "情報通信業の残業・離職率・労災の統計と、偽装請負・多重下請の確認方法を公的資料で整理しています。",
  },
};

const CHECKED = "2026年12月3日";

// 厚生労働省「毎月勤労統計調査 2025（令和7）年分 結果確報」第2表（事業所規模5人以上・月間平均）
const HOURS = [
  { k: "情報通信業（就業形態計）", total: 156.9, over: 15.8 },
  { k: "調査産業計（就業形態計）", total: 135.1, over: 9.8 },
  { k: "情報通信業（一般労働者）", total: 160.5, over: 16.5 },
  { k: "調査産業計（一般労働者）", total: 160.5, over: 13.2 },
  { k: "運輸業，郵便業（一般労働者）", total: 175.3, over: 24.1 },
  { k: "製造業（一般労働者）", total: 162.3, over: 14.7 },
];
// 厚生労働省「令和7年 雇用動向調査結果の概要」表4-2
const TURNOVER = [
  { k: "情報通信業", in: 13.6, out: 10.4 },
  { k: "産業計", in: 14.7, out: 13.7 },
];
// 厚生労働省「令和7年度 過労死等の労災補償状況」別添資料2 表2-2 精神障害（情報通信業）
const ROSAI = { r7: { req: 238, dec: 199, pay: 41 }, r6: { req: 183, dec: 175, pay: 30 }, total7: { req: 4958, pay: 1082 } };
// 公正取引委員会「ソフトウェア業の下請取引等に関する実態調査報告書」（2022年6月）図表3-2-1「中抜き」事業者の存在を感じたことがある割合
const NUKI = [
  { k: "全体（4,346社）", v: 25.9 },
  { k: "元請", v: 18.5 },
  { k: "中間下請", v: 29.2 },
  { k: "最終下請", v: 33.5 },
];

const faq = [
  {
    q: "IT業界は残業が多いのですか？",
    a: "厚生労働省「毎月勤労統計調査」の2025年分確報では、情報通信業の所定外労働時間は月15.8時間で、調査産業計の9.8時間の約1.6倍です。ただしパートタイム労働者の比率の差も影響しており、一般労働者どうしで比べると情報通信業16.5時間・調査産業計13.2時間です。運輸業・郵便業（24.1時間）など、情報通信業より長い産業もあります。",
  },
  {
    q: "IT企業の離職率は高いのですか？",
    a: `令和7年 雇用動向調査では、情報通信業の離職率は${TURNOVER[0].out}%で、産業計（${TURNOVER[1].out}%）より低い水準です。入職率は${TURNOVER[0].in}%で、離職率を3.2ポイント上回っています。会社ごとの差が大きいため、産業平均ではなく応募先の離職者数を確認することが大切です。`,
  },
  {
    q: "偽装請負かどうかはどう見分けますか？",
    a: "厚生労働省のガイドは、派遣か請負かは契約の形式ではなく、昭和61年労働省告示第37号に基づき実態で判断するとしています。請負や準委任の契約で客先に常駐していても、客先の担当者から作業の進め方や労働時間を直接指示されている場合は、偽装請負と判断される可能性があります。",
  },
  {
    q: "応募先の離職者数や残業時間を教えてもらえますか？",
    a: "若者雇用促進法第13条により、新卒者や既卒者などの「学校卒業見込者等」を募集する企業は、応募者から求められた場合、採用者数と離職者数・平均勤続年数、研修の有無、月平均所定外労働時間や有給休暇の取得日数などの区分からそれぞれ1つ以上の情報を提供する義務があります。中途採用の応募者には法律上の義務はありませんが、面接や内定時に質問することはできます。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "厚生労働省 毎月勤労統計調査 2025（令和7）年分結果確報 第2表 月間実労働時間及び出勤日数", url: "https://www.mhlw.go.jp/toukei/itiran/roudou/monthly/r07/25cr/25cr.html" },
  { label: "厚生労働省 令和7年雇用動向調査結果の概要（表4-1・表4-2）", url: "https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/dl/kekka_gaiyo-02.pdf" },
  { label: "厚生労働省 令和7年度「過労死等の労災補償状況」", url: "https://www.mhlw.go.jp/stf/newpage_74476.html" },
  { label: "厚生労働省 令和7年度 精神障害に関する事案の労災補償状況（別添資料2）", url: "https://www.mhlw.go.jp/content/11402000/001723467.pdf" },
  { label: "厚生労働省 労働基準関係法令違反に係る公表事案（令和8年11月30日掲載）", url: "https://www.mhlw.go.jp/kinkyu/151106.html" },
  { label: "厚生労働省・都道府県労働局 労働者派遣・請負を適正に行うためのガイド", url: "https://www.mhlw.go.jp/content/001704200.pdf" },
  { label: "厚生労働省 労働者供給事業業務取扱要領（令和7年6月）", url: "https://www.mhlw.go.jp/content/11600000/001497528.pdf" },
  { label: "e-Gov法令検索 職業安定法", url: "https://laws.e-gov.go.jp/law/322AC0000000141" },
  { label: "e-Gov法令検索 青少年の雇用の促進等に関する法律", url: "https://laws.e-gov.go.jp/law/345AC0000000098" },
  { label: "e-Gov法令検索 青少年の雇用の促進等に関する法律施行規則", url: "https://laws.e-gov.go.jp/law/427M60000100155" },
  { label: "公正取引委員会 ソフトウェア業の下請取引等に関する実態調査報告書（2022年6月29日）", url: "https://www.jftc.go.jp/houdou/pressrelease/2022/jun/220629_sw_03.pdf" },
];

const th = "p-3 text-right";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "入ってはいけないIT企業の見分け方" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            入ってはいけないIT企業の見分け方｜情報通信業の残業は月15.8時間で全産業の約1.6倍・偽装請負と多重下請を公的資料で確認
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "15.8時間", l: "情報通信業の月間所定外労働時間（調査産業計 9.8時間・2025年）" },
              { v: `${TURNOVER[0].out}%`, l: `情報通信業の離職率（産業計 ${TURNOVER[1].out}%・令和7年）` },
              { v: `${ROSAI.r7.pay}件`, l: `情報通信業の精神障害の労災支給決定（令和7年度・前年度${ROSAI.r6.pay}件）` },
              { v: "33.5%", l: "「中抜き」を感じたことがある最終下請の割合（公正取引委員会・2022年）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            入ってはいけないIT企業かどうかは、<strong>残業時間・離職者数・商流（元請か下請か）・客先常駐時の指揮命令の4点を、応募先に具体的な数字や体制で確認する</strong>ことで判断しやすくなります。
            厚生労働省の毎月勤労統計調査では、情報通信業の所定外労働時間は月15.8時間で調査産業計の約1.6倍ですが、離職率は10.4%で産業計（13.7%）より低く、業界全体が働きにくいとはいえません。
            問題は会社ごとの差にあるため、統計で業界の平均を知ったうえで、応募先の数字と比べることをおすすめします。
          </p>
          <p className="text-xs text-text-muted mt-3">
            統計・法令・行政資料は、いずれも{CHECKED}に公表元で確認しました。当サイトは個別の企業を「入ってはいけない」と判定するものではありません。
          </p>
        </div>

        <h2>情報通信業の労働時間：全産業との比較</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">産業（就業形態）</th>
                <th className={th}>総実労働時間（月）</th>
                <th className="p-3 text-right rounded-tr-lg">所定外労働時間（月）</th>
              </tr>
            </thead>
            <tbody>
              {HOURS.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.total}時間</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.over}時間</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※厚生労働省「毎月勤労統計調査 2025（令和7）年分 結果確報」第2表（事業所規模5人以上・月間平均）。
        </p>
        <p className="mb-10">
          就業形態計で比べると情報通信業の所定外労働時間は調査産業計の約1.6倍ですが、パートタイム労働者が多い産業を含む平均との比較である点に注意が必要です。
          一般労働者どうしで比べると、情報通信業16.5時間・調査産業計13.2時間で、差は月3.3時間です。
          業界平均が月15〜16時間程度であることを基準に、応募先の「月平均の残業時間」が大きく上回っていないか、固定残業代を何時間分含んでいるかを確認すると比較しやすくなります。
        </p>

        <h2>離職率と労災の状況</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">区分</th>
                <th className={th}>入職率</th>
                <th className="p-3 text-right rounded-tr-lg">離職率</th>
              </tr>
            </thead>
            <tbody>
              {TURNOVER.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.in}%</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.out}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※厚生労働省「令和7年 雇用動向調査結果の概要」表4-2（常用労働者計）。ソフトウェア業など中分類の離職率は公表されていません。
        </p>
        <p className="mb-10">
          情報通信業の離職率は産業計より3.3ポイント低い一方、精神障害の労災補償では、令和7年度に情報通信業で請求{ROSAI.r7.req}件・支給決定{ROSAI.r7.pay}件があり、前年度（請求{ROSAI.r6.req}件・支給決定{ROSAI.r6.pay}件）から増えています（全業種の支給決定は{ROSAI.total7.pay.toLocaleString("ja-JP")}件）。
          中分類では「情報サービス業」が請求件数で5位（181件）、職種別では「情報処理・通信技術者」が請求件数で9位（150件）でした（過労死等の労災補償状況 別添資料2）。
          なお、厚生労働省が公表している労働基準関係法令違反の送検事案（令和8年11月30日掲載分・410件）には業種欄がないため、IT企業の件数は数えられません。応募先の社名で検索して確認する使い方になります。
        </p>

        <h2>偽装請負と多重下請：客先常駐のIT企業で確認すること</h2>
        <p className="mb-4">
          厚生労働省・都道府県労働局のガイドは、派遣か請負かは「契約形式ではなく、37号告示に基づき、実態に即して判断」するとしています。
          昭和61年労働省告示第37号は、請負と認められるには、受注した会社が自ら業務の遂行方法・労働時間・配置を指示・管理し、発注者から独立して業務を処理していることを求めています。
          同ガイドのQ&amp;Aは、アジャイル型開発や準委任契約でも、発注者側が受注者側の開発担当者に直接、業務の遂行方法や労働時間を指示すれば偽装請負と判断されるとしています。
        </p>
        <p className="mb-4">
          また職業安定法第44条は、許可を受けた労働組合などの無料の事業を除き、労働者供給事業を禁止しています（違反は1年以下の拘禁刑または100万円以下の罰金・第64条）。
          厚生労働省の業務取扱要領は、派遣先が受け入れた派遣労働者をさらに別の会社に派遣する「二重派遣」は、同条により禁止されるとしています。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">商流上の立場</th>
                <th className="p-3 text-right rounded-tr-lg">「中抜き」事業者の存在を感じたことがある</th>
              </tr>
            </thead>
            <tbody>
              {NUKI.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.v}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※公正取引委員会「ソフトウェア業の下請取引等に関する実態調査報告書」（2022年6月29日）図表3-2-1。資本金3億円以下のソフトウェア業者約2万1,000社を対象とした調査です。公表から4年以上たっている点に注意してください。
        </p>
        <p className="mb-10">
          同調査では、商流の下に行くほど「中抜き」を感じた割合が高く、最終下請では33.5%でした。下請法違反に当たると考えられる経験として、買いたたき15.7%・不当な給付内容の変更14.2%・減額13.5%も挙がっています。
          商流が深い案件ほど単価が下がり、給与や労働時間に影響しやすいため、応募先が元請・一次請けの案件をどの程度持っているかは確認したい点です。
        </p>

        <h2>応募前・面接で確認すること</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "月平均の残業時間と固定残業代の時間数", d: "業界平均（一般労働者で月16.5時間）と比べます。固定残業代を含む求人では、何時間分か、超えた分が別に支払われるかを確認します。" },
            { t: "直近3年の採用者数と離職者数", d: "新卒・既卒の応募者は若者雇用促進法第13条により情報提供を求められます。中途採用でも、面接で配属予定部署の定着状況を質問することはできます。" },
            { t: "元請・一次請けの比率と、客先常駐の割合", d: "主要な取引先と、自社が何次請けとして参画している案件が多いかを確認します。客先常駐が中心の場合は、常駐先で誰から作業指示を受けるのかも確認しておくと安心です。" },
            { t: "常駐先での指揮命令と勤怠管理の体制", d: "請負・準委任の契約で、常駐先の担当者が作業の進め方や労働時間を直接指示している場合は、37号告示に照らして偽装請負に当たる可能性があります。自社の管理者が常駐先にいるか、勤怠を誰が管理しているかを質問します。" },
            { t: "応募先の社名で公表事案を検索する", d: "厚生労働省の「労働基準関係法令違反に係る公表事案」は、送検された企業名・所在地・違反法条を掲載しています。令和8年11月30日掲載分は、令和7年11月1日から令和8年10月31日までの公表事案です。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mb-10">
          ブラック企業全般の特徴は<Link href="/knowledge/black-kigyo-tokucho/" className="text-teal font-bold hover:underline">ブラック企業の特徴と見分け方</Link>、IT職種の給与は<Link href="/knowledge/programmer-nenshu/" className="text-teal font-bold hover:underline">プログラマーの年収</Link>と<Link href="/knowledge/infra-engineer-nenshu/" className="text-teal font-bold hover:underline">インフラエンジニアの年収</Link>にまとめています。
          IT業界の求人に詳しい転職エージェントは<Link href="/review/levtech/" className="text-teal font-bold hover:underline">レバテックキャリアの評判</Link>のページで紹介しています。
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
          <li><Link href="/knowledge/black-kigyo-tokucho/" className="text-teal font-bold hover:underline">ブラック企業の特徴と見分け方</Link></li>
          <li><Link href="/knowledge/it-consul-yametoke/" className="text-teal font-bold hover:underline">ITコンサルはやめとけと言われる理由</Link></li>
          <li><Link href="/knowledge/zangyo-average/" className="text-teal font-bold hover:underline">残業時間の平均</Link></li>
          <li><Link href="/knowledge/shigoto-hosareru/" className="text-teal font-bold hover:underline">仕事を干されたときに確認すること</Link></li>
          <li><Link href="/knowledge/ginkoin-tenshokusaki/" className="text-teal font-bold hover:underline">銀行員の転職先</Link></li>
          <li><Link href="/knowledge/houmon-eigyo-kotsu/" className="text-teal font-bold hover:underline">訪問営業のコツ</Link></li>
          <li><Link href="/review/massmedian/" className="text-teal font-bold hover:underline">マスメディアンの評判（Web・デジタル職の転職エージェント）</Link></li>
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
