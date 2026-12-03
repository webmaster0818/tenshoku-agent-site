import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/ginkoin-tenshokusaki/" },
  title: "銀行員の転職先｜金融・保険業から転職した人の行き先は同業界が約2割・産業別の内訳と銀行業の給与【令和7年 雇用動向調査】",
  description:
    "銀行員の転職先を、厚生労働省「令和7年 雇用動向調査」の産業間移動の表で確認しました。金融業・保険業から転職した16.3万人の行き先の内訳、銀行業の給与（賃金構造基本統計調査）、転職時に確認したい資格の扱いを掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "銀行員の転職先｜金融・保険業から転職した人の行き先【雇用動向調査】",
    description: "金融業・保険業から転職した人が、どの産業に移ったかを厚生労働省の統計で確認しています。",
  },
};

const CHECKED = "2026年12月3日";

// 厚生労働省「令和7年 雇用動向調査」第11-1表（年計）前職産業＝金融業，保険業・就業経験1年未満（転職入職者）の現職産業別 入職者数（千人）
const TOTAL = 163.4;
const FLOW = [
  { k: "サービス業（他に分類されないもの）", v: 62.6 },
  { k: "金融業，保険業（同じ産業の中での転職）", v: 32.2, hl: true },
  { k: "卸売業，小売業", v: 12.3 },
  { k: "宿泊業，飲食サービス業", v: 11.1 },
  { k: "情報通信業", v: 9.7 },
  { k: "医療，福祉", v: 8.1 },
  { k: "教育，学習支援業", v: 7.0 },
  { k: "製造業", v: 5.7 },
  { k: "学術研究，専門・技術サービス業", v: 4.4 },
  { k: "不動産業，物品賃貸業", v: 3.9 },
  { k: "その他（生活関連サービス・建設・運輸など5産業）", v: 6.4 },
];
const pct = (v: number, t = TOTAL) => ((v / t) * 100).toFixed(1);
// 同 男女別
const MALE = { total: 67.8, service: 29.4, same: 14.5 };
const FEMALE = { total: 95.6, service: 33.2, same: 17.7, retail: 10.7 };
// 同 金融業，保険業に入職した転職入職者 60.4千人のうち、前職も金融業，保険業 32.2千人
const IN_TOTAL = 60.4;

// 厚生労働省「令和7年 雇用動向調査結果の概要」表4-2 入職率・離職率
const RATES = [
  { k: "金融業，保険業", in: 8.7, out: 6.6 },
  { k: "産業計", in: 14.7, out: 13.7 },
];

// 厚生労働省「令和7年 賃金構造基本統計調査」一般労働者 産業中分類 第1表（企業規模10人以上・学歴計）／産業大分類 第1表
const WAGE = [
  { k: "銀行業（男女計）", age: 41.4, tenure: 15.4, kimatte: 449.1, shoteinai: 406.0, bonus: 1676.9 },
  { k: "　うち男性", age: 42.1, tenure: 16.6, kimatte: 527.9, shoteinai: 477.4, bonus: 2071.1 },
  { k: "　うち女性", age: 40.6, tenure: 14.0, kimatte: 359.8, shoteinai: 325.1, bonus: 1230.0 },
  { k: "協同組織金融業（信用金庫・信用組合など）", age: 40.7, tenure: 16.7, kimatte: 379.8, shoteinai: 356.9, bonus: 1442.7 },
  { k: "金融業，保険業", age: 44.2, tenure: 14.6, kimatte: 462.6, shoteinai: 437.0, bonus: 1688.2 },
  { k: "産業計", age: 44.4, tenure: 12.7, kimatte: 370.5, shoteinai: 340.6, bonus: 1009.6 },
];
const annual = (kimatte: number, bonus: number) => `約${((kimatte * 12 + bonus) / 10).toFixed(1)}万円`;

const faq = [
  {
    q: "銀行員の転職先で多いのはどこですか？",
    a: `銀行員だけの転職先を示す公的統計はありません。厚生労働省「令和7年 雇用動向調査」で、前職が金融業・保険業だった転職入職者${TOTAL}千人の行き先を見ると、サービス業（他に分類されないもの）が${pct(62.6)}%、同じ金融業・保険業が${pct(32.2)}%、卸売業・小売業が${pct(12.3)}%、宿泊業・飲食サービス業が${pct(11.1)}%、情報通信業が${pct(9.7)}%です（当サイト計算）。`,
  },
  {
    q: "銀行員は転職すると年収が下がりますか？",
    a: `令和7年 賃金構造基本統計調査では、銀行業（企業規模10人以上）の年収の目安は${annual(449.1, 1676.9)}で、産業計の${annual(370.5, 1009.6)}を上回ります（当サイト計算）。特に年間賞与が産業計の約1.7倍あるため、賞与の水準が低い業界へ移ると年収が下がる可能性があります。転職先の提示額は、月給と賞与を分けて比べることをおすすめします。`,
  },
  {
    q: "銀行で取った証券外務員の資格は転職先でも使えますか？",
    a: "日本証券業協会は、外務員資格は退職した場合や他の協会員へ転職した場合でも有効としています。ただし同協会は、特別会員一種・二種・四種の資格は証券会社の外務員資格としては有効ではないとしています。証券会社へ転職する場合は、自分の資格の種類を確かめておく必要があります。",
  },
  {
    q: "銀行業界の離職率は高いのですか？",
    a: `令和7年 雇用動向調査では、金融業・保険業の離職率は${RATES[0].out}%で、産業計（${RATES[1].out}%）の半分以下です。入職率も${RATES[0].in}%（産業計${RATES[1].in}%）で、人の出入りが少ない産業といえます。銀行業だけの離職率は公表されていません。`,
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "e-Stat 令和7年雇用動向調査 第11-1表「現職産業（大分類）、…前職産業（大分類）…別 入職者数」（年計）", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040489931" },
  { label: "厚生労働省 令和7年雇用動向調査結果の概要（表4-1・表4-2 産業別入職率・離職率）", url: "https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/dl/kekka_gaiyo-02.pdf" },
  { label: "厚生労働省 雇用動向調査 用語の解説（転職入職者の定義）", url: "https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/dl/yougo.pdf" },
  { label: "e-Stat 令和7年賃金構造基本統計調査 一般労働者 産業中分類 第1表（金融業，保険業）", url: "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040420852&fileKind=4" },
  { label: "e-Stat 令和7年賃金構造基本統計調査 一般労働者 産業大分類 第1表", url: "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040420843&fileKind=4" },
  { label: "日本証券業協会 外務員制度の概要", url: "https://www.jsda.or.jp/gaimuin/gaiyou.html" },
  { label: "日本証券業協会 外務員資格試験", url: "https://www.jsda.or.jp/gaimuin/shiken.html" },
  { label: "金融庁 地域金融力強化プラン（2025年12月19日）", url: "https://www.fsa.go.jp/news/r7/20251219/regional_financial_power_enhancement_plan.pdf" },
  { label: "日本FP協会 FP技能検定について", url: "https://www.jafp.or.jp/exam/about/" },
];

const th = "p-3 text-right";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "銀行員の転職先" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            銀行員の転職先｜金融・保険業から転職した人の行き先は同業界が約2割・産業別の内訳と銀行業の給与【令和7年 雇用動向調査】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: `${TOTAL}千人`, l: "前職が金融業・保険業の転職入職者（令和7年）" },
              { v: `${pct(32.2)}%`, l: "そのうち同じ金融業・保険業に転職した割合（当サイト計算）" },
              { v: `${RATES[0].out}%`, l: `金融業・保険業の離職率（産業計 ${RATES[1].out}%）` },
              { v: annual(449.1, 1676.9), l: "銀行業の年収の目安（10人以上・当サイト計算）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            厚生労働省「令和7年 雇用動向調査」によると、前職が金融業・保険業だった転職入職者は{TOTAL}千人で、<strong>行き先はサービス業（他に分類されないもの）が{pct(62.6)}%、同じ金融業・保険業が{pct(32.2)}%、卸売業・小売業が{pct(12.3)}%</strong>でした（当サイト計算）。
            銀行業だけの値は公表されていないため、金融業・保険業全体の数値です。
            銀行業の給与は産業計より高く、特に賞与の差が大きいため、転職先を選ぶときは月給と賞与を分けて比べることをおすすめします。
          </p>
          <p className="text-xs text-text-muted mt-3">
            雇用動向調査・賃金構造基本統計調査・日本証券業協会・金融庁の公表内容は、いずれも{CHECKED}に公表元で確認しました。構成比と年収の目安は当サイトで計算しています。
          </p>
        </div>

        <h2>金融業・保険業から転職した人はどの産業に移ったか</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">転職後の産業</th>
                <th className={th}>人数</th>
                <th className="p-3 text-right rounded-tr-lg">構成比</th>
              </tr>
            </thead>
            <tbody>
              {FLOW.map((x) => (
                <tr key={x.k} className={`border-b border-gray-100 ${x.hl ? "bg-teal/5 font-bold" : ""}`}>
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.v.toFixed(1)}千人</td>
                  <td className="p-3 text-right whitespace-nowrap">{pct(x.v)}%</td>
                </tr>
              ))}
              <tr className="border-b border-gray-100 font-bold">
                <td className="p-3">合計</td>
                <td className="p-3 text-right whitespace-nowrap">{TOTAL}千人</td>
                <td className="p-3 text-right whitespace-nowrap">100.0%</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※厚生労働省「令和7年 雇用動向調査」第11-1表（年計・前職が雇用者・就業経験1年未満＝転職入職者）。前職産業が「金融業，保険業」の列を、現職産業別に並べたものです。構成比は当サイト計算です。調査は標本調査の推計値のため、数千人規模の産業は誤差が大きい点に注意してください。
        </p>
        <p className="mb-4">
          最も多いのはサービス業（他に分類されないもの）の{pct(62.6)}%です。総務省の日本標準産業分類では、この大分類に職業紹介・労働者派遣業やビルメンテナンス業などが含まれます。
          派遣社員として働き始めた人もこの区分に入るため、「コンサルティング会社などのサービス業へ移った人が4割」という意味ではありません。
          同じ金融業・保険業への転職は{pct(32.2)}%で、証券・保険・クレジットカード・信用金庫など、金融の中での移動にあたります。
          逆から見ると、金融業・保険業に転職してきた{IN_TOTAL}千人のうち約{pct(32.2, IN_TOTAL)}%は前職も金融業・保険業で、金融の経験を求める採用が多いことがうかがえます。
        </p>
        <p className="mb-10">
          男女別では、男性（{MALE.total}千人）はサービス業（他に分類されないもの）が{pct(MALE.service, MALE.total)}%、金融業・保険業が{pct(MALE.same, MALE.total)}%、
          女性（{FEMALE.total}千人）はサービス業（他に分類されないもの）が{pct(FEMALE.service, FEMALE.total)}%、金融業・保険業が{pct(FEMALE.same, FEMALE.total)}%、卸売業・小売業が{pct(FEMALE.retail, FEMALE.total)}%でした（当サイト計算）。
          情報通信業（{pct(9.7)}%）や学術研究・専門・技術サービス業（{pct(4.4)}%）への転職もありますが、全体に占める割合は1割未満です。
        </p>

        <h2>銀行業の給与：転職で比べるときの基準</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">区分</th>
                <th className={th}>平均年齢</th>
                <th className={th}>勤続年数</th>
                <th className={th}>所定内給与額（月）</th>
                <th className={th}>年間賞与</th>
                <th className="p-3 text-right rounded-tr-lg">年収の目安</th>
              </tr>
            </thead>
            <tbody>
              {WAGE.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.age.toFixed(1)}歳</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.tenure}年</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.shoteinai.toFixed(1)}千円</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.bonus.toLocaleString("ja-JP", { minimumFractionDigits: 1 })}千円</td>
                  <td className="p-3 text-right whitespace-nowrap">{annual(x.kimatte, x.bonus)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※厚生労働省「令和7年 賃金構造基本統計調査」一般労働者（民営事業所・企業規模10人以上・学歴計）。年収の目安は「きまって支給する現金給与額×12＋年間賞与その他特別給与額」で当サイトが計算したもので、公表値ではありません。
        </p>
        <p className="mb-10">
          銀行業の年間賞与は1,676.9千円で、産業計（1,009.6千円）の約1.7倍です。所定内給与額は406.0千円で、産業計より約65千円高い水準です。
          転職先の提示年収が同じでも、賞与の比率が高い会社と月給の比率が高い会社では、業績による変動の大きさが異なります。
          信用金庫・信用組合などの協同組織金融業は、銀行業より所定内給与額が約49千円、年間賞与が約234千円低くなっています。
        </p>

        <h2>銀行員が転職先を考えるときに確認すること</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "金融の中で移るか、業界を変えるかを決める", d: `金融業・保険業から転職した人の約${pct(32.2)}%は同じ産業に移っています。融資・審査・資産運用などの経験をそのまま生かせるのは金融業界の中です。業界を変える場合は、法人営業や財務分析など、他の業界でも通用する経験に分けて職務経歴書に書く必要があります。` },
            { t: "資格が転職先で有効か確かめる", d: "日本証券業協会は、外務員資格は退職・転職後も有効としつつ、特別会員一種・二種・四種の資格は証券会社の外務員資格としては有効ではないとしています。証券会社へ移る場合は一種または二種が必要になるため、自分の資格の種類を確認しておきます。FP技能検定は職業能力開発促進法に基づく国家検定で、勤務先にかかわらず使えます。" },
            { t: "賞与を含めた年収で比べる", d: "銀行業は賞与の割合が大きいため、月給だけで比べると転職後の年収を高く見積もりがちです。転職先の賞与の支給実績（何か月分か、業績連動か）を面接や内定時に確認することをおすすめします。" },
            { t: "地方銀行の兼業・副業制度も選択肢に入れる", d: "金融庁「地域金融力強化プラン」（2025年12月）は、地域銀行での兼業・副業の取組が「足元3年間で着実に進展している」とし、就業規則の見直しを後押しする方針を示しています。転職の前に、勤務先の副業制度で他業界の仕事を経験する方法もあります。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

        <p className="mb-10">
          メガバンク各行の平均年収は<Link href="/company/mufg-bank/" className="text-teal font-bold hover:underline">三菱UFJ銀行</Link>・<Link href="/company/smbc/" className="text-teal font-bold hover:underline">三井住友銀行</Link>・<Link href="/company/mizuho-bank/" className="text-teal font-bold hover:underline">みずほ銀行</Link>のページで有価証券報告書をもとにまとめています。
          転職エージェントの選び方は<Link href="/knowledge/how-to-choose/" className="text-teal font-bold hover:underline">転職エージェントの選び方</Link>をご覧ください。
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
          <li><Link href="/company/mufg-bank/" className="text-teal font-bold hover:underline">三菱UFJ銀行の平均年収</Link></li>
          <li><Link href="/company/smbc/" className="text-teal font-bold hover:underline">三井住友銀行の平均年収</Link></li>
          <li><Link href="/company/mizuho-bank/" className="text-teal font-bold hover:underline">みずほ銀行の平均年収</Link></li>
          <li><Link href="/knowledge/dougyo-tasha-tenshoku/" className="text-teal font-bold hover:underline">同業他社への転職</Link></li>
          <li><Link href="/knowledge/shigoto-hosareru/" className="text-teal font-bold hover:underline">仕事を干されたときに確認すること</Link></li>
          <li><Link href="/knowledge/houmon-eigyo-kotsu/" className="text-teal font-bold hover:underline">訪問営業のコツ</Link></li>
          <li><Link href="/knowledge/it-kigyo-miwakekata/" className="text-teal font-bold hover:underline">入ってはいけないIT企業の見分け方</Link></li>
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
