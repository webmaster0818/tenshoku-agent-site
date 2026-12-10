import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { SHOKUSHU, SHOKUSHU_CHECKED, SHOKUSHU_SOURCES, shokushuAnnual } from "@/data/shokushu-r7";
import { NTA_R7, shareAbove } from "@/data/take-home";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/kouninkaikeishi-nenshu-3000man/" },
  title: "公認会計士で年収3000万円は可能か？大手監査法人の社員（パートナー）は4法人で1,803人・報酬額は非公表【2026年】",
  description:
    "公認会計士で年収3,000万円に届くかを、大手監査法人4法人の「業務及び財産の状況に関する説明書類」、賃金構造基本統計調査、民間給与実態統計調査で確認しました。社員（パートナー）の報酬額はどの法人も公表していません。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "公認会計士で年収3000万円は可能か？【2026年】",
    description: "大手監査法人4法人の社員数・業務収入・人件費と、公認会計士の統計上の年収を一次情報で整理しています。",
  },
};

const CHECKED = "2026年12月11日";
const link = "text-teal font-bold hover:underline";
const th = "p-3 text-right";

const CPA = SHOKUSHU.find((x) => x.k === "公認会計士，税理士")!;
const Y_ALL = shokushuAnnual(CPA.t[0], CPA.t[1]);
const Y_2529 = CPA.a2529 ? shokushuAnnual(CPA.a2529[0], CPA.a2529[1]) : 0;
const Y_4549 = CPA.a4549 ? shokushuAnnual(CPA.a4549[0], CPA.a4549[1]) : 0;
const OVER2500 = NTA_R7.bands[13].n;
const SHARE2500 = `${((OVER2500 / NTA_R7.total) * 100).toFixed(1)}%`;

// 各法人の「業務及び財産の状況に関する説明書類」（公認会計士法 第34条の16の3）
type Firm = { name: string; term: string; cpaPartner: number; special: number; staff: string; revenue: number; personnel: number; url: string; page: string };
const FIRMS: Firm[] = [
  { name: "有限責任監査法人トーマツ", term: "第59期（2026年5月期）", cpaPartner: 450, special: 25, staff: "6,272人（海外駐在等を除く）", revenue: 142548, personnel: 111867, url: "https://www.deloitte.com/content/dam/assets-zone1/jp/ja/docs/services/audit-assurance/2026/audit-stakeholder2026.pdf", page: "社員数 p.22・人員 p.23・損益 p.38" },
  { name: "有限責任 あずさ監査法人", term: "第42期（2026年6月期）", cpaPartner: 489, special: 40, staff: "7,190人", revenue: 147988, personnel: 100238, url: "https://assets.kpmg.com/content/dam/kpmgsites/jp/pdf/2026/jp-public-inspection-42.pdf.coredownload.inline.pdf", page: "社員数 p.19・人員 p.20・損益 p.32" },
  { name: "EY新日本有限責任監査法人", term: "第27期（2026年6月期）", cpaPartner: 511, special: 24, staff: "6,845人", revenue: 134800, personnel: 92539, url: "https://www.ey.com/content/dam/ey-unified-site/ey-com/ja-jp/about-us/ey-shinnihon-llc/documents/ey-shinihon-explanatory-documents-2026-09-28.pdf", page: "社員数 p.12・人員 p.13・人件費 p.40" },
  { name: "PwC Japan有限責任監査法人", term: "第21期（2026年6月期）", cpaPartner: 205, special: 59, staff: "3,778人（非常勤を除く）", revenue: 99110, personnel: 58598, url: "https://www.pwc.com/jp/ja/about-us/member/assurance/assets/pdf/public-inspection-2026.pdf", page: "社員数 p.13・人員 p.14・人件費 p.30" },
];
const PARTNERS = FIRMS.reduce((s, f) => s + f.cpaPartner + f.special, 0);
const CPA_PARTNERS = FIRMS.reduce((s, f) => s + f.cpaPartner, 0);
const REGISTERED = 37715; // 公認会計士登録者数（令和8年3月末・モニタリングレポート p.49）
const CPA_PARTNER_SHARE = `${((CPA_PARTNERS / REGISTERED) * 100).toFixed(1)}%`;
const oku = (m: number) => `${Math.floor(m / 100).toLocaleString("ja-JP")}億円`;

// 有価証券報告書（提出会社）の平均年間給与：会計・M&Aアドバイザリー系の上場企業
const LISTED = [
  { name: "ストライク", term: "第29期（2025年9月期）", n: "452人", age: "33.2歳", pay: "1,521.0万円", doc: "S100XAN1", note: "公認会計士・税理士が経営主体となって設立したM&A仲介会社（同社有報）" },
  { name: "フロンティア・マネジメント", term: "第19期（2025年12月期）", n: "327人", age: "37.2歳", pay: "1,170.9万円", doc: "S100XTFR", note: "M&A助言・経営コンサルティング" },
  { name: "山田コンサルティンググループ", term: "第37期（2026年3月期）", n: "898人", age: "38.1歳", pay: "975.0万円", doc: "S100YF7Q", note: "経営コンサルティング・M&A・不動産コンサルティング" },
];

const faq = [
  {
    q: "公認会計士で年収3000万円は可能ですか？",
    a: `年収3,000万円に届く公認会計士がいるかどうかを直接示す公的統計や法人の開示はありません。大手監査法人4法人は社員（パートナー）の報酬の決め方は説明していますが、報酬額は公表していません。公認会計士として勤務する人の平均年収は統計上${Y_ALL}万円程度で（公認会計士・税理士の合計・当サイト計算）、3,000万円は統計の平均から大きく離れた水準です。`,
  },
  {
    q: "大手監査法人のパートナーは何人いますか？",
    a: `2026年に公表された各法人の説明書類では、社員（パートナー）はトーマツ475人、あずさ529人、EY新日本535人、PwC Japan 264人の合計${PARTNERS.toLocaleString("ja-JP")}人です（公認会計士でない特定社員を含む）。公認会計士の社員${CPA_PARTNERS.toLocaleString("ja-JP")}人は、公認会計士登録者${REGISTERED.toLocaleString("ja-JP")}人（令和8年3月末）の${CPA_PARTNER_SHARE}にあたります（当サイト計算）。`,
  },
  {
    q: "公認会計士の平均年収はいくらですか？",
    a: `厚生労働省「令和7年 賃金構造基本統計調査」の職種「公認会計士，税理士」（一般労働者・男女計）では、所定内給与額${CPA.t[0]}千円×12か月＋年間賞与${CPA.t[1]}千円で約${Y_ALL}万円です（当サイト計算・平均${CPA.age}歳）。45〜49歳では約${Y_4549}万円です。雇用されている人の統計のため、監査法人の社員や独立開業者は含まれていないと考えられます。`,
  },
  {
    q: "年収2,500万円を超える会社員はどのくらいいますか？",
    a: `国税庁「令和7年分 民間給与実態統計調査」第16表では、1年を通じて勤務した給与所得者のうち2,500万円超の人は約${Math.round(OVER2500 / 10).toLocaleString("ja-JP")}万人で、全体の${SHARE2500}です。2,000万円超は${shareAbove(2000)}です。職業別の内訳はありません。`,
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  ...FIRMS.map((f) => ({ label: `${f.name} ${f.term} 業務及び財産の状況に関する説明書類（${f.page}）`, url: f.url })),
  { label: "公認会計士・監査審査会 令和8年版モニタリングレポート（2026年7月17日公表・公認会計士登録者数 p.49・大手監査法人の規模 p.54・業務収入 p.61）", url: "https://www.fsa.go.jp/cpaaob/shinsakensa/kouhyou/20260717/2026_monitoring_report.pdf" },
  { label: "日本公認会計士協会 会員数等調（2026年11月30日現在）", url: "https://jicpa.or.jp/about/0-0-0-0-20261130.pdf" },
  { label: "金融庁 令和8年公認会計士試験の合格発表について", url: "https://www.fsa.go.jp/cpaaob/kouninkaikeishi-shiken/r8shiken/ronbungoukaku_2026.html" },
  ...LISTED.map((x) => ({ label: `${x.name} 有価証券報告書 ${x.term}（EDINET ${x.doc}）`, url: `https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/${x.doc}.pdf` })),
  ...SHOKUSHU_SOURCES,
  { label: "国税庁 令和7年分 民間給与実態統計調査（第16表 給与階級別給与所得者数・構成割合）", url: "https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/pdf/2025_001.pdf" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "公認会計士で年収3000万円は可能か" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            公認会計士で年収3000万円は可能か？大手監査法人の社員数と公表データで確認
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: `${PARTNERS.toLocaleString("ja-JP")}人`, l: "大手監査法人4法人の社員（パートナー）" },
              { v: CPA_PARTNER_SHARE, l: "公認会計士登録者に占める大手4法人の社員（公認会計士）" },
              { v: `約${Y_ALL}万円`, l: "公認会計士・税理士の平均年収（統計・当サイト計算）" },
              { v: SHARE2500, l: "年収2,500万円超の給与所得者" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            公認会計士で年収3,000万円に届く人がいるかどうかを、<strong>直接示す公的統計や法人の開示はありません</strong>。
            大手監査法人4法人の2026年の説明書類では、社員（パートナー）は合計{PARTNERS.toLocaleString("ja-JP")}人ですが、社員の報酬額はどの法人も公表していません。
            雇用されて働く公認会計士・税理士の平均年収は統計上<strong>約{Y_ALL}万円</strong>（当サイト計算）で、年収2,500万円を超える給与所得者は全体の{SHARE2500}です。
            3,000万円は、監査法人の社員・独立開業・M&A助言など一部の立場に限られる可能性がある水準と考えられますが、公表データで裏付けることはできません。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に各法人の説明書類・金融庁・日本公認会計士協会・EDINETの資料で確認しています。年収は公表値から当サイトで計算した目安です。
          </p>
        </div>

        <h2>大手監査法人4法人の社員数・人員・業務収入</h2>
        <p className="mb-4">
          監査法人は、公認会計士法 第34条の16の3にもとづき、毎年「業務及び財産の状況に関する説明書類」を公表しています。2026年に公表された最新の説明書類から、社員（パートナー）の人数と法人の規模を並べました。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">法人（会計年度）</th>
                <th className={th}>社員（うち公認会計士）</th>
                <th className={th}>人員の合計</th>
                <th className={th}>業務収入</th>
                <th className="p-3 text-right rounded-tr-lg">人件費</th>
              </tr>
            </thead>
            <tbody>
              {FIRMS.map((f) => (
                <tr key={f.name} className="border-b border-gray-100">
                  <td className="p-3">{f.name}<br /><span className="text-xs text-text-muted">{f.term}</span></td>
                  <td className="p-3 text-right whitespace-nowrap">{f.cpaPartner + f.special}人（{f.cpaPartner}人）</td>
                  <td className="p-3 text-right whitespace-nowrap">{f.staff}</td>
                  <td className="p-3 text-right whitespace-nowrap">{oku(f.revenue)}</td>
                  <td className="p-3 text-right whitespace-nowrap">{oku(f.personnel)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※各法人の説明書類から当サイトで転記（億円未満切り捨て）。社員には公認会計士でない特定社員を含みます。人員の合計は各法人の「事務所の概況」の合計欄で、社員・公認会計士・試験合格者・監査補助職員などを含みます（集計の範囲は法人ごとに注記が異なります）。人件費は社員の報酬と職員の給与・賞与・法定福利費などの合計で、社員の報酬だけの金額は記載されていません。
        </p>
        <p className="mb-10">
          4法人の社員は合計{PARTNERS.toLocaleString("ja-JP")}人で、そのうち公認会計士の社員{CPA_PARTNERS.toLocaleString("ja-JP")}人は、公認会計士登録者{REGISTERED.toLocaleString("ja-JP")}人（令和8年3月末・公認会計士・監査審査会）の<strong>{CPA_PARTNER_SHARE}</strong>です（当サイト計算）。
          各法人とも、社員の報酬は評価や役割に応じて決めると説明していますが（あずさ監査法人は「所属バンド制」とポイント単価による算定と記載）、金額や水準は公表していません。
          公認会計士・監査審査会の「令和8年版モニタリングレポート」でも、大手監査法人の規模は社員数「約250人〜約550人」、常勤職員数「約3,400人〜約6,800人」と示されているのみで、社員の報酬額の記載はありません。
        </p>

        <h2>統計で見る公認会計士の年収</h2>
        <p className="mb-4">
          厚生労働省「令和7年 賃金構造基本統計調査」では、公認会計士は税理士と合わせた「公認会計士，税理士」という職種で集計されています。雇用されて働く人（一般労働者）の値です。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">区分</th>
                <th className={th}>所定内給与額（月）</th>
                <th className={th}>年間賞与など</th>
                <th className="p-3 text-right rounded-tr-lg">年収（当サイト計算）</th>
              </tr>
            </thead>
            <tbody>
              {[
                { l: `全年齢（平均${CPA.age}歳）`, v: CPA.t },
                { l: "25〜29歳", v: CPA.a2529 },
                { l: "45〜49歳", v: CPA.a4549 },
              ].map((x) => (
                <tr key={x.l} className="border-b border-gray-100">
                  <td className="p-3">{x.l}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.v ? `${x.v[0].toFixed(1)}千円` : "—"}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.v ? `${x.v[1].toFixed(1)}千円` : "—"}</td>
                  <td className="p-3 text-right whitespace-nowrap font-bold text-navy">{x.v ? `約${shokushuAnnual(x.v[0], x.v[1])}万円` : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※e-Stat 令和7年 賃金構造基本統計調査 職種 第1表・第5表（男女計・産業計・企業規模10人以上）。年収＝所定内給与額×12＋年間賞与その他特別給与額（残業代を含まない）。
        </p>
        <p className="mb-10">
          統計上の平均は全年齢で約{Y_ALL}万円、25〜29歳で約{Y_2529}万円、45〜49歳で約{Y_4549}万円です。監査法人の社員は法人の出資者で、雇用されている労働者ではないため、この統計には含まれていないと考えられます。
          国税庁「令和7年分 民間給与実態統計調査」第16表では、年収2,500万円超の給与所得者は約{Math.round(OVER2500 / 10).toLocaleString("ja-JP")}万人（{SHARE2500}）で、職業を問わずごく一部です。
          統計の職種別の上位は<Link href="/knowledge/nenshu-3000man-shokugyo/" className={link}>年収3000万円の職業</Link>にまとめています。
        </p>

        <h2>会計・M&A助言系の上場企業の平均年間給与</h2>
        <p className="mb-4">
          監査法人以外で公認会計士が多く働く分野として、M&A助言・事業再生などのアドバイザリー会社があります。有価証券報告書で平均年間給与が公表されている上場企業を3社並べました。いずれも提出会社の全従業員の平均で、公認会計士だけの値ではありません。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">会社（提出期）</th>
                <th className={th}>従業員数</th>
                <th className={th}>平均年齢</th>
                <th className="p-3 text-right rounded-tr-lg">平均年間給与</th>
              </tr>
            </thead>
            <tbody>
              {LISTED.map((x) => (
                <tr key={x.name} className="border-b border-gray-100">
                  <td className="p-3">{x.name}<br /><span className="text-xs text-text-muted">{x.term}・{x.note}</span></td>
                  <td className="p-3 text-right whitespace-nowrap">{x.n}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.age}</td>
                  <td className="p-3 text-right whitespace-nowrap font-bold text-navy">{x.pay}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">※各社の有価証券報告書「従業員の状況」（提出会社）。平均年間給与は賞与と基準外賃金を含みます。万円への換算は当サイト。</p>

        <h2>公認会計士の人数と試験の合格者</h2>
        <p className="mb-10">
          日本公認会計士協会の会員数等調では、2026年11月30日現在の公認会計士は38,831人、試験に合格して実務補習などを受けている四号準会員は6,420人です。
          金融庁が2026年11月20日に発表した令和8年公認会計士試験の最終合格者は1,687人（合格率7.4%）でした。公認会計士・監査審査会によると、令和8年3月末の登録者のうち監査法人に所属する人は14,915人で、約7割が大手監査法人に所属しています。
          転職の動向や組織内会計士の状況は<Link href="/knowledge/kouninkaikeishi-tenshoku/" className={link}>公認会計士の転職</Link>で解説しています。
        </p>

        <h2>このページの数字を読むときの注意</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "社員（パートナー）の報酬額は公表されていない", d: "人件費を社員数や人員で割った値は、社員の報酬を示すものではありません。当サイトでは1人あたりの金額を計算していません。" },
            { t: "統計の職種は公認会計士と税理士の合計", d: "賃金構造基本統計調査には公認会計士だけの区分がなく、雇用されて働く人だけが対象です。独立開業者の所得を示す公的統計は確認できませんでした。" },
            { t: "上場企業の平均給与は公認会計士以外を含む", d: "有価証券報告書の平均年間給与は提出会社の全従業員の平均です。公認会計士の年収や、3,000万円に届く人の割合を示すものではありません。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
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
          <li><Link href="/knowledge/kouninkaikeishi-tenshoku/" className={link}>公認会計士の転職</Link></li>
          <li><Link href="/knowledge/nenshu-3000man-shokugyo/" className={link}>年収3000万円の職業</Link></li>
          <li><Link href="/knowledge/deloitte-tax-nenshu/" className={link}>デロイト トーマツ税理士法人の年収</Link></li>
          <li><Link href="/knowledge/senryaku-consul-tenshoku/" className={link}>戦略コンサルへの転職</Link></li>
          <li><Link href="/knowledge/fudosan-fund-tenshoku/" className={link}>不動産ファンドへの転職</Link></li>
          <li><Link href="/knowledge/nenshu-400man-shokugyo/" className={link}>年収400万円台の職業</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">賃金構造基本統計調査は{SHOKUSHU_CHECKED}、それ以外の資料は{CHECKED}に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
