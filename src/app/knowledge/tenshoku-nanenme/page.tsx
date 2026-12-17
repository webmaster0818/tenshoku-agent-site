import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/tenshoku-nanenme/" },
  title: "転職は何年目が多い？前の会社に2〜5年勤めて転職した人が27.4%で最多【令和7年 転職者実態調査】",
  description:
    "転職した人が前の会社に何年勤めていたかを、厚生労働省「令和7年 転職者実態調査」で確認しました。2年以上5年未満が27.4%で最も多く、2年未満は32.8%です。年齢別の内訳と新卒1〜3年目の離職率も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "転職は何年目が多い？前の会社に2〜5年勤めた人が27.4%で最多",
    description: "厚生労働省の転職者実態調査から、転職者の前職の勤務期間を年齢別に確認しています。",
  },
};

const CHECKED = "2026年11月30日";
const link = "text-teal font-bold hover:underline";
const TJ_URL = "https://www.mhlw.go.jp/toukei/list/dl/6-18c-r07-2-01.pdf";

// 厚生労働省「令和7年 転職者実態調査」表9 直前の勤め先の通算勤務期間階級別転職者割合（%）
// [6か月未満, 6か月〜1年未満, 1〜2年未満, 2〜5年未満, 5〜10年未満, 10年以上, 不明]
const COLS = ["6か月未満", "6か月〜1年", "1〜2年", "2〜5年", "5〜10年", "10年以上"];
const ROWS: { k: string; v: number[]; hl?: boolean }[] = [
  { k: "総数（令和7年）", v: [8.2, 10.8, 13.8, 27.4, 19.3, 20.0, 0.7], hl: true },
  { k: "令和2年調査", v: [7.8, 9.9, 17.1, 26.9, 17.7, 19.7, 0.8] },
  { k: "男", v: [9.7, 7.5, 12.8, 25.0, 17.7, 26.7, 0.7] },
  { k: "女", v: [6.5, 14.3, 14.8, 29.9, 21.1, 12.7, 0.7] },
  { k: "20〜24歳", v: [22.3, 22.9, 24.1, 25.7, 2.6, 0, 2.3] },
  { k: "25〜29歳", v: [6.4, 12.1, 17.4, 46.1, 17.7, 0.2, 0.2] },
  { k: "30〜34歳", v: [13.3, 12.4, 11.1, 25.9, 28.0, 9.2, 0.1] },
  { k: "35〜39歳", v: [3.4, 8.3, 10.9, 28.9, 23.7, 23.6, 1.3] },
  { k: "40〜44歳", v: [4.1, 9.1, 14.4, 30.0, 20.6, 21.8, 0.0] },
  { k: "45〜49歳", v: [5.7, 8.4, 14.1, 19.9, 23.8, 27.2, 0.8] },
  { k: "正社員として転職", v: [6.9, 9.3, 14.0, 29.2, 20.2, 19.9, 0.5] },
  { k: "正社員以外として転職", v: [13.0, 15.9, 14.2, 18.6, 16.5, 21.2, 0.7] },
];
const f1 = (n: number) => n.toFixed(1);
const under2 = (v: number[]) => f1(v[0] + v[1] + v[2]);
const total = ROWS[0].v;
const r2529 = ROWS[5].v;
const r2024 = ROWS[4].v;

// 厚生労働省「新規学卒就職者の離職状況（令和5年3月卒業者）」在職期間別離職状況（%）
const NEWGRAD = [
  { k: "大学卒", n: "456,908人", v: [31.2, 11.0, 10.9, 9.3] },
  { k: "高校卒", n: "130,090人", v: [36.9, 17.4, 11.0, 8.5] },
];

const faq = [
  {
    q: "転職は何年目にする人が多いですか？",
    a: `厚生労働省「令和7年 転職者実態調査」では、転職者が直前の勤め先に勤めていた期間は「2年以上5年未満」が${total[3]}%で最も多く、次いで「10年以上」${total[5]}%、「5年以上10年未満」${total[4]}%です。2年未満で転職した人は合わせて${under2(total)}%です（当サイト計算）。`,
  },
  {
    q: "入社1年目で転職する人はどれくらいいますか？",
    a: `同じ調査で、直前の勤め先の勤務期間が1年未満の転職者は${f1(total[0] + total[1])}%です（6か月未満${total[0]}%・6か月以上1年未満${total[1]}%の合計、当サイト計算）。20〜24歳に限ると${f1(r2024[0] + r2024[1])}%です。新卒の大学卒就職者では、就職1年目に離職した人の割合は11.0%（令和5年3月卒業者）です。`,
  },
  {
    q: "20代後半の転職者は前の会社に何年いましたか？",
    a: `25〜29歳の転職者では「2年以上5年未満」が${r2529[3]}%で、ほかの年齢階級より高い割合です。新卒で入社して3〜4年ほどで転職する人が多いことがうかがえます。`,
  },
  {
    q: "3年は同じ会社で働いたほうがよいですか？",
    a: "法令や統計に「何年働けば転職してよい」という基準はありません。統計上は2年未満で転職した人も約3割いますが、応募先によっては職務経験の年数を応募資格にしている求人もあるため、応募したい求人の条件で確認するのが確実です。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "厚生労働省「令和7年 転職者実態調査の概況」表9 直前の勤め先の通算勤務期間階級別転職者割合", url: TJ_URL },
  { label: "厚生労働省「令和7年 転職者実態調査の概況」目次", url: "https://www.mhlw.go.jp/toukei/list/6-18c-r07.html" },
  { label: "厚生労働省「新規学卒就職者の離職状況（令和5年3月卒業者）を公表します」（令和8年10月23日）", url: "https://www.mhlw.go.jp/stf/houdou/0000177553_00011.html" },
  { label: "厚生労働省「新規学校卒業就職者の在職期間別離職状況」", url: "https://www.mhlw.go.jp/content/11800000/001318985.pdf" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "転職は何年目が多いか" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            転職は何年目が多い？前の会社に2〜5年勤めて転職した人が最多（27.4%）
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: `${total[3]}%`, l: "前職の勤務期間が2年以上5年未満" },
              { v: `${under2(total)}%`, l: "前職の勤務期間が2年未満（当サイト計算）" },
              { v: `${r2529[3]}%`, l: "25〜29歳で2年以上5年未満" },
              { v: "11.0%", l: "大学卒の就職1年目の離職率（令和5年3月卒）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            厚生労働省「令和7年 転職者実態調査」によると、転職した人が直前の会社に勤めていた期間は<strong>「2年以上5年未満」が{total[3]}%で最も多く</strong>なっています。
            2年未満で転職した人も合わせて{under2(total)}%あり、10年以上勤めてから転職した人も{total[5]}%います。
            転職の時期は年齢によって大きく異なり、25〜29歳では「2年以上5年未満」が{r2529[3]}%を占めています。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に厚生労働省の公表資料で確認しています。割合は調査時点（令和7年10月1日）のもので、個々の転職の良し悪しを示すものではありません。
          </p>
        </div>

        <h2>転職者の前職の勤務期間（年齢別）</h2>
        <p className="mb-4">
          転職者実態調査は、過去1年間に転職した人が直前の勤め先に通算で何年勤めていたかを集計しています。表の値は各区分の転職者を100とした割合です。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">区分</th>
                {COLS.map((c, i) => (
                  <th key={c} className={`p-3 text-right${i === COLS.length - 1 ? " rounded-tr-lg" : ""}`}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.k} className={`border-b border-gray-100${r.hl ? " bg-teal/5 font-bold" : ""}`}>
                  <td className="p-3">{r.k}</td>
                  {r.v.slice(0, 6).map((x, i) => (
                    <td key={i} className={`p-3 text-right${i === 3 ? " text-navy" : ""}`}>{x === 0 && r.k === "20〜24歳" ? "-" : `${f1(x)}%`}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※出典：<a href={TJ_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">厚生労働省「令和7年 転職者実態調査の概況」表9</a>。「不明」の列は省略しています。「6か月〜1年」は6か月以上1年未満、「1〜2年」は1年以上2年未満の意味です（以下同様）。{CHECKED}確認。
        </p>
        <p className="mb-10">
          20〜24歳では2年未満で転職した人が{under2(r2024)}%（当サイト計算）と多く、勤務期間が短いうちに転職する傾向があります。
          30〜34歳では「5年以上10年未満」が28.0%で最も多くなり、年齢が上がるほど前職の勤務期間も長くなります。
          女性は「2年以上5年未満」が29.9%、男性は「10年以上」が26.7%で、男女でも分布が異なります。
        </p>

        <h2>新卒で就職した人の1〜3年目の離職率</h2>
        <p className="mb-4">
          新卒で入社した会社を何年目に辞める人が多いかは、厚生労働省「新規学卒就職者の離職状況」で確認できます。最新の令和5年3月卒業者の値は次のとおりです。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">学歴</th>
                <th className="p-3 text-right">就職者数</th>
                <th className="p-3 text-right">3年以内</th>
                <th className="p-3 text-right">1年目</th>
                <th className="p-3 text-right">2年目</th>
                <th className="p-3 text-right rounded-tr-lg">3年目</th>
              </tr>
            </thead>
            <tbody>
              {NEWGRAD.map((r) => (
                <tr key={r.k} className="border-b border-gray-100">
                  <td className="p-3">{r.k}</td>
                  <td className="p-3 text-right">{r.n}</td>
                  {r.v.map((x, i) => (
                    <td key={i} className={`p-3 text-right${i === 0 ? " font-bold text-navy" : ""}`}>{f1(x)}%</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※出典：厚生労働省「新規学校卒業就職者の在職期間別離職状況」（雇用保険の加入記録をもとに、卒業3年後の6月時点で集計）。{CHECKED}確認。
        </p>
        <p className="mb-10">
          大学卒では1年目11.0%・2年目10.9%・3年目9.3%と、1〜3年目でほぼ同じ割合の人が離職しています。高校卒は1年目が17.4%で最も高くなっています。
          卒業後3年以内の転職と「第二新卒」の扱いは<Link href="/knowledge/dai2-shinsotsu-itsumade/" className={link}>第二新卒はいつまで</Link>で詳しく解説しています。
        </p>

        <h2>勤務年数ごとに確認したいこと</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "1年未満：応募できる求人の条件を確認する", d: `統計上、前職の勤務期間が1年未満の転職者は${f1(total[0] + total[1])}%です。経験者採用は「実務経験○年以上」を条件にする求人があるため、第二新卒・未経験可の求人から探すと選択肢を把握しやすくなります。` },
            { t: "2〜5年：経験を職務経歴書で示す", d: `最も多い「2年以上5年未満」（${total[3]}%）の層は、担当した業務や成果を具体的に書ける時期です。職務経歴書で数字や担当範囲を示せるかを確認してください。` },
            { t: "5年以上：専門性と年収の条件を整理する", d: "勤務期間が長くなるほど、管理職経験や専門分野での実績が問われやすくなります。希望年収と求人の想定年収の差を、事前に転職エージェントなどで確認すると判断しやすくなります。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mb-10">
          退職のタイミングによって変わる雇用保険や社会保険料の確認点は<Link href="/knowledge/shigoto-yamedoki/" className={link}>仕事の辞めどき</Link>、
          年代別のエージェントは<Link href="/type/second-new-grad/" className={link}>第二新卒におすすめの転職エージェント</Link>で解説しています。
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
          <li><Link href="/knowledge/shakaijin-3nenme-tenshoku/" className={link}>社会人3年目の転職</Link></li>
          <li><Link href="/knowledge/shakaijin-2nenme-tenshoku/" className={link}>社会人2年目の転職</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-itsumade/" className={link}>第二新卒はいつまで</Link></li>
          <li><Link href="/knowledge/shigoto-yamedoki/" className={link}>仕事の辞めどき</Link></li>
          <li><Link href="/knowledge/tenshoku-tekisei-kensa/" className={link}>転職の適性検査の種類と対策</Link></li>
          <li><Link href="/knowledge/gesshu-37man-tedori/" className={link}>月収37万円の手取り</Link></li>
          <li><Link href="/knowledge/freelance-engineer-yametoke/" className={link}>フリーランスエンジニアはやめとけと言われる理由</Link></li>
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
