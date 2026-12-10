import type { Metadata } from "next";
import TakeHomePage from "@/components/TakeHomePage";
import { calcTakeHome, pct, yen } from "@/data/take-home";

const MONTHLY = 440000;
const r = calcTakeHome(MONTHLY * 12);
const o = calcTakeHome(MONTHLY * 12, true);
const man1 = (v: number) => `約${(Math.round(v / 1000) / 10).toFixed(1)}万円`;
const NET = man1(r.netMonthly);
const table = [424000, 425000, 440000, 454000, 455000].map((m) => ({ m, r: calcTakeHome(m * 12) }));

// 協会けんぽ 令和8年度 都道府県単位保険料率（%・2026年12月11日に協会けんぽの公式ページで確認）
const KENPO_URL = "https://www.kyoukaikenpo.or.jp/about/business/insurance_rate/rate_prefectures/r08";
const PREF_RATES: [string, number][] = [
  ["北海道", 10.28], ["青森県", 9.85], ["岩手県", 9.51], ["宮城県", 10.1], ["秋田県", 10.01], ["山形県", 9.75], ["福島県", 9.5],
  ["茨城県", 9.52], ["栃木県", 9.82], ["群馬県", 9.68], ["埼玉県", 9.67], ["千葉県", 9.73], ["東京都", 9.85], ["神奈川県", 9.92],
  ["新潟県", 9.21], ["富山県", 9.59], ["石川県", 9.7], ["福井県", 9.71], ["山梨県", 9.55], ["長野県", 9.63], ["岐阜県", 9.8],
  ["静岡県", 9.61], ["愛知県", 9.93], ["三重県", 9.77], ["滋賀県", 9.88], ["京都府", 9.89], ["大阪府", 10.13], ["兵庫県", 10.12],
  ["奈良県", 9.91], ["和歌山県", 10.06], ["鳥取県", 9.86], ["島根県", 9.94], ["岡山県", 10.05], ["広島県", 9.78], ["山口県", 10.15],
  ["徳島県", 10.24], ["香川県", 10.02], ["愛媛県", 9.98], ["高知県", 10.05], ["福岡県", 10.11], ["佐賀県", 10.55], ["長崎県", 10.06],
  ["熊本県", 10.08], ["大分県", 10.08], ["宮崎県", 9.77], ["鹿児島県", 10.13], ["沖縄県", 9.44],
];
const PREFS = PREF_RATES.map(([p, rate]) => {
  const x = calcTakeHome(MONTHLY * 12, false, rate / 100);
  return { p, rate, health: x.health / 12, net: x.netMonthly, netYear: x.net };
}).sort((a, b) => b.net - a.net);
const BEST = PREFS[0];
const WORST = PREFS[PREFS.length - 1];
const GAP_M = BEST.net - WORST.net;
const GAP_Y = BEST.netYear - WORST.netYear;
const TOKYO = PREFS.find((x) => x.p === "東京都")!;
const TOKYO_RANK = PREFS.findIndex((x) => x.p === "東京都") + 1;

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/gesshu-44man-tedori/" },
  title: `月収44万円の手取りは${NET}【2026年・令和8年の税制で試算】47都道府県の手取りの差は年${Math.round(GAP_Y / 1000) / 10}万円`,
  description: `額面の月収44万円の手取りを令和8年分の税制で試算しました。東京都・独身・40歳未満・賞与なしで月${NET}です。協会けんぽの都道府県別の保険料率で47都道府県の手取りを比べると、${BEST.p}と${WORST.p}で月${yen(GAP_M)}の差があります。`,
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: `月収44万円の手取りは${NET}【2026年】`,
    description: "令和8年の税制・保険料率で、額面の月収44万円の手取りと内訳、47都道府県別の手取りを試算しています。",
  },
};

const faq = [
  {
    q: "月収44万円の手取りはいくらですか？",
    a: `東京都・協会けんぽ・独身・40歳未満・賞与なしの前提で、額面の月収${yen(MONTHLY)}の手取りは月${yen(r.netMonthly)}です（当サイト試算）。額面に対する手取りの割合は${pct(r.rate)}です。40〜64歳は介護保険料が加わり、月${yen(o.netMonthly)}になります。`,
  },
  {
    q: "月収44万円から引かれるものは何ですか？",
    a: `月あたりで健康保険料（子ども・子育て支援金を含む）${yen(r.health / 12)}、厚生年金保険料${yen(r.pension / 12)}、雇用保険料${yen(r.employment / 12)}、所得税${yen(r.incomeTax / 12)}、住民税${yen(r.residentTax / 12)}です（当サイト試算・所得税は年末調整後の年額を12等分）。`,
  },
  {
    q: "住んでいる都道府県で手取りは変わりますか？",
    a: `協会けんぽの健康保険料率は都道府県ごとに異なり、令和8年度は${WORST.p}の${WORST.rate.toFixed(2)}%が最も高く、${BEST.p}の${BEST.rate.toFixed(2)}%が最も低くなっています。月収44万円では手取りに月${yen(GAP_M)}、年${yen(GAP_Y)}の差が出ます（当サイト試算）。料率は勤務先の事業所がある都道府県のものが使われます。`,
  },
  {
    q: "月収44万円は年収いくらですか？",
    a: `賞与がない場合の年収は528万円です。賞与がある場合は、賞与にも社会保険料（標準賞与額に料率を掛けた額）と所得税がかかるため、手取りは別に計算が必要です。`,
  },
];

export default function Page() {
  return (
    <TakeHomePage
      path="/knowledge/gesshu-44man-tedori/"
      annual={MONTHLY * 12}
      crumb="月収44万円の手取り"
      h1={`月収44万円の手取りは${NET}【2026年・令和8年の税制で試算】`}
      lead={
        <>
          <p>
            額面の月収44万円の手取りは、<strong>40歳未満で月{yen(r.netMonthly)}（{NET}）</strong>が目安です（賞与なし・独身・東京都・協会けんぽ）。
            社会保険料が月{yen(r.social / 12)}、所得税と住民税が合わせて月{yen((r.incomeTax + r.residentTax) / 12)}差し引かれ、額面の{pct(r.rate)}が手元に残ります。
          </p>
          <p className="mt-2">
            月収44万円は、標準報酬月額44万円の区分（42.5万円以上45.5万円未満）に入り、額面と標準報酬月額が一致します。
            健康保険料は勤務先の事業所がある都道府県の料率で決まるため、同じ月収44万円でも<strong>{BEST.p}と{WORST.p}では手取りが月{yen(GAP_M)}違います</strong>（当サイト試算）。
            賞与がない場合の年収は528万円です。以下の内訳・比較表は年収換算（528万円）で表示しています。
          </p>
        </>
      }
      compareHeading="月収42万〜46万円の手取り（早見表）"
      compare={[420000, 430000, 440000, 450000, 460000].map((m) => m * 12)}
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
            1つ目の表は年収換算の比較、2つ目の表は額面の月収ごとの標準報酬月額・社会保険料・手取り月額です（当サイト試算・東京都・40歳未満・賞与なし）。
            区分が変わる42.4万円→42.5万円と45.4万円→45.5万円では、月収が増えても手取りが減る逆転が起きます。境目の詳しい動きは月収43万円・45万円のページで解説しています。
          </p>
        </>
      }
      faq={faq}
      related={[
        { href: "/knowledge/gesshu-43man-tedori/", label: "月収43万円の手取り" },
        { href: "/knowledge/gesshu-45man-tedori/", label: "月収45万円の手取り" },
        { href: "/knowledge/gesshu-42man-tedori/", label: "月収42万円の手取り" },
        { href: "/knowledge/tedori-500man/", label: "年収500万円の手取り" },
        { href: "/knowledge/nenshu-400man-shokugyo/", label: "年収400万円台の職業" },
        { href: "/knowledge/shokugyo-nenshu-ranking/", label: "職業別の年収ランキング" },
      ]}
    >
      <h2>47都道府県別：月収44万円の手取り</h2>
      <p>
        協会けんぽの健康保険料率は都道府県ごとに決められており、令和8年度は{WORST.p}の{WORST.rate.toFixed(2)}%から{BEST.p}の{BEST.rate.toFixed(2)}%まで差があります（
        <a href={KENPO_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">協会けんぽ「令和8年度都道府県単位保険料率」</a>：2026年12月11日確認）。
        月収44万円は標準報酬月額44万円と同じ額のため、健康保険料（本人負担）は「44万円×料率÷2」に子ども・子育て支援金（0.23%の半分）を加えた額になります。
        この料率の違いだけを変えて、47都道府県の手取りを試算しました（厚生年金・雇用保険の料率と所得税は全国共通、住民税は標準税率で計算）。
      </p>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-navy text-white">
              <th className="p-3 text-left rounded-tl-lg">順位</th>
              <th className="p-3 text-left">都道府県</th>
              <th className="p-3 text-right">健康保険料率</th>
              <th className="p-3 text-right">健康保険料（月額・本人）</th>
              <th className="p-3 text-right rounded-tr-lg">手取り（月額）</th>
            </tr>
          </thead>
          <tbody>
            {PREFS.map((x, i) => (
              <tr key={x.p} className={`border-b border-gray-100 ${x.p === "東京都" ? "bg-teal/5 font-bold text-navy" : ""}`}>
                <td className="p-3">{i + 1}</td>
                <td className="p-3">{x.p}</td>
                <td className="p-3 text-right whitespace-nowrap">{x.rate.toFixed(2)}%</td>
                <td className="p-3 text-right whitespace-nowrap">{yen(x.health)}</td>
                <td className="p-3 text-right whitespace-nowrap">{yen(x.net)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-text-muted mb-4">
        ※当サイト試算。独身・40歳未満・賞与なし・協会けんぽ加入。健康保険料には子ども・子育て支援金（令和8年4月分から・全国一律0.23%）の本人負担分を含みます。同じ料率の都道府県は同じ手取りです。
      </p>
      <p className="mb-10">
        手取りが最も多いのは{BEST.p}（月{yen(BEST.net)}）、最も少ないのは{WORST.p}（月{yen(WORST.net)}）で、差は月{yen(GAP_M)}、年{yen(GAP_Y)}です。東京都（月{yen(TOKYO.net)}）は47都道府県中{TOKYO_RANK}番目です。
        料率は勤務先の事業所の所在地で決まり、住んでいる場所ではありません。健康保険組合に加入している会社は組合ごとの料率になるため、この表とは異なります。
        料率は毎年度見直され、令和8年度は3月分（4月納付分）から適用されています。
      </p>
    </TakeHomePage>
  );
}
