import type { Metadata } from "next";
import Link from "next/link";
import TakeHomePage from "@/components/TakeHomePage";
import { calcTakeHome, pct, yen } from "@/data/take-home";

const MONTHLY = 140000;
const r = calcTakeHome(MONTHLY * 12);
const o = calcTakeHome(MONTHLY * 12, true);
const table = [130000, 135000, 137000, 138000, 140000, 145000, 146000, 150000].map((m) => ({ m, r: calcTakeHome(m * 12) }));
const t = (m: number) => table.find((x) => x.m === m)!.r;
const man1 = (v: number) => `約${(Math.round(v / 1000) / 10).toFixed(1)}万円`;
const NET = man1(r.netMonthly);

// 協会けんぽ「傷病手当金」「出産手当金」の支給額の計算方法
// ①支給開始日以前12か月の標準報酬月額の平均 ②÷30（10円未満四捨五入） ③×2/3（1円未満四捨五入）
const CHECKED = "2026年12月14日";
const SHOBYO_URL = "https://www.kyoukaikenpo.or.jp/benefit/injury_and_sickness_allowance/index.html";
const SHUSSAN_URL = "https://www.kyoukaikenpo.or.jp/benefit/childbirth/001/index.html";
const daily = (grade: number) => Math.round((Math.round(grade / 30 / 10) * 10 * 2) / 3);
const benefitRows = [130000, 140000, 150000, 160000, 180000].map((m) => {
  const c = calcTakeHome(m * 12);
  const d = daily(c.grade);
  return { m, grade: c.grade, d, d30: d * 30, net: c.netMonthly };
});
const b14 = benefitRows[1];
// 出産手当金の対象期間（出産予定日に出産した場合）：産前42日＋産後56日＝98日
const MATERNITY_DAYS = 42 + 56;

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/gesshu-14man-tedori/" },
  title: `月給14万円の手取りは${NET}【2026年・令和8年の税制で試算】病気で休んだときの傷病手当金は1日${b14.d.toLocaleString("ja-JP")}円`,
  description: `額面の月給14万円の手取りを令和8年分の税制と協会けんぽ東京支部の料率で試算しました。独身・40歳未満・賞与なしで月${NET}、所得税は0円です。手取りが逆転する境目と、傷病手当金・出産手当金の額も掲載しています。`,
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: `月給14万円の手取りは${NET}【2026年】`,
    description: "令和8年の税制・保険料率で、額面の月給14万円の手取りと内訳、休業したときの傷病手当金・出産手当金の額を試算しています。",
  },
};

const faq = [
  {
    q: "月給14万円の手取りはいくらですか？",
    a: `東京都・協会けんぽ・独身・40歳未満・賞与なし・社会保険に加入している前提で、額面の月給${yen(MONTHLY)}の手取りは月${yen(r.netMonthly)}です（当サイト試算）。額面に対する手取りの割合は${pct(r.rate)}です。40〜64歳は介護保険料が加わり、月${yen(o.netMonthly)}になります。`,
  },
  {
    q: "月給14万円から引かれるものは何ですか？",
    a: `月あたりで健康保険料（子ども・子育て支援金を含む）${yen(r.health / 12)}、厚生年金保険料${yen(r.pension / 12)}、雇用保険料${yen(r.employment / 12)}、住民税${yen(r.residentTax / 12)}です。令和8年分の所得税は、基礎控除104万円と給与所得控除74万円により課税所得が0円となるため、かかりません（当サイト試算）。`,
  },
  {
    q: "月給14万円で病気で休んだ場合、傷病手当金はいくらですか？",
    a: `協会けんぽの計算方法（標準報酬月額の平均÷30を10円未満四捨五入し、2/3を掛ける）で、標準報酬月額${yen(b14.grade)}が12か月続いた場合の傷病手当金は1日${yen(b14.d)}、30日分で${yen(b14.d30)}です（当サイト計算）。会社を連続して3日休んだ後の4日目から、通算1年6か月まで支給されます。`,
  },
  {
    q: "月給13.8万円や14.6万円で手取りが逆転するのはなぜですか？",
    a: `報酬月額13万8千円以上14万6千円未満は標準報酬月額14万2千円、14万6千円以上15万5千円未満は15万円の区分です（健康保険法 第40条）。月給13.7万円から13.8万円に上がると手取りは月${yen(t(137000).netMonthly - t(138000).netMonthly)}、14.5万円から14.6万円に上がると月${yen(t(145000).netMonthly - t(146000).netMonthly)}少なくなります（当サイト試算）。`,
  },
];

export default function Page() {
  return (
    <TakeHomePage
      path="/knowledge/gesshu-14man-tedori/"
      annual={MONTHLY * 12}
      crumb="月給14万円の手取り"
      h1={`月給14万円の手取りは${NET}【2026年・令和8年の税制で試算】`}
      lead={
        <>
          <p>
            額面の月給14万円の手取りは、<strong>40歳未満で月{yen(r.netMonthly)}（{NET}）</strong>が目安です（賞与なし・独身・東京都・協会けんぽ・社会保険に加入）。
            社会保険料が月{yen(r.social / 12)}、住民税が月{yen(r.residentTax / 12)}差し引かれ、額面の{pct(r.rate)}が手元に残ります。<strong>令和8年分の制度では所得税は0円</strong>です。
          </p>
          <p className="mt-2">
            月給14万円は、健康保険・厚生年金の標準報酬月額では14万2千円の区分に入ります。病気やけがで仕事を休んだときの傷病手当金は、この標準報酬月額をもとに<strong>1日{yen(b14.d)}</strong>と計算されます（当サイト計算）。
            賞与がない場合の年収は168万円です。以下の内訳・比較表は年収換算（168万円）で表示しています。
          </p>
        </>
      }
      compareHeading="月給13万〜15万円の手取り（早見表）"
      compare={[130000, 135000, 140000, 145000, 150000].map((m) => m * 12)}
      compareNote={
        <>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="p-3 text-left rounded-tl-lg">額面の月給</th>
                  <th className="p-3 text-right">標準報酬月額</th>
                  <th className="p-3 text-right">社会保険料（月額）</th>
                  <th className="p-3 text-right">住民税（月額）</th>
                  <th className="p-3 text-right rounded-tr-lg">手取り（月額）</th>
                </tr>
              </thead>
              <tbody>
                {table.map((x) => (
                  <tr key={x.m} className={`border-b border-gray-100 ${x.m === MONTHLY ? "bg-teal/5 font-bold text-navy" : ""}`}>
                    <td className="p-3">{(x.m / 10000).toLocaleString("ja-JP")}万円</td>
                    <td className="p-3 text-right whitespace-nowrap">{(x.r.grade / 10000).toLocaleString("ja-JP")}万円</td>
                    <td className="p-3 text-right whitespace-nowrap">{yen(x.r.social / 12)}</td>
                    <td className="p-3 text-right whitespace-nowrap">{yen(x.r.residentTax / 12)}</td>
                    <td className="p-3 text-right whitespace-nowrap">{yen(x.r.netMonthly)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            1つ目の表は年収換算の比較、2つ目の表は額面の月給ごとの標準報酬月額・社会保険料・住民税・手取り月額です（当サイト試算・40歳未満・賞与なし）。
            この範囲ではいずれも所得税は0円です。月給13.8万円と14.6万円で標準報酬月額の区分が1つずつ上がり、その直前の金額より手取りが少なくなります。
          </p>
        </>
      }
      faq={faq}
      related={[
        { href: "/knowledge/gesshu-15man-tedori/", label: "月収15万円の手取り" },
        { href: "/knowledge/gesshu-16man-tedori/", label: "月給16万円の手取り" },
        { href: "/knowledge/gesshu-17man-tedori/", label: "月給17万円の手取り" },
        { href: "/knowledge/tedori-14man-hitorigurashi/", label: "手取り14万円の一人暮らし" },
        { href: "/knowledge/tedori-24man-hitorigurashi/", label: "手取り24万円の一人暮らし" },
        { href: "/knowledge/tedori-200man/", label: "年収200万円の手取り" },
        { href: "/type/freeter/", label: "フリーター向けの転職エージェント" },
      ]}
    >
      <h2>月給13.7万円・14.5万円と、その次の金額で手取りが逆転する</h2>
      <p>
        健康保険と厚生年金の保険料は、毎月の給与そのものではなく「標準報酬月額」に料率を掛けて計算します（
        <a href="https://laws.e-gov.go.jp/law/211AC0000000070" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">健康保険法 第40条</a>）。
        報酬月額13万円以上13万8千円未満は13万4千円、13万8千円以上14万6千円未満は14万2千円、14万6千円以上15万5千円未満は15万円の区分です。
      </p>
      <p className="mt-2 mb-10">
        月給13.7万円から13.8万円に上がると社会保険料が月{yen((t(138000).social - t(137000).social) / 12)}増え、手取りは月{yen(t(137000).netMonthly - t(138000).netMonthly)}減ります。
        月給14.5万円から14.6万円に上がる場合も、手取りは月{yen(t(145000).netMonthly - t(146000).netMonthly)}減ります（当サイト試算）。
        標準報酬月額は原則として4月〜6月の報酬の平均で決まり、残業代や通勤手当も含まれます（
        <a href="https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20121017.html" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">日本年金機構「定時決定（算定基礎届）」</a>）。
        一方で、標準報酬月額が上がると、次の章の傷病手当金や将来の厚生年金の額も増えます。
      </p>

      <h2>月給14万円で休業したときの傷病手当金・出産手当金</h2>
      <p>
        協会けんぽの傷病手当金は、業務外の病気やけがで仕事に就けず、連続して3日間休んだ後の4日目以降、給与が支払われない日について支給されます。支給期間は支給を開始した日から通算1年6か月です。
        1日あたりの額は「支給開始日以前の12か月の標準報酬月額の平均÷30（10円未満四捨五入）×2/3（1円未満四捨五入）」で計算します（
        <a href={SHOBYO_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">協会けんぽ「傷病手当金」</a>）。
        出産のため会社を休んだときの出産手当金も同じ式で計算されます（
        <a href={SHUSSAN_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">協会けんぽ「出産手当金」</a>）。
      </p>
      <div className="overflow-x-auto mb-4 mt-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">額面の月給（標準報酬月額）</th>
              <th className="p-3 text-right">傷病手当金・出産手当金（1日）</th>
              <th className="p-3 text-right">30日分</th>
              <th className="p-3 text-right rounded-tr-lg">働いた場合の手取り（月額）</th>
            </tr>
          </thead>
          <tbody>
            {benefitRows.map((x) => (
              <tr key={x.m} className={`border-b border-gray-100 ${x.m === MONTHLY ? "bg-teal/5 font-bold text-navy" : ""}`}>
                <td className="p-3">
                  {(x.m / 10000).toLocaleString("ja-JP")}万円<span className="block text-xs text-text-muted">標準報酬月額{(x.grade / 10000).toLocaleString("ja-JP")}万円</span>
                </td>
                <td className="p-3 text-right whitespace-nowrap">{yen(x.d)}</td>
                <td className="p-3 text-right whitespace-nowrap">{yen(x.d30)}</td>
                <td className="p-3 text-right whitespace-nowrap">{yen(x.net)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-text-muted mb-4">
        ※当サイト計算。支給開始日以前の12か月の標準報酬月額が同じだった場合。加入期間が12か月に満たない場合は、直近の各月の標準報酬月額の平均と、全被保険者の標準報酬月額の平均額（支給開始日が令和7年4月1日以降は32万円）のいずれか低い額で計算します。手取りは東京都・協会けんぽ・独身・40歳未満・賞与なしの試算です。{CHECKED}確認。
      </p>
      <p className="mb-10">
        標準報酬月額14万2千円が続いた場合、傷病手当金は1日{yen(b14.d)}で、30日分では{yen(b14.d30)}です。働いた場合の手取り{yen(r.netMonthly)}の約{Math.round((b14.d30 / r.netMonthly) * 100)}%にあたります（当サイト計算）。
        出産手当金は出産の日以前42日から出産の翌日以後56日目までの範囲で休んだ期間が対象で、出産予定日に出産し{MATERNITY_DAYS}日すべて休んだ場合は{yen(b14.d * MATERNITY_DAYS)}です（当サイト計算）。
        いずれも協会けんぽなど健康保険の被保険者が対象の給付で、任意継続被保険者の期間中に発生した病気やけがには傷病手当金は支給されません（協会けんぽ「傷病手当金」）。社会保険に加入する働き方かどうかは、手取りの額だけでなく休業したときの保障にも関わります。
        正社員として働ける求人を探す場合は<Link href="/type/freeter/" className="text-teal font-bold hover:underline">フリーター向けの転職エージェント</Link>、
        未経験から応募できる求人は<Link href="/type/inexperienced/" className="text-teal font-bold hover:underline">未経験向けの転職エージェント</Link>にまとめています。
      </p>

      <h2>月給14万円で所得税が0円になる理由</h2>
      <p className="mb-10">
        年収168万円（月給14万円×12か月）の給与所得は94万円（給与所得控除74万円）です。ここから社会保険料控除（年{yen(r.social)}）と令和8年分の所得税の基礎控除104万円を差し引くと課税所得が0円になるため、所得税はかかりません（当サイト試算）。
        住民税の基礎控除は43万円のまま変わっていないため、住民税は年{yen(r.residentTax)}（月{yen(r.residentTax / 12)}）かかります（均等割・森林環境税を含む・東京都の場合）。
        入社1年目など前年の所得が少ない場合は住民税がかからず、手取りは月{yen(r.netMonthly + r.residentTax / 12)}程度になります。
        手取り14万円を受け取るのに必要な額面は<Link href="/knowledge/tedori-14man-hitorigurashi/" className="text-teal font-bold hover:underline">手取り14万円の一人暮らし</Link>で試算しています。
      </p>
    </TakeHomePage>
  );
}
