import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "マスメディアンの評判は？厚労省の就職者数・早期離職と公式サイトの表示で確認【2026年12月】",
  description:
    "マスメディアンの評判を、厚生労働省「人材サービス総合サイト」の就職者数・早期離職者数と公式サイトの表示で確認しました。令和7年度の就職者は993人です。手数料・返戻金の明示内容と、利用前に知っておきたい点も整理しています。",
  alternates: { canonical: "/review/massmedian/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "マスメディアンの評判は？厚労省の就職者数・早期離職で確認【2026年12月】",
    description: "厚生労働省に公開された就職者数・早期離職者数と、公式サイトの表示にもとづく注意点をまとめています。",
  },
};

const CHECKED = "2026年12月3日";

// 厚生労働省 人材サービス総合サイト（株式会社マスメディアン・許可番号13-ユ-040475・令和8年11月1日現在の表示・4事業所の合計）
const jinzai: { y: string; all: number; mu: number; quit: number | null; unk: number | null }[] = [
  { y: "令和2年度", all: 717, mu: 544, quit: 62, unk: 94 },
  { y: "令和3年度", all: 861, mu: 699, quit: 44, unk: 128 },
  { y: "令和4年度", all: 985, mu: 812, quit: 42, unk: 235 },
  { y: "令和5年度", all: 1068, mu: 869, quit: 45, unk: 528 },
  { y: "令和6年度", all: 1150, mu: 980, quit: 60, unk: 558 },
  { y: "令和7年度", all: 993, mu: 871, quit: null, unk: null },
];
const pct = (a: number, b: number) => `${((a / b) * 100).toFixed(1)}%`;

// 公式サイト 求人検索の表示件数（2026年12月3日・地域別。重複があり得るため合計しない）
const AREA = [
  { k: "関東", v: 4729 },
  { k: "関西", v: 627 },
  { k: "九州・沖縄", v: 308 },
  { k: "東海", v: 203 },
  { k: "北信越", v: 40 },
  { k: "中国・四国", v: 28 },
  { k: "北海道・東北", v: 9 },
];

const faqData = [
  {
    q: "マスメディアンの評判は良いですか、悪いですか？",
    a: "当サイトでは、出典を確認できない口コミの集計は掲載していません。客観的に確認できる数値として、厚生労働省の人材サービス総合サイトでは、株式会社マスメディアン（許可番号13-ユ-040475）の令和7年度の就職者が993人と公開されています。令和6年度に無期雇用で就職した980人のうち、6か月以内に離職した人は60人（6.1%・当サイト計算）ですが、離職したかどうかが判明しない人が558人いるため、この割合だけで定着の良さは判断できません。",
  },
  {
    q: "マスメディアンは無料で使えますか？",
    a: "無料です。公式サイトのよくある質問に「マスメディアンの転職支援サービスはすべて無料です」と記載されており、求人企業から受け取る紹介手数料で運営されていると説明しています。",
  },
  {
    q: "未経験でもクリエイター職を紹介してもらえますか？",
    a: "公式サイトのよくある質問では、未経験者向けの求人は営業職が中心で、未経験者向けのクリエイター求人は「取り扱いがございません」と記載されています。クリエイター職を希望する場合は、実務経験やポートフォリオが前提になります。",
  },
  {
    q: "フルリモートの求人はありますか？",
    a: "公式サイトのよくある質問では、フルリモートの求人は「ほとんどありません」と記載されています。勤務地は国内のみです。",
  },
  {
    q: "面談はどこで受けられますか？",
    a: "完全予約制で、土日や平日の夜も対応しており、Web・電話でも相談できると公式サイトに記載されています。所要時間は60〜90分程度で、クリエイター職・プランナー職を希望する場合はポートフォリオの持参を案内しています。拠点は東京・名古屋・大阪・福岡です。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const sources = [
  { label: "マスメディアン 公式サイト（トップ・フッターの表示）", url: "https://www.massmedian.co.jp/" },
  { label: "マスメディアン 会社案内", url: "https://www.massmedian.co.jp/company/" },
  { label: "マスメディアン サービス案内", url: "https://www.massmedian.co.jp/service/about/" },
  { label: "マスメディアン サービスの流れ", url: "https://www.massmedian.co.jp/service/flow/" },
  { label: "マスメディアン よくある質問", url: "https://www.massmedian.co.jp/faq/" },
  { label: "マスメディアン 求人検索", url: "https://www.massmedian.co.jp/search/" },
  { label: "マスメディアン 採用サイト 数字で見るマスメディアン", url: "https://recruit.massmedian.co.jp/aboutus/number.html" },
  { label: "株式会社宣伝会議 会社概要", url: "https://www.sendenkaigi.co.jp/company/outline" },
  { label: "国税庁 法人番号公表サイト（株式会社マスメディアン 1010401046276）", url: "https://www.houjin-bangou.nta.go.jp/henkorireki-johoto.html?selHouzinNo=1010401046276" },
  { label: "厚生労働省 人材サービス総合サイト（許可番号13-ユ-040475で検索）", url: "https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/GICB101010.do" },
];

const th = "bg-gray-50 text-left px-3 py-2 border-b w-36 whitespace-nowrap";
const td = "px-3 py-2 border-b";

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <Breadcrumb items={[{ name: "エージェント一覧", href: "/review/" }, { name: "マスメディアンの評判" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            マスメディアンの評判は？厚労省の就職者数・早期離職と公式サイトの表示で確認【2026年12月】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "993人", l: "厚労省に公開された就職者数（令和7年度・会社全体）" },
              { v: pct(60, 980), l: "無期雇用の6か月以内離職（令和6年度・当サイト計算）" },
              { v: "4,729件", l: "関東の求人検索の表示件数（2026年12月3日）" },
              { v: "37名", l: "国家資格を持つキャリアコンサルタント（2026年9月現在）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            マスメディアンは、広告・Web・マスコミ業界やマーケティング・クリエイティブ職種に特化した、株式会社宣伝会議のグループ会社が運営する転職エージェントです。
            厚生労働省の人材サービス総合サイトでは、<strong>令和7年度の就職者が993人</strong>と公開されており、令和2年度の717人から増えています（令和6年度は1,150人）。
            一方、無期雇用で就職した人のうち離職したかどうかが判明しない人が令和5・6年度は約6割あり、早期離職の割合は参考値として見る必要があります。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に公式サイト・厚生労働省・国税庁のサイトで確認した内容です。当サイトでは口コミ・数値の創作は行っていません。
          </p>
        </div>

        <h2>マスメディアンの基本データ【{CHECKED}確認】</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className={th}>運営会社</th><td className={td}>株式会社マスメディアン（2001年12月設立・資本金1億1,000万円・法人番号1010401046276）</td></tr>
              <tr><th className={th}>グループ</th><td className={td}>関連会社は株式会社宣伝会議。公式サイトでは「株式会社宣伝会議と構成するKAIGIグループの一員」と案内しています</td></tr>
              <tr><th className={th}>拠点</th><td className={td}>本社（東京都港区南青山）・関西支社（大阪市北区）・中部支社（名古屋市中村区）・九州支社（福岡市博多区）</td></tr>
              <tr><th className={th}>有料職業紹介事業</th><td className={td}>許可番号 13-ユ-040475（平成14年3月1日許可・労働者派遣事業 派13-040596）</td></tr>
              <tr><th className={th}>対象職種</th><td className={td}>インハウス・クリエイティブ・営業／プロデューサー・Web／デジタル・CM／映像・マーケティング・出版／新聞・テレビ（サービス案内の職種区分）</td></tr>
              <tr><th className={th}>求人数</th><td className={td}>全体の公開求人数の表示はなし。求人検索の表示は新着157件、クリエイティブ1,165件、Web・デジタル484件（2026年12月3日）</td></tr>
              <tr><th className={th}>面談</th><td className={td}>完全予約制・土日や平日夜も対応・Web・電話も可・60〜90分程度</td></tr>
              <tr><th className={th}>料金</th><td className={td}>求職者は無料（よくある質問）。手数料は求人企業が負担</td></tr>
              <tr><th className={th}>社員数</th><td className={td}>121名（2026年9月現在・採用サイトの表示）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          出典：マスメディアン公式サイト・採用サイト・株式会社宣伝会議 会社概要・国税庁 法人番号公表サイト・厚生労働省 人材サービス総合サイト。法人番号公表サイトでは、2026年3月31日に株式会社グレイスを吸収合併した記録があります。
        </p>

        <h2>厚生労働省に公開された就職者数と早期離職者数</h2>
        <p>
          有料職業紹介事業者は、職業安定法にもとづき、紹介により就職した人の数や、無期雇用で就職した人のうち6か月以内に離職した人の数を公開しています。株式会社マスメディアン（許可番号13-ユ-040475）の登録内容は次のとおりです（令和8年11月1日現在の表示）。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年度</th>
                <th className="p-3 text-right">就職者（4か月以上）</th>
                <th className="p-3 text-right">うち無期雇用</th>
                <th className="p-3 text-right">6か月以内の離職者</th>
                <th className="p-3 text-right">離職者の割合（当サイト計算）</th>
                <th className="p-3 text-right rounded-tr-lg">離職の有無が不明</th>
              </tr>
            </thead>
            <tbody>
              {jinzai.map((x) => (
                <tr key={x.y} className={`border-b border-gray-100 ${x.y === "令和7年度" ? "bg-teal/5 font-bold text-navy" : ""}`}>
                  <td className="p-3">{x.y}</td>
                  <td className="p-3 text-right">{x.all.toLocaleString("ja-JP")}人</td>
                  <td className="p-3 text-right">{x.mu.toLocaleString("ja-JP")}人</td>
                  <td className="p-3 text-right">{x.quit === null ? "－" : `${x.quit}人`}</td>
                  <td className="p-3 text-right">{x.quit === null ? "－" : pct(x.quit, x.mu)}</td>
                  <td className="p-3 text-right">{x.unk === null ? "－" : `${x.unk}人`}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※同じ許可番号の事業所は4件（本社・関西・中部・九州）あり、数値は「事業主に支社や支所がある場合、その合計」です。離職者の割合は「6か月以内の離職者 ÷ 無期雇用の就職者」で当サイトが計算した値です。令和7年度の離職者数は「-」と表示されています。
        </p>
        <p className="mb-10">
          就職者数は令和2年度の717人から令和6年度の1,150人まで増え、令和7年度は993人でした（当サイト計算で令和6年度比13.7%減）。無期雇用で就職した人のうち6か月以内に離職した人の割合は、令和3〜6年度は5.2%〜6.3%で推移しています。
          ただし、離職したかどうかが判明しない人は令和5年度{pct(528, 869)}・令和6年度{pct(558, 980)}と、無期雇用の就職者の半数を超えています（当サイト計算）。離職者の割合は判明した人だけの値で、実際の定着状況はこれより不確かです。
        </p>

        <h2>公式サイトの表示で確認しておきたい点</h2>
        <h3 className="font-bold text-navy mb-2">求人検索の地域別表示件数（2026年12月3日）</h3>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">地域</th>
                <th className="p-3 text-right rounded-tr-lg">表示件数</th>
              </tr>
            </thead>
            <tbody>
              {AREA.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right">{x.v.toLocaleString("ja-JP")}件</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※公式サイトの地域別検索ページの表示件数です。複数地域に掲載される求人があり得るため、合計は求人の総数になりません。</p>
        <p className="mb-4">
          関東の表示件数が4,729件で、関西（627件）の約7.5倍あります。北海道・東北は9件、中国・四国は28件で、地方での転職を考える場合は紹介できる求人が限られる可能性があります。
        </p>
        <p className="mb-4">
          転職支援の実績は、サービス案内では「6万人超の転職支援実績」、全ページ共通のフッターでは「9万件以上の転職支援実績」、採用サイトでは「利用者数 約41,000人」と、表示する場所によって異なる数値が使われています（{CHECKED}確認）。
          単位（人・件）や集計の範囲が異なる可能性があり、いずれも集計時点の記載は見当たりませんでした。トップページの「求人数・転職支援実績No.1クラス」という表示についても、根拠の数値は確認できませんでした。
        </p>
        <p className="text-xs text-text-muted mb-10">※いずれも同社の表示にもとづくもので、当サイトが独自に評価した数値ではありません。</p>

        <h2>手数料と返戻金：厚生労働省のサイトに明示された内容</h2>
        <p className="mb-10">
          人材サービス総合サイトに掲載された「取扱職種の範囲等の明示」（2026年8月1日付）では、求職者からは手数料を受け取らず、求人企業からは就職後1年間に支払われる賃金の100%（税抜）を上限とする成功報酬を受け取るとしています。
          令和7年度の手数料の実績率は、デザイナー40.0%、営業の職業39.1%、総務・人事・企画事務の職業38.6%などです。
          入社した人が本人の責による理由で早期に離職した場合、求人企業に入社日から30日以内は80%、90日以内は50%を返す返戻金制度があります（求人企業との契約で異なる取決めをする場合あり）。これは求人企業との取り決めで、求職者の負担はありません。
        </p>

        <h2>マスメディアンが向いている人・他のサービスが合う人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">向いている人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>広告・Web・マスコミ業界やマーケティング・クリエイティブ職で経験がある方</li>
              <li>首都圏・関西・東海・福岡で転職先を探す方</li>
              <li>土日や平日夜にWeb・電話で相談したい方</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">他のサービスが合う人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>Web・ゲームのクリエイター職で比べたい方 →<Link href="/review/mynavi-creator/" className="text-teal underline">マイナビクリエイター</Link>・<Link href="/review/highfive/" className="text-teal underline">HIGH-FIVE</Link></li>
              <li>マーケティング職で比べたい方 →<Link href="/review/digireka/" className="text-teal underline">デジレカ</Link>・<Link href="/review/be-marketer-career/" className="text-teal underline">Be Marketer Career</Link></li>
              <li>未経験からクリエイター職を目指す方 →<Link href="/type/inexperienced/" className="text-teal underline">未経験向けの転職エージェント</Link></li>
            </ul>
          </div>
        </div>

        <h2>マスメディアン よくある質問</h2>
        <div className="mb-10">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <h2>まとめ</h2>
        <p className="mb-10">
          マスメディアンは、宣伝会議のグループ会社が運営する、マーケティング・クリエイティブ職種に特化した転職エージェントです。厚生労働省に公開された就職者は令和7年度に993人で、令和2年度より増えています。
          早期離職の割合は判明しない人が多いため参考値にとどめ、求人が関東に集中している点や、未経験向けのクリエイター求人を扱っていない点を踏まえて、他の専門エージェントとも比べることをおすすめします。
        </p>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/review/mynavi-creator/" className="text-teal font-bold hover:underline">マイナビクリエイターの評判</Link></li>
          <li><Link href="/review/digireka/" className="text-teal font-bold hover:underline">デジレカの評判</Link></li>
          <li><Link href="/review/pasona-career/" className="text-teal font-bold hover:underline">パソナキャリアの評判（厚労省の就職者数で確認）</Link></li>
          <li><Link href="/knowledge/agent-urajijo/" className="text-teal font-bold hover:underline">転職エージェントの裏事情（手数料と規制）</Link></li>
          <li><Link href="/knowledge/houmon-eigyo-kotsu/" className="text-teal font-bold hover:underline">訪問営業のコツ</Link></li>
          <li><Link href="/knowledge/it-kigyo-miwakekata/" className="text-teal font-bold hover:underline">入ってはいけないIT企業の見分け方</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも{CHECKED}に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="nofollow noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
