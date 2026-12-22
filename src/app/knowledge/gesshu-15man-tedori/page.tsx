import type { Metadata } from "next";
import Link from "next/link";
import TakeHomePage from "@/components/TakeHomePage";
import { calcTakeHome, pct, yen } from "@/data/take-home";

const MONTHLY = 150000;
const r = calcTakeHome(MONTHLY * 12);
const o = calcTakeHome(MONTHLY * 12, true);
const edge = calcTakeHome(154000 * 12);
const up = calcTakeHome(155000 * 12);
const table = [140000, 145000, 150000, 154000, 155000, 160000].map((m) => ({ m, r: calcTakeHome(m * 12) }));
const man1 = (v: number) => `約${(Math.round(v / 1000) / 10).toFixed(1)}万円`;
const NET = man1(r.netMonthly);

// 所得税がかかり始める月収（1,000円刻みで試算・当サイト計算）
let TAX_START = 0;
for (let m = 150000; m < 300000; m += 1000) {
  if (calcTakeHome(m * 12).incomeTax > 0) {
    TAX_START = m;
    break;
  }
}

// 厚生労働省「令和8年度 地域別最低賃金 全国一覧」（答申された改定額・発効日）
const MW_URL = "https://www.mhlw.go.jp/content/11200000/001753404.pdf";
const MW_CHECKED = "2026年12月11日";
const MW: { p: string; v: number; d: string }[] = [
  { p: "北海道", v: 1131, d: "令和8年10月1日" }, { p: "青森", v: 1090, d: "令和8年10月29日" }, { p: "岩手", v: 1090, d: "令和8年12月1日" },
  { p: "宮城", v: 1098, d: "令和8年10月1日" }, { p: "秋田", v: 1090, d: "令和8年10月14日" }, { p: "山形", v: 1092, d: "令和8年10月30日" },
  { p: "福島", v: 1094, d: "令和8年10月16日" }, { p: "茨城", v: 1136, d: "令和8年10月18日" }, { p: "栃木", v: 1125, d: "令和8年10月1日" },
  { p: "群馬", v: 1120, d: "令和8年10月3日" }, { p: "埼玉", v: 1196, d: "令和8年10月1日" }, { p: "千葉", v: 1195, d: "令和8年10月1日" },
  { p: "東京", v: 1280, d: "令和8年10月1日" }, { p: "神奈川", v: 1279, d: "令和8年10月1日" }, { p: "新潟", v: 1108, d: "令和8年10月1日" },
  { p: "富山", v: 1119, d: "令和8年10月1日" }, { p: "石川", v: 1113, d: "令和8年10月3日" }, { p: "福井", v: 1112, d: "令和8年10月4日" },
  { p: "山梨", v: 1113, d: "令和8年11月1日" }, { p: "長野", v: 1117, d: "令和8年10月2日" }, { p: "岐阜", v: 1121, d: "令和8年10月1日" },
  { p: "静岡", v: 1154, d: "令和8年10月15日" }, { p: "愛知", v: 1195, d: "令和8年10月1日" }, { p: "三重", v: 1143, d: "令和8年10月1日" },
  { p: "滋賀", v: 1136, d: "令和8年10月3日" }, { p: "京都", v: 1180, d: "令和8年11月16日" }, { p: "大阪", v: 1231, d: "令和8年10月1日" },
  { p: "兵庫", v: 1172, d: "令和8年10月1日" }, { p: "奈良", v: 1107, d: "令和8年10月4日" }, { p: "和歌山", v: 1101, d: "令和8年10月3日" },
  { p: "鳥取", v: 1090, d: "令和8年10月3日" }, { p: "島根", v: 1092, d: "令和8年10月10日" }, { p: "岡山", v: 1104, d: "令和8年10月2日" },
  { p: "広島", v: 1141, d: "令和8年10月11日" }, { p: "山口", v: 1101, d: "令和8年10月8日" }, { p: "徳島", v: 1103, d: "令和8年11月1日" },
  { p: "香川", v: 1092, d: "令和8年10月1日" }, { p: "愛媛", v: 1093, d: "令和8年11月1日" }, { p: "高知", v: 1086, d: "令和8年10月29日" },
  { p: "福岡", v: 1114, d: "令和8年10月4日" }, { p: "佐賀", v: 1095, d: "令和8年11月15日" }, { p: "長崎", v: 1087, d: "令和8年11月2日" },
  { p: "熊本", v: 1092, d: "令和8年12月1日" }, { p: "大分", v: 1096, d: "令和8年11月1日" }, { p: "宮崎", v: 1085, d: "令和8年10月24日" },
  { p: "鹿児島", v: 1090, d: "令和8年10月25日" }, { p: "沖縄", v: 1086, d: "令和8年12月2日" },
];
const WEIGHTED = 1177; // 全国加重平均
// 最低賃金ちょうどの時給で月15万円になる1か月の労働時間（小数第1位で切り上げ）と、週あたり（×12÷52）
const hoursFor = (mw: number) => Math.ceil((MONTHLY / mw) * 10) / 10;
const weekly = (mw: number) => Math.ceil(((MONTHLY / mw) * 12 / 52) * 10) / 10;
const sorted = [...MW].sort((a, b) => b.v - a.v);
const TOP = sorted[0];
const BOTTOM = sorted[sorted.length - 1];
// フルタイム（1日8時間・年間休日120日）の1か月の所定労働時間：8×245÷12（最低賃金に関するセルフチェックシートの式）
const FULL_HOURS = (8 * (365 - 120)) / 12;
const fmt1 = (v: number) => v.toLocaleString("ja-JP", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/gesshu-15man-tedori/" },
  title: `月収15万円の手取りは${NET}【2026年・令和8年の税制で試算】所得税は0円・最低賃金で月15万円になる労働時間（47都道府県）`,
  description: `額面の月収15万円の手取りを令和8年分の税制と協会けんぽ東京支部の料率で試算しました。独身・40歳未満・賞与なしで月${NET}です。令和8年分は所得税が0円になる理由と、最低賃金で月15万円を得るのに必要な労働時間を47都道府県で掲載しています。`,
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: `月収15万円の手取りは${NET}【2026年】`,
    description: "令和8年の税制・保険料率で、額面の月収15万円の手取りと内訳、所得税が0円になる理由、最低賃金で月15万円になる労働時間を試算しています。",
  },
};

const faq = [
  {
    q: "月収15万円の手取りはいくらですか？",
    a: `東京都・協会けんぽ・独身・40歳未満・賞与なし・社会保険に加入している前提で、額面の月収${yen(MONTHLY)}の手取りは月${yen(r.netMonthly)}です（当サイト試算）。額面に対する手取りの割合は${pct(r.rate)}です。40〜64歳は介護保険料が加わり、月${yen(o.netMonthly)}になります。`,
  },
  {
    q: "月収15万円で所得税はかかりますか？",
    a: `令和8年分の制度では、年収180万円（月収15万円×12か月）から給与所得控除74万円・基礎控除104万円・社会保険料控除${yen(r.social)}を差し引くと課税所得が0円になるため、所得税はかかりません（当サイト試算）。当サイトの試算では、賞与なし・独身の場合に所得税がかかり始めるのは月収${(TAX_START / 10000).toFixed(1)}万円前後からです。住民税は基礎控除が43万円のため、年${yen(r.residentTax)}がかかります。`,
  },
  {
    q: "最低賃金で月15万円を得るには何時間働く必要がありますか？",
    a: `令和8年度の最低賃金で計算すると、最も高い${TOP.p}（${TOP.v.toLocaleString("ja-JP")}円）で月${fmt1(hoursFor(TOP.v))}時間（週${fmt1(weekly(TOP.v))}時間）、最も低い${BOTTOM.p}（${BOTTOM.v.toLocaleString("ja-JP")}円）で月${fmt1(hoursFor(BOTTOM.v))}時間（週${fmt1(weekly(BOTTOM.v))}時間）です（当サイト計算）。`,
  },
  {
    q: "フルタイムで月給15万円は最低賃金を下回りますか？",
    a: `1日8時間・年間休日120日の1か月の所定労働時間は約${fmt1(FULL_HOURS)}時間で、月給15万円を時給に換算すると約${Math.floor(MONTHLY / FULL_HOURS).toLocaleString("ja-JP")}円です（当サイト計算）。令和8年度の最低賃金は全都道府県で${BOTTOM.v.toLocaleString("ja-JP")}円以上のため、この条件で手当を除いた月給が15万円の場合は、どの都道府県でも最低賃金を下回る計算になります。`,
  },
];

export default function Page() {
  return (
    <TakeHomePage
      path="/knowledge/gesshu-15man-tedori/"
      annual={MONTHLY * 12}
      crumb="月収15万円の手取り"
      h1={`月収15万円の手取りは${NET}【2026年・令和8年の税制で試算】`}
      lead={
        <>
          <p>
            額面の月収15万円の手取りは、<strong>40歳未満で月{yen(r.netMonthly)}（{NET}）</strong>が目安です（賞与なし・独身・東京都・協会けんぽ・社会保険に加入）。
            社会保険料が月{yen(r.social / 12)}、住民税が月{yen(r.residentTax / 12)}差し引かれ、額面の{pct(r.rate)}が手元に残ります。<strong>令和8年分の制度では所得税は0円</strong>です。
          </p>
          <p className="mt-2">
            令和8年度の最低賃金で月15万円を得るには、{TOP.p}で月{fmt1(hoursFor(TOP.v))}時間、{BOTTOM.p}で月{fmt1(hoursFor(BOTTOM.v))}時間の労働が必要です（当サイト計算）。
            賞与がない場合の年収は180万円です。以下の内訳・比較表は年収換算（180万円）で表示しています。
          </p>
        </>
      }
      compareHeading="月収14万〜16万円の手取り（早見表）"
      compare={[140000, 145000, 150000, 155000, 160000].map((m) => m * 12)}
      compareNote={
        <>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="p-3 text-left rounded-tl-lg">額面の月収</th>
                  <th className="p-3 text-right">標準報酬月額</th>
                  <th className="p-3 text-right">社会保険料（月額）</th>
                  <th className="p-3 text-right rounded-tr-lg">手取り（月額）</th>
                </tr>
              </thead>
              <tbody>
                {table.map((x) => (
                  <tr key={x.m} className={`border-b border-gray-100 ${x.m === MONTHLY ? "bg-teal/5 font-bold text-navy" : ""}`}>
                    <td className="p-3">{(x.m / 10000).toLocaleString("ja-JP")}万円</td>
                    <td className="p-3 text-right whitespace-nowrap">{(x.r.grade / 10000).toLocaleString("ja-JP")}万円</td>
                    <td className="p-3 text-right whitespace-nowrap">{yen(x.r.social / 12)}</td>
                    <td className="p-3 text-right whitespace-nowrap">{yen(x.r.netMonthly)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            1つ目の表は年収換算の比較、2つ目の表は額面の月収ごとの標準報酬月額・社会保険料・手取り月額です（当サイト試算・40歳未満・賞与なし）。
            月収15万円は標準報酬月額15万円の区分（14.6万円以上15.5万円未満）に入ります。月収15.5万円になると16万円の区分に上がり、手取りは月収15.4万円（月{yen(edge.netMonthly)}）より月{yen(edge.netMonthly - up.netMonthly)}少なくなります。
          </p>
        </>
      }
      faq={faq}
      related={[
        { href: "/knowledge/tedori-gesshu-15man/", label: "手取り15万円の額面と年収" },
        { href: "/knowledge/gesshu-16man-tedori/", label: "月給16万円の手取り" },
        { href: "/knowledge/gesshu-18man-tedori/", label: "月給18万円の手取り" },
        { href: "/knowledge/gesshu-20man-tedori/", label: "月給20万円の手取り" },
        { href: "/knowledge/tedori-200man/", label: "年収200万円の手取り" },
        { href: "/knowledge/gesshu-39man-tedori/", label: "月収39万円の手取り" },
        { href: "/type/freeter/", label: "フリーター向けの転職エージェント" },
      ]}
    >
      <h2>月収15万円で所得税が0円になる理由</h2>
      <p>
        令和8年分から所得税の基礎控除と給与所得控除が引き上げられました。年収180万円の場合、給与所得控除74万円を差し引いた給与所得は106万円です。
        ここから社会保険料控除（年{yen(r.social)}）と基礎控除104万円を差し引くと課税所得が0円になるため、所得税はかかりません（当サイト試算）。
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">項目（年額）</th>
              <th className="p-3 text-right">所得税</th>
              <th className="p-3 text-right rounded-tr-lg">住民税</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-100">
              <td className="p-3">給与所得（年収180万円−給与所得控除）</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.salaryIncome)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.salaryIncome)}</td>
            </tr>
            <tr className="border-b border-gray-100">
              <td className="p-3">社会保険料控除</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.social)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.social)}</td>
            </tr>
            <tr className="border-b border-gray-100">
              <td className="p-3">基礎控除</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.basic)}</td>
              <td className="p-3 text-right whitespace-nowrap">430,000円</td>
            </tr>
            <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy">
              <td className="p-3">税額</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.incomeTax)}</td>
              <td className="p-3 text-right whitespace-nowrap">{yen(r.residentTax)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mb-10">
        住民税の基礎控除は43万円のまま変わっていないため（総務省 説明資料〔個人住民税について〕）、所得税が0円でも住民税は年{yen(r.residentTax)}（月{yen(r.residentTax / 12)}）かかります（均等割・森林環境税を含む・東京都の場合）。
        当サイトの試算では、賞与なし・独身の場合に所得税がかかり始めるのは月収{(TAX_START / 10000).toFixed(1)}万円前後からです。年収200万円の内訳は
        <Link href="/knowledge/tedori-200man/" className="text-teal font-bold hover:underline">年収200万円の手取り</Link>で説明しています。
      </p>

      <h2>最低賃金で月15万円を得るのに必要な労働時間（47都道府県）</h2>
      <p>
        令和8年度の地域別最低賃金ちょうどの時給で働いた場合に、月15万円に届く1か月の労働時間を都道府県別に計算しました（月15万円÷最低賃金・小数第1位で切り上げ・週あたりは×12÷52・当サイト計算）。
        パート・アルバイトで月15万円を目安に働く場合や、月給15万円の求人を時給に換算する場合の目安になります。
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">都道府県</th>
              <th className="p-3 text-right">最低賃金（時給）</th>
              <th className="p-3 text-right">月15万円に必要な時間（月）</th>
              <th className="p-3 text-right">週あたり</th>
              <th className="p-3 text-right rounded-tr-lg">発効日</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((x) => (
              <tr key={x.p} className="border-b border-gray-100">
                <td className="p-3">{x.p}</td>
                <td className="p-3 text-right whitespace-nowrap">{x.v.toLocaleString("ja-JP")}円</td>
                <td className="p-3 text-right whitespace-nowrap">{fmt1(hoursFor(x.v))}時間</td>
                <td className="p-3 text-right whitespace-nowrap">{fmt1(weekly(x.v))}時間</td>
                <td className="p-3 text-right whitespace-nowrap">{x.d}</td>
              </tr>
            ))}
            <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy">
              <td className="p-3">全国加重平均</td>
              <td className="p-3 text-right whitespace-nowrap">{WEIGHTED.toLocaleString("ja-JP")}円</td>
              <td className="p-3 text-right whitespace-nowrap">{fmt1(hoursFor(WEIGHTED))}時間</td>
              <td className="p-3 text-right whitespace-nowrap">{fmt1(weekly(WEIGHTED))}時間</td>
              <td className="p-3 text-right whitespace-nowrap">—</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-xs text-text-muted mb-4">
        ※最低賃金：<a href={MW_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">厚生労働省「令和8年度 地域別最低賃金 全国一覧」</a>（{MW_CHECKED}確認）。都道府県ごとに発効日が異なり、発効日より前は前年度の最低賃金が適用されます。
      </p>
      <p className="mb-10">
        {TOP.p}と{BOTTOM.p}では、月15万円に必要な労働時間に月{fmt1(hoursFor(BOTTOM.v) - hoursFor(TOP.v))}時間の差があります。
        一方、1日8時間・年間休日120日のフルタイムの1か月の所定労働時間は約{fmt1(FULL_HOURS)}時間です（1日の所定労働時間×年間総労働日数÷12：
        <a href="https://www.mhlw.go.jp/content/11200000/001753408.xlsx" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">厚生労働省「最低賃金に関するセルフチェックシート」</a>の式）。
        この条件で手当を除いた月給が15万円の場合、時給換算は約{Math.floor(MONTHLY / FULL_HOURS).toLocaleString("ja-JP")}円となり、どの都道府県でも最低賃金を下回ります。
        フルタイムの求人で月給15万円と書かれている場合は、所定労働時間と、固定残業代などが含まれていないかを確認することをおすすめします。
        正社員への転職を考えている方は<Link href="/type/freeter/" className="text-teal font-bold hover:underline">フリーター向けの転職エージェント</Link>、
        未経験から応募できる求人を扱う転職エージェントは<Link href="/type/inexperienced/" className="text-teal font-bold hover:underline">未経験向けの転職エージェント</Link>にまとめています。
      </p>
      <p className="mb-10 text-sm text-text-muted">
        ※この試算は社会保険（健康保険・厚生年金・雇用保険）に加入している前提です。勤務時間や勤め先の規模によって社会保険に加入しない場合は、社会保険料が差し引かれない代わりに、国民健康保険料・国民年金保険料を自分で納めることになり、手取りの計算が変わります。
      </p>
    </TakeHomePage>
  );
}
