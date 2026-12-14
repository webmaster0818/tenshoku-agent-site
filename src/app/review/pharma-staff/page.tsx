import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

const TITLE = "ファルマスタッフの評判は？厚労省公表の就職者数・離職者数と47都道府県の求人数を公式情報で確認【2026年12月】";

export const metadata: Metadata = {
  alternates: { canonical: "/review/pharma-staff/" },
  title: TITLE,
  description:
    "薬剤師専門の転職サービス、ファルマスタッフ（株式会社メディカルリソース運営）の評判を判断する材料として、許可番号・3つの認定・厚生労働省に公表された就職者数と6か月以内の離職者数・公開求人54,142件の都道府県別と雇用形態別の内訳・利用規約を整理しています（2026年12月14日確認）。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: TITLE,
    description: "ファルマスタッフの運営会社・許可番号・認定・就職実績・求人数の内訳・利用規約を、公式サイトと厚生労働省・EDINETの公表資料で整理しています。",
  },
};

const CHECKED = "2026年12月14日";
const link = "text-teal font-bold hover:underline";
const thc = "p-3 text-right";
const th = "p-3 text-left bg-warm-gray w-40 align-top";
const td = "p-3";

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  dateModified: "2026-12-14",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/review/pharma-staff/" },
  inLanguage: "ja",
};

// 厚生労働省 人材サービス総合サイト（13-ユ-010743・令和8年11月1日現在の掲載・全事業所の合計）
const PLACEMENT = [
  { y: "令和2年度", all: 2908, perm: 1998, quit: 208 },
  { y: "令和3年度", all: 3110, perm: 2056, quit: 222 },
  { y: "令和4年度", all: 3909, perm: 2323, quit: 228 },
  { y: "令和5年度", all: 3917, perm: 2323, quit: 317 },
  { y: "令和6年度", all: 3438, perm: 2163, quit: 247 },
];

// 公式サイトの都道府県別・雇用形態別の公開求人数（2026年12月14日取得・当サイト集計）[都道府県, 総数, 正社員, パート・アルバイト, 派遣]
const PREF: [string, number, number, number, number][] = [["北海道",1309,885,358,40],["青森県",386,268,105,6],["秋田県",286,196,79,8],["岩手県",472,318,138,14],["山形県",559,363,160,30],["宮城県",455,308,123,24],["福島県",669,460,193,16],["栃木県",890,588,276,25],["茨城県",1396,928,431,22],["群馬県",825,594,218,10],["埼玉県",3180,2228,911,24],["東京都",7428,5036,2287,72],["千葉県",3274,1956,1262,40],["神奈川県",3982,2714,1203,57],["山梨県",325,238,83,4],["長野県",523,381,135,1],["新潟県",1079,771,293,7],["富山県",642,403,219,7],["石川県",637,393,228,11],["福井県",330,212,115,1],["岐阜県",987,684,291,2],["静岡県",1608,1154,439,5],["愛知県",2226,1685,492,41],["三重県",813,536,263,4],["滋賀県",616,402,202,5],["京都府",1265,793,448,18],["奈良県",586,322,259,4],["大阪府",5553,3231,2192,101],["和歌山県",421,250,160,8],["兵庫県",3046,1855,1105,73],["鳥取県",139,89,40,4],["岡山県",771,465,265,33],["島根県",237,153,73,6],["広島県",853,554,270,19],["山口県",401,234,136,22],["香川県",306,185,110,9],["徳島県",227,145,77,5],["愛媛県",530,323,199,7],["高知県",266,167,80,18],["福岡県",1977,1153,675,141],["佐賀県",298,174,102,19],["長崎県",401,216,159,22],["大分県",411,269,129,9],["熊本県",506,334,126,44],["宮崎県",250,152,79,18],["鹿児島県",323,208,104,7],["沖縄県",478,250,147,72]];
const SUM = PREF.reduce((a, x) => [a[0] + x[1], a[1] + x[2], a[2] + x[3], a[3] + x[4]], [0, 0, 0, 0]);
const n = (v: number) => v.toLocaleString("ja-JP");
const pctOf = (a: number, b: number) => `${((a / b) * 100).toFixed(1)}%`;
const top5 = [...PREF].sort((a, b) => b[1] - a[1]).slice(0, 5);
const partHigh = [...PREF].sort((a, b) => b[3] / b[1] - a[3] / a[1]).slice(0, 3);

const faqData = [
  {
    q: "ファルマスタッフの評判は良いですか、悪いですか？",
    a: "当サイトでは、出典を確認できない口コミの集計や傾向の要約は掲載していません。客観的に確認できる事実として、運営会社の株式会社メディカルリソースは厚生労働大臣の許可（有料職業紹介事業 13-ユ-010743）を受け、職業紹介優良事業者（第2004022(04)号）と医療分野の適正な有料職業紹介事業者（認定番号 01015(2)）の認定を受けています（2026年12月14日確認）。",
  },
  {
    q: "ファルマスタッフの利用に費用はかかりますか？",
    a: "求職者の費用はかかりません。公式FAQでは「すべてのサービスを無料でご利用いただくことができます」とし、紹介先から支払われる紹介手数料で運営していると説明しています。運営会社が公開している手数料の届出では、薬剤師・登録販売者の紹介手数料は求人者の負担で「理論年収の30～35％」とされています。",
  },
  {
    q: "ファルマスタッフの求人数はどのくらいですか？",
    a: `公式サイトのトップには「2026/12/14更新 現在 公開求人数 54,142 件」と表示されています。当サイトで47都道府県のページの件数を集計したところ合計も${n(SUM[0])}件で一致し、正社員${n(SUM[1])}件、パート・アルバイト${n(SUM[2])}件、派遣${n(SUM[3])}件でした。`,
  },
  {
    q: "ファルマスタッフで紹介された人の離職は多いですか？",
    a: "厚生労働省の人材サービス総合サイトに公表された令和6年度の実績では、無期雇用で就職した2,163人のうち、6か月以内に離職した人は247人でした（当サイトで計算すると約11.4%）。同じ掲載で職種別の離職率は「歯科医師、獣医師、薬剤師」が7.7%と公表されています。他社と同じ条件で比べた数値ではないため、目安としてご覧ください。",
  },
  {
    q: "ファルマスタッフは派遣でも働けますか？",
    a: "働けます。公式サイトの求人は正社員・契約社員・パート・アルバイト・派遣・紹介予定派遣で検索でき、運営会社は労働者派遣事業の許可（派 13-010770）も受けています。2026年12月14日時点の派遣の公開求人は1,135件で、福岡県141件、大阪府101件、兵庫県73件の順でした（当サイト集計）。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "ファルマスタッフ 公式サイト（公開求人数・満足度の注記）", url: "https://www.38-8931.com/" },
  { label: "ファルマスタッフ 会社概要（許可番号・拠点）", url: "https://www.38-8931.com/company/" },
  { label: "ファルマスタッフ 利用規約", url: "https://www.38-8931.com/kiyaku/" },
  { label: "ファルマスタッフ よくある質問（料金）", url: "https://www.38-8931.com/faq/jinzai-service/fee.php" },
  { label: "ファルマスタッフ よくある質問（情報の取り扱い）", url: "https://www.38-8931.com/faq/jinzai-service/leak.php" },
  { label: "メディカルリソース 職業安定法に基づく情報提供（手数料・返戻金）", url: "https://www.medical-res.co.jp/disclosure/syokuan" },
  { label: "メディカルリソース 労働者派遣事業の情報提供（本社）", url: "https://www.medical-res.co.jp/disclosure/headoffice/" },
  { label: "メディカルリソース 個人情報保護方針", url: "https://www.medical-res.co.jp/policy/" },
  { label: "厚生労働省 人材サービス総合サイト（13-ユ-010743 の事業所情報）", url: "https://jinzai.hellowork.mhlw.go.jp/" },
  { label: "職業紹介優良事業者 認定事業者（メディカルリソース）", url: "https://www.jesra.or.jp/yuryoshokai/certification/25/" },
  { label: "医療・介護・保育分野における適正な有料職業紹介事業者 認定事業者（メディカルリソース）", url: "https://www.jesra.or.jp/tekiseinintei/certifications/1899/" },
  { label: "優良派遣事業者 認定事業者の検索", url: "https://yuryohaken.info/certification/" },
  { label: "日本調剤 第45期 有価証券報告書（EDINET・S100W6B8）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100W6B8.pdf" },
  { label: "日本調剤 第46期 半期報告書（EDINET・S100X3D6）", url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100X3D6.pdf" },
  { label: "日本取引所グループ 上場廃止等の決定：日本調剤（2025年11月18日）", url: "https://www.jpx.co.jp/news/1023/20251118-12.html" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ name: "エージェント一覧", href: "/review/" }, { name: "ファルマスタッフの評判" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">{TITLE}</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "54,142件", l: "公開求人数（2026年12月14日更新）" },
              { v: "2,163人", l: "無期雇用の就職者（令和6年度・厚労省公表）" },
              { v: "3つ", l: "優良紹介・医療分野適正・優良派遣の認定" },
              { v: "無料", l: "求職者の利用料金" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            ファルマスタッフは、日本調剤グループの株式会社メディカルリソースが運営する<strong>薬剤師専門の転職・派遣サービス</strong>です。
            厚生労働省の人材サービス総合サイトには、令和6年度に無期雇用で2,163人が就職し、そのうち247人が6か月以内に離職したと公表されています。公開求人54,142件のうち{pctOf(SUM[1], SUM[0])}が正社員、{pctOf(SUM[2], SUM[0])}がパート・アルバイトです（当サイト集計）。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に、公式サイト・運営会社の情報公開・厚生労働省 人材サービス総合サイト・認定団体の一覧・EDINETの開示書類で確認した内容です。出典を確認できない口コミや体験談は掲載していません。
          </p>
        </div>

        <h2 id="reviews">ファルマスタッフの口コミ・評判の掲載について</h2>
        <p className="mb-10">
          インターネット上の口コミは投稿者や時期が確認できず、当サイトでは集計や要約をしていません。公式サイトには「転職相談満足度97.7%」と表示されていますが、注記によるとこれは自社調べ（2024年6月5日〜6月24日実施・転職相談サービスの利用者474名のうち有効回答262名・「満足」「やや満足」の割合）です。
          第三者が同じ条件で他社と比べた数値ではない点に注意してください。このページでは、公的機関に公表された実績と公式の規約から判断できる材料をまとめています。
        </p>

        <h2>ファルマスタッフの基本データ【{CHECKED}確認】</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr className="border-b border-gray-100"><th className={th}>運営会社</th><td className={td}>株式会社メディカルリソース（東京都港区芝5-33-11 田町タワー8階・2000年2月設立）。日本調剤株式会社の連結子会社</td></tr>
              <tr className="border-b border-gray-100"><th className={th}>許可番号</th><td className={td}>有料職業紹介事業 13-ユ-010743（許可受理日 平成14年6月1日・取扱職種 全職種・取扱地域 国内）／労働者派遣事業 派 13-010770</td></tr>
              <tr className="border-b border-gray-100"><th className={th}>対象</th><td className={td}>薬剤師（登録販売者は同社の別サービス「チアジョブ登販」、医師は「ドクタービジョン」）</td></tr>
              <tr className="border-b border-gray-100"><th className={th}>雇用形態</th><td className={td}>正社員・契約社員・パート・アルバイト・派遣・紹介予定派遣</td></tr>
              <tr className="border-b border-gray-100"><th className={th}>拠点</th><td className={td}>全国12拠点（札幌・東北・大宮・船橋・東京・横浜・名古屋・京都・大阪・神戸・広島・九州）</td></tr>
              <tr className="border-b border-gray-100"><th className={th}>料金</th><td className={td}>求職者は無料（紹介手数料は求人者が負担）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          ※ファルマスタッフ 会社概要・トップページ、厚生労働省 人材サービス総合サイト（{CHECKED}確認）。
        </p>

        <h2 id="placement">厚生労働省に公表された就職者数と6か月以内の離職者数</h2>
        <p>
          有料職業紹介事業者は、職業安定法第32条の16第3項に基づき、就職者数や、無期雇用で就職した人のうち6か月以内に離職した人の数を公表しています。メディカルリソースの全事業所（12件）の合計は次のとおりです。
        </p>
        <div className="overflow-x-auto mb-4 mt-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年度</th>
                <th className={thc}>就職者（4か月以上の有期＋無期）</th>
                <th className={thc}>うち無期雇用</th>
                <th className={thc}>無期のうち6か月以内の離職者</th>
                <th className="p-3 text-right rounded-tr-lg">割合（当サイト計算）</th>
              </tr>
            </thead>
            <tbody>
              {PLACEMENT.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className={thc}>{n(x.all)}人</td>
                  <td className={thc}>{n(x.perm)}人</td>
                  <td className={thc}>{n(x.quit)}人</td>
                  <td className={thc}>{pctOf(x.quit, x.perm)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※厚生労働省 人材サービス総合サイト（許可番号 13-ユ-010743・令和8年11月1日現在の掲載・{CHECKED}確認）。「割合」は離職者÷無期雇用の就職者で当サイトが計算した値です。このほかに離職したかどうか判明しなかった人が令和6年度に127人います。令和7年度は就職者2,922人（うち無期1,886人）で、離職者数は未掲載です。
        </p>
        <p className="mb-10">
          同じ掲載では、手数料の実績率（令和7年度）が「歯科医師、獣医師、薬剤師」で31.2%、職種別の離職率（令和6年度）が同じ区分で7.7%と公表されています。
          就職者数は令和5年度の3,917人をピークに、令和6年度3,438人、令和7年度2,922人と減っています。親会社の半期報告書（2025年11月）でも「主力の薬剤師派遣・紹介事業及び医師紹介事業の業績が前年同期を下回った」と説明されています。
        </p>

        <h2 id="jobs">公開求人54,142件の都道府県別・雇用形態別の内訳</h2>
        <p>
          公式サイトの47都道府県の求人一覧ページで、雇用形態ごとの件数を当サイトで集計しました（{CHECKED}取得）。合計は{n(SUM[0])}件で、トップページの公開求人数と一致しています。
          件数が多いのは{top5.map((x) => `${x[0]}（${n(x[1])}件）`).join("・")}で、上位5都府県で全体の{pctOf(top5.reduce((a, x) => a + x[1], 0), SUM[0])}を占めます。
        </p>
        <div className="overflow-x-auto mb-4 mt-4 max-h-[32rem] overflow-y-auto">
          <table className="w-full text-sm border-collapse">
            <thead className="sticky top-0">
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">都道府県</th>
                <th className={thc}>公開求人</th>
                <th className={thc}>正社員</th>
                <th className={thc}>パート・アルバイト</th>
                <th className="p-3 text-right rounded-tr-lg">派遣</th>
              </tr>
            </thead>
            <tbody>
              {PREF.map((x) => (
                <tr key={x[0]} className="border-b border-gray-100">
                  <td className="p-3">{x[0]}</td>
                  <td className={thc}>{n(x[1])}</td>
                  <td className={thc}>{n(x[2])}</td>
                  <td className={thc}>{n(x[3])}</td>
                  <td className={thc}>{n(x[4])}</td>
                </tr>
              ))}
              <tr className="bg-teal/5 font-bold text-navy">
                <td className="p-3">合計</td>
                <td className={thc}>{n(SUM[0])}</td>
                <td className={thc}>{n(SUM[1])}</td>
                <td className={thc}>{n(SUM[2])}</td>
                <td className={thc}>{n(SUM[3])}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※ファルマスタッフ 公式サイトの都道府県別・雇用形態別の求人一覧（{CHECKED}取得・当サイト集計）。このほか全国で契約社員309件、紹介予定派遣33件があります。雇用形態別の件数の合計（54,139件）は総数と3件異なります。求人は毎日更新されます。
        </p>
        <p className="mb-10">
          パート・アルバイトの割合が高いのは{partHigh.map((x) => `${x[0]}（${pctOf(x[3], x[1])}）`).join("・")}でした。派遣は全国で1,135件と全体の{pctOf(SUM[3], SUM[0])}で、福岡県（141件）・大阪府（101件）・兵庫県（73件）の順に多く、長野県・福井県は1件でした。
          業種別では調剤薬局が44,965件で大半を占め、病院・クリニックは4,078件、企業は625件です（公式サイトの全国の絞り込み件数）。
          薬剤師の転職サイトを選ぶときの確認項目は<Link href="/knowledge/yakuzaishi-tenshoku-site-erabikata/" className={link}>薬剤師の転職サイトの選び方</Link>にまとめています。
        </p>

        <h2 id="certification">認定制度での位置づけ</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">認定</th>
                <th className="p-3 text-left">認定番号</th>
                <th className="p-3 text-left rounded-tr-lg">期間・内容</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">職業紹介優良事業者</td><td className="p-3">第2004022(04)号</td><td className="p-3">2024年3月6日認定・有効期限2027年3月31日</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">医療分野における適正な有料職業紹介事業者</td><td className="p-3">01015(2)</td><td className="p-3">2025年2月4日更新・認定期限2028年2月29日。薬剤師の入職実績区分は直近3年度とも「Ⅰ：300名以上」</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">優良派遣事業者</td><td className="p-3">2414016(04)</td><td className="p-3">2024年度認定・有効期限2028年3月31日</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          ※各認定制度の認定事業者ページ（{CHECKED}確認）。認定は法令の遵守や情報公開などの基準を満たした事業者に与えられるもので、個々の担当者の対応を保証するものではありません。
        </p>

        <h2 id="terms">利用規約・手数料・個人情報の主な内容</h2>
        <ul className="mb-4 space-y-2">
          <li><strong>料金</strong>：公式FAQ「すべてのサービスを無料でご利用いただくことができます」。運営会社の情報公開では、手数料の負担者は求人者で、薬剤師・登録販売者の紹介手数料は「理論年収の30～35％」、入職後1か月以内の退職は80%を返戻する制度です。</li>
          <li><strong>利用規約</strong>：全12条（2025年9月1日改定）。第2条で個人情報は運営会社のプライバシーポリシーに基づいて扱うこと、第3条で禁止行為、第5条で免責（利用者が消費者契約法上の消費者に当たる場合は適用しない）、第9条でサービスの変更・終了の事前通知、第12条で東京地方裁判所または東京簡易裁判所を専属的管轄とすることを定めています。</li>
          <li><strong>応募先への情報</strong>：公式FAQでは、預かった個人情報を本人の承諾なく第三者に伝えることはないと説明しています。</li>
          <li><strong>退会</strong>：退会の手順は公式サイト・利用規約に記載が見つかりませんでした（{CHECKED}時点）。登録情報の削除・利用停止は、運営会社の個人情報保護方針にある請求窓口で手続きします。メールマガジンは配信メールの末尾から解除できます。</li>
        </ul>
        <p className="mb-10">
          登録フォームには、職業安定法の改正により、紹介で就職した人に対して就職後2年間は転職の勧奨（求人の紹介や転職の相談など）ができなくなった旨の説明があります。
          紹介手数料の届出の詳しい読み方は<Link href="/knowledge/yakuzaishi-tenshoku-site-erabikata/" className={link}>薬剤師の転職サイトの選び方</Link>で解説しています。
        </p>

        <h2 id="company">親会社・日本調剤の開示書類で見る事業の位置づけ</h2>
        <p className="mb-10">
          日本調剤の第45期 有価証券報告書（2025年3月期）では、メディカルリソースは「薬剤師を中心に医師・看護師などを含めた医療従事者を対象とした派遣・紹介事業を全国展開」する連結子会社と説明されています。
          医療従事者派遣・紹介事業の売上高は11,365百万円（セグメント間取引を含む・前期比13.8%増）、営業利益は937百万円でした。同じ報告書では、市場が「派遣から紹介へと大きく変化」しているとして、派遣事業から紹介事業へのシフトを進める方針が書かれています。
          なお、日本調剤は2025年12月19日に上場廃止となっており（日本取引所グループ）、以後の有価証券報告書は提出されていません。
        </p>

        <h2>ファルマスタッフが向いている人・他サービスと併用したい人</h2>
        <ul className="mb-10 space-y-2">
          <li><strong>向いている人</strong>：調剤薬局の求人を中心に探している薬剤師、正社員だけでなくパート・派遣も比べたい方（パート・アルバイト17,439件・派遣1,135件）。</li>
          <li><strong>併用を考えたい人</strong>：企業（製薬会社など）の求人を中心に探す方は、公開求人のうち企業が625件にとどまるため、企業求人を扱う他のサービスもあわせて確認すると比較しやすくなります。他の薬剤師向けサービスは<Link href="/review/nishima-pharma/" className={link}>にしまファーマの評判</Link>でも整理しています。</li>
        </ul>

        <h2>ファルマスタッフ よくある質問</h2>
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
          <li><Link href="/knowledge/yakuzaishi-tenshoku-site-erabikata/" className={link}>薬剤師の転職サイトの選び方</Link></li>
          <li><Link href="/review/nishima-pharma/" className={link}>にしまファーマの評判</Link></li>
          <li><Link href="/review/kangoroo/" className={link}>看護roo!転職の評判</Link></li>
          <li><Link href="/review/" className={link}>転職エージェントの評判一覧</Link></li>
        </ul>

        <h2>出典一覧</h2>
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
