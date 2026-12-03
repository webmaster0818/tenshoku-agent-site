import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { SHOKUSHU, SHOKUSHU_SOURCES, shokushuAnnual } from "@/data/shokushu-r7";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/hoikushi-igyoshu-tenshoku/" },
  title: "保育士から異業種への転職｜医療・福祉から他の産業へ移った人は約3割・転職先の内訳と職種別の年収比較【令和7年 雇用動向調査】",
  description:
    "保育士から異業種へ転職するときの行き先と年収の変化を、厚生労働省の統計で確認しました。前職が医療・福祉の転職入職者75.5万人の転職先の内訳、保育士と事務職・営業職などの年収比較、転職後の保育士登録の扱いを掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "保育士から異業種への転職｜転職先の内訳と年収比較【雇用動向調査】",
    description: "医療・福祉から転職した人がどの産業に移ったか、保育士と他職種の年収の違いを厚生労働省の統計で確認しています。",
  },
};

const CHECKED = "2026年12月4日";

// 厚生労働省「令和7年 雇用動向調査」第11-1表（年計）前職産業＝医療，福祉・転職入職者（入職前1年間に就業経験あり・前職雇用者）の現職産業別 入職者数（千人）
// 保育士だけの値は公表されていないため、保育所を含む「医療，福祉」全体の値
const TOTAL = 755.2;
const SAME = 532.2;
const FLOW = [
  { k: "医療，福祉（同じ産業の中での転職）", v: SAME, hl: true },
  { k: "卸売業，小売業", v: 48.0 },
  { k: "サービス業（他に分類されないもの）", v: 37.5 },
  { k: "教育，学習支援業", v: 31.4 },
  { k: "宿泊業，飲食サービス業", v: 29.6 },
  { k: "不動産業，物品賃貸業", v: 21.2 },
  { k: "製造業", v: 19.7 },
  { k: "生活関連サービス業，娯楽業", v: 11.3 },
  { k: "運輸業，郵便業", v: 9.1 },
  { k: "建設業", v: 6.5 },
  { k: "その他（情報通信・学術研究・金融など6産業）", v: 8.8 },
];
const OTHER = Math.round((TOTAL - SAME) * 10) / 10; // 223.0
const pct = (v: number, t = TOTAL) => ((v / t) * 100).toFixed(1);
// 同 男女別
const FEMALE = { total: 551.6, same: 390.8, retail: 37.2, service: 28.3, food: 22.8, edu: 22.0 };
const MALE = { total: 203.6, same: 141.4, retail: 10.8, edu: 9.3, service: 9.2, transport: 7.9 };
// 同 医療，福祉に入職した転職入職者 771.5千人のうち、前職も医療，福祉 532.2千人
const IN_TOTAL = 771.5;

// 厚生労働省「令和7年 雇用動向調査結果の概要」表4-2 入職率・離職率（％）
const RATES = [
  { k: "医療，福祉", in: 14.5, out: 14.3 },
  { k: "産業計", in: 14.7, out: 13.7 },
];

// こども家庭庁「省力化投資促進プラン―保育―」（令和7年6月13日）p.5「保育士の登録者数と従事者数の推移」令和4年（10月1日）千人
const REG = { total: 1787, working: 681, notWorking: 1106 };
// 同 p.5 令和7年1月の有効求人倍率
const JOBS = { hoiku: 3.78, all: 1.34 };

// 令和7年 賃金構造基本統計調査（職種）第1表・第5表から比較する職種（男女計は src/data/shokushu-r7 を使用）
// 女性の値は（職種）第1表 女の [所定内給与額, 年間賞与その他特別給与額]（千円）を2026年12月4日にe-Statで取得
const COMPARE = [
  { k: "保育士", note: "比較の基準", f: [278.6, 845.5] as [number, number] },
  { k: "総合事務員", note: "事務職", f: [284.5, 842.1] as [number, number] },
  { k: "その他の一般事務従事者", note: "事務職", f: [280.9, 768.8] as [number, number] },
  { k: "受付・案内事務員", note: "事務職", f: [232.8, 448.6] as [number, number] },
  { k: "その他の営業職業従事者", note: "営業職", f: [339.1, 1156.9] as [number, number] },
  { k: "販売店員", note: "販売職", f: [231.8, 273.1] as [number, number] },
  { k: "介護職員（医療・福祉施設等）", note: "介護職（同じ医療，福祉の中での転職）", f: [253.5, 512.4] as [number, number] },
];
const ROWS = COMPARE.map((c) => {
  const s = SHOKUSHU.find((x) => x.k === c.k);
  if (!s) throw new Error(`shokushu not found: ${c.k}`);
  return {
    ...c,
    age: s.age,
    y: shokushuAnnual(s.t[0], s.t[1]),
    y2529: s.a2529 ? shokushuAnnual(s.a2529[0], s.a2529[1]) : null,
    yf: shokushuAnnual(c.f[0], c.f[1]),
  };
});
const HOIKU = ROWS[0];
const row = (k: string) => ROWS.find((x) => x.k === k)!;
const JIMU = row("総合事務員");
const EIGYO = row("その他の営業職業従事者");
const HANBAI = row("販売店員");
const UKETSUKE = row("受付・案内事務員");
const f1 = (v: number) => `約${v.toLocaleString("ja-JP", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}万円`;
const diff = (v: number, base: number) => `${v - base >= 0 ? "+" : "−"}${Math.abs(v - base).toFixed(1)}万円`;
// 同 第1表 保育士の労働者数（十人）男女計29,151・女27,870
const HOIKU_FEMALE_SHARE = ((27870 / 29151) * 100).toFixed(1);

const faq = [
  {
    q: "保育士から異業種へ転職する人はどのくらいいますか？",
    a: `保育士だけの転職先を示す公的統計はありません。厚生労働省「令和7年 雇用動向調査」で、保育所を含む医療・福祉から転職した人${TOTAL}千人の行き先を見ると、同じ医療・福祉への転職が${pct(SAME)}%、他の産業への転職が${pct(OTHER)}%（${OTHER}千人）です（当サイト計算）。他の産業では卸売業・小売業（${pct(48.0)}%）、サービス業（他に分類されないもの）（${pct(37.5)}%）、教育・学習支援業（${pct(31.4)}%）の順に多くなっています。`,
  },
  {
    q: "保育士から異業種に転職すると年収は下がりますか？",
    a: `転職先の職種によって異なります。令和7年 賃金構造基本統計調査の女性の値で比べると（所定内給与額×12か月＋年間賞与・当サイト計算）、保育士の${f1(HOIKU.yf)}に対し、総合事務員は${f1(JIMU.yf)}でほぼ同じ水準、営業職（その他の営業職業従事者）は${f1(EIGYO.yf)}で高く、販売店員は${f1(HANBAI.yf)}、受付・案内事務員は${f1(UKETSUKE.yf)}で低くなっています。いずれも全国平均のため、個々の求人の条件とは異なります。`,
  },
  {
    q: "保育士を辞めて異業種に転職すると、保育士資格はなくなりますか？",
    a: "児童福祉法では、保育士は都道府県の保育士登録簿に登録を受けた者とされています（18条の4・18条の18）。当サイトで条文を確認した範囲では、保育士登録に有効期間や更新の定めはなく、登録が取り消されるのは18条の19に定める場合（欠格事由に該当したとき、虚偽・不正による登録、信用失墜行為や秘密保持義務の違反など）です。退職や異業種への転職だけを理由に登録が失われる規定はありません。",
  },
  {
    q: "異業種に転職した後、保育士に戻ることはできますか？",
    a: `保育士登録が取り消されていなければ、保育士として働くことができます。こども家庭庁の資料では、令和7年1月の保育士の有効求人倍率は${JOBS.hoiku}倍で、全職種平均の${JOBS.all}倍を大きく上回っています。同資料は保育士の登録者数と就労者数に差があるとして、潜在保育士の再就職支援を進める方針を示しています。`,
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
  ...SHOKUSHU_SOURCES,
  { label: "こども家庭庁「省力化投資促進プラン―保育―」（令和7年6月13日・内閣官房 新しい資本主義実現本部事務局掲載）", url: "https://www.cas.go.jp/jp/seisaku/atarashii_sihonsyugi/shouryokukatousi/11.pdf" },
  { label: "e-Gov法令検索 児童福祉法（18条の4・18条の18〜18条の23）", url: "https://laws.e-gov.go.jp/law/322AC0000000164" },
  { label: "e-Stat 日本標準産業分類（令和5年7月改定）保育所（医療，福祉＞児童福祉事業）", url: "https://www.e-stat.go.jp/classifications/terms/10/04/8531" },
  { label: "e-Stat 日本標準産業分類（令和5年7月改定）幼稚園（教育，学習支援業＞学校教育）", url: "https://www.e-stat.go.jp/classifications/terms/10/04/811" },
  { label: "e-Stat 日本標準産業分類（令和5年7月改定）幼保連携型認定こども園（教育，学習支援業＞学校教育）", url: "https://www.e-stat.go.jp/classifications/terms/10/04/819" },
];

const th = "p-3 text-right";
const link = "text-teal font-bold hover:underline";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "保育士から異業種への転職" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            保育士から異業種への転職｜医療・福祉から他の産業へ移った人は約3割・転職先の内訳と職種別の年収比較【令和7年 雇用動向調査】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: `${TOTAL}千人`, l: "前職が医療・福祉の転職入職者（令和7年）" },
              { v: `${pct(OTHER)}%`, l: "そのうち他の産業へ転職した割合（当サイト計算）" },
              { v: f1(HOIKU.yf), l: "保育士（女性）の年収の目安（当サイト計算）" },
              { v: `${REG.working.toLocaleString("ja-JP")}千人`, l: `保育士登録者${REG.total.toLocaleString("ja-JP")}千人のうち社会福祉施設等の従事者（令和4年）` },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            厚生労働省「令和7年 雇用動向調査」によると、保育所を含む医療・福祉から転職した人は{TOTAL}千人で、<strong>そのうち{pct(OTHER)}%が他の産業へ移り、行き先は卸売業・小売業、サービス業（他に分類されないもの）、教育・学習支援業の順に多くなっています</strong>（当サイト計算）。
            保育士だけの値は公表されていないため、看護・介護などを含む医療・福祉全体の数値です。
            年収は転職先の職種によって上下し、女性の平均で比べると、総合事務員は保育士とほぼ同じ水準、営業職は高く、販売店員や受付・案内事務員は低くなっています。
          </p>
          <p className="text-xs text-text-muted mt-3">
            雇用動向調査・賃金構造基本統計調査・こども家庭庁の資料・児童福祉法の条文は、いずれも{CHECKED}に公表元で確認しました。構成比と年収の目安は当サイトで計算しています。
          </p>
        </div>

        <h2>医療・福祉から転職した人はどの産業に移ったか</h2>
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
          ※厚生労働省「令和7年 雇用動向調査」第11-1表（年計・前職が雇用者の転職入職者）。前職産業が「医療，福祉」の列を、現職産業別に並べたものです。転職入職者は、入職前1年間に就業経験のある入職者です。構成比は当サイト計算で、表の値は千人単位で四捨五入されているため、内訳の合計は計と一致しない場合があります。標本調査の推計値のため、数千人規模の産業は誤差が大きい点に注意してください。
        </p>
        <p className="mb-4">
          前職が医療・福祉だった人の{pct(SAME)}%は、同じ医療・福祉の中で転職しています。他の産業への転職は{OTHER}千人（{pct(OTHER)}%）で、最も多いのは卸売業・小売業の{pct(48.0)}%です。
          逆から見ると、医療・福祉に転職してきた{IN_TOTAL}千人のうち約{pct(SAME, IN_TOTAL)}%は前職も医療・福祉で、同じ産業の中での移動が中心の産業といえます。
          なお、令和7年の医療・福祉の離職率は{RATES[0].out}%で、産業計（{RATES[1].out}%）をやや上回ります。
        </p>
        <p className="mb-4">
          表を見るときは、産業の区分に注意が必要です。総務省の日本標準産業分類（令和5年7月改定）では、<strong>保育所は「医療，福祉」の児童福祉事業ですが、幼稚園と幼保連携型認定こども園は「教育，学習支援業」の学校教育</strong>に分類されています。
          このため、教育・学習支援業への転職（{pct(31.4)}%）には、保育所から幼稚園やこども園へ移った人も含まれている可能性があります。統計上は産業が変わっていても、仕事の内容は保育に近い場合があります。
          また、サービス業（他に分類されないもの）には労働者派遣業などが含まれるため、派遣社員として働き始めた人もこの区分に入ります。
        </p>
        <p className="mb-10">
          男女別では、女性（{FEMALE.total}千人）は同じ医療・福祉が{pct(FEMALE.same, FEMALE.total)}%、卸売業・小売業が{pct(FEMALE.retail, FEMALE.total)}%、サービス業（他に分類されないもの）が{pct(FEMALE.service, FEMALE.total)}%、宿泊業・飲食サービス業が{pct(FEMALE.food, FEMALE.total)}%、教育・学習支援業が{pct(FEMALE.edu, FEMALE.total)}%でした。
          男性（{MALE.total}千人）は同じ医療・福祉が{pct(MALE.same, MALE.total)}%、卸売業・小売業が{pct(MALE.retail, MALE.total)}%、教育・学習支援業が{pct(MALE.edu, MALE.total)}%、サービス業（他に分類されないもの）が{pct(MALE.service, MALE.total)}%、運輸業・郵便業が{pct(MALE.transport, MALE.total)}%です（いずれも当サイト計算）。
          賃金構造基本統計調査では保育士の約{HOIKU_FEMALE_SHARE}%が女性のため（労働者数から当サイト計算）、保育士の転職を考える際は女性の内訳がより参考になります。
        </p>

        <h2>保育士と異業種の職種の年収比較</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職種</th>
                <th className={th}>平均年齢</th>
                <th className={th}>年収の目安（男女計）</th>
                <th className={th}>25〜29歳</th>
                <th className={th}>女性</th>
                <th className="p-3 text-right rounded-tr-lg">保育士（女性）との差</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((x, i) => (
                <tr key={x.k} className={`border-b border-gray-100 ${i === 0 ? "bg-teal/5 font-bold" : ""}`}>
                  <td className="p-3">
                    {x.k}
                    <span className="block text-[11px] text-text-muted font-normal">{x.note}</span>
                  </td>
                  <td className="p-3 text-right whitespace-nowrap">{x.age.toFixed(1)}歳</td>
                  <td className="p-3 text-right whitespace-nowrap">{f1(x.y)}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.y2529 !== null ? f1(x.y2529) : "－"}</td>
                  <td className="p-3 text-right whitespace-nowrap">{f1(x.yf)}</td>
                  <td className="p-3 text-right whitespace-nowrap">{i === 0 ? "－" : diff(x.yf, HOIKU.yf)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※厚生労働省「令和7年 賃金構造基本統計調査」（職種）第1表・第5表（一般労働者・産業計・企業規模10人以上）。年収の目安は「所定内給与額×12＋年間賞与その他特別給与額」で当サイトが計算したもので、公表値ではありません。残業代などの超過労働給与額は含みません。平均年齢は男女計の値です。
        </p>
        <p className="mb-4">
          女性の値で比べると、総合事務員は{f1(JIMU.yf)}で保育士（{f1(HOIKU.yf)}）との差は{diff(JIMU.yf, HOIKU.yf)}にとどまり、事務職へ移っても平均ではほぼ同じ水準です。
          営業職（その他の営業職業従事者）は{f1(EIGYO.yf)}で保育士より{diff(EIGYO.yf, HOIKU.yf)}高い一方、販売店員は{diff(HANBAI.yf, HOIKU.yf)}、受付・案内事務員は{diff(UKETSUKE.yf, HOIKU.yf)}と低くなっています。
          前の章で転職先として最も多かった卸売業・小売業には販売の仕事が多く含まれるため、行き先によっては年収が下がる可能性がある点に注意が必要です。
        </p>
        <p className="mb-10">
          25〜29歳では、保育士の{f1(HOIKU.y2529 ?? 0)}に対し、総合事務員は{f1(JIMU.y2529 ?? 0)}、販売店員は{f1(HANBAI.y2529 ?? 0)}です。
          男女計の全年齢平均は年齢構成や男性の割合の違いの影響を受けるため、保育士の年収と比べるときは、女性の値や自分に近い年齢の値を見ることをおすすめします。
          ほかの職種の年収は<Link href="/knowledge/shokugyo-nenshu-ranking/" className={link}>職業別の年収ランキング</Link>に144職種を掲載しています。
        </p>

        <h2>異業種に転職しても保育士登録は残るか</h2>
        <p className="mb-4">
          児童福祉法18条の4は、保育士を「保育士登録」を受け、保育士の名称を用いて児童の保育と保護者に対する保育に関する指導を行うことを業とする者と定めています。
          登録は都道府県の保育士登録簿に行い（18条の18）、当サイトで条文を確認した範囲では、登録に有効期間や更新の定めはありません。
          登録の取消しは、欠格事由に該当した場合、虚偽・不正による登録、児童生徒性暴力等を行ったと認められる場合などに限られ（18条の19）、退職や異業種への転職を理由とする規定はありません。
        </p>
        <p className="mb-4">
          一方で、18条の22は、保育士は業務に関して知り得た人の秘密を漏らしてはならず、<strong>保育士でなくなった後も同様</strong>と定めています。
          転職先の面接や職務経歴書で前職の経験を説明するときは、園児や保護者を特定できる情報を書かないように注意が必要です。
        </p>
        <p className="mb-10">
          こども家庭庁の資料によると、令和4年10月1日時点の保育士の登録者数は{REG.total.toLocaleString("ja-JP")}千人で、社会福祉施設等の従事者数は{REG.working}千人（登録者の約{pct(REG.working, REG.total)}%）、社会福祉施設等で従事していない保育士数は{REG.notWorking.toLocaleString("ja-JP")}千人でした（割合は当サイト計算）。
          従事者数は厚生労働省「社会福祉施設等調査」によるもので、幼稚園や企業などで働く人は従事者数に含まれないため、{REG.notWorking.toLocaleString("ja-JP")}千人の全員が仕事をしていないわけではありません。
          資格を持ったまま保育所以外で働いている人が多いことがうかがえます。
        </p>

        <h2>保育士から異業種へ転職するときに確認すること</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "業界を変えるのか、保育所以外の保育の仕事に移るのかを分けて考える", d: `統計上は幼稚園や幼保連携型認定こども園も「教育，学習支援業」に分類されます。保育の仕事を続けながら職場を変えたいのか、保育から離れた仕事に移りたいのかによって、探す求人も年収の比較相手も変わります。医療・福祉から転職した人の${pct(SAME)}%は同じ産業の中で移っています。` },
            { t: "年収は女性の値・近い年齢の値で比べる", d: `保育士（女性）の年収の目安${f1(HOIKU.yf)}に対し、総合事務員は${f1(JIMU.yf)}、販売店員は${f1(HANBAI.yf)}です。転職先の業界の平均ではなく職種の平均で比べ、提示された求人の月給と賞与（何か月分か）を分けて確認することをおすすめします。` },
            { t: "職務経歴書では保育以外の職場でも通じる業務に分けて書く", d: "こども家庭庁の資料は、保育の周辺業務として、保育に関する計画・記録、保護者との連絡、こどもの登降園管理などを挙げています。異業種の採用担当者には保育の専門用語が伝わりにくいため、記録・書類作成、保護者対応、行事の準備・運営など、業務の内容と規模（担当人数・頻度）が分かる形で書くと伝わりやすくなります（当サイトの整理です）。" },
            { t: "秘密保持義務は退職後も続く", d: "児童福祉法18条の22により、業務で知り得た秘密を漏らしてはならない義務は保育士でなくなった後も続きます。面接で前職のエピソードを話すときは、園名や個人が特定できる情報を伏せて説明します。" },
            { t: "保育士に戻る選択肢も残しておく", d: `保育士登録は退職しても残るため、異業種で働いた後に保育の仕事へ戻ることもできます。令和7年1月の保育士の有効求人倍率は${JOBS.hoiku}倍（全職種平均${JOBS.all}倍）で、こども家庭庁は潜在保育士の再就職支援を進めるとしています。登録証は保管しておくことをおすすめします。` },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

        <p className="mb-10">
          保育業界の中で職場を変える場合の転職支援サービスは<Link href="/review/hoiku-musubi/" className={link}>ほいくのむすび</Link>のページで公式情報をまとめています。
          異業種への転職で事務職を考える場合は<Link href="/knowledge/iryojimu-tenshoku/" className={link}>医療事務の転職</Link>や<Link href="/knowledge/teiji-kaereru-shigoto/" className={link}>定時で帰れる仕事</Link>、転職エージェントの選び方は<Link href="/knowledge/how-to-choose/" className={link}>転職エージェントの選び方</Link>をご覧ください。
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
          <li><Link href="/review/techcamp/" className="text-teal font-bold hover:underline">テックキャンプの評判</Link></li>
          <li><Link href="/knowledge/mensetsu-tsuyomi-yowami/" className="text-teal font-bold hover:underline">面接の強み・弱みの答え方</Link></li>
          <li><Link href="/knowledge/kangoshi-igai-tenshoku/" className={link}>看護師から看護師以外への転職</Link></li>
          <li><Link href="/knowledge/iryojimu-tenshoku/" className={link}>医療事務の転職</Link></li>
          <li><Link href="/knowledge/teiji-kaereru-shigoto/" className={link}>定時で帰れる仕事</Link></li>
          <li><Link href="/knowledge/shigoto-muitenai/" className={link}>仕事が向いてないと感じて辞めたいとき</Link></li>
          <li><Link href="/knowledge/shokugyo-nenshu-ranking/" className={link}>職業別の年収ランキング</Link></li>
          <li><Link href="/review/hoiku-musubi/" className={link}>ほいくのむすびの特徴と公式データ</Link></li>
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
