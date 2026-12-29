import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/bizhou-kentei-tenshoku/" },
  title: "ビジネス実務法務検定は転職に役立つ？2級受験者のうち法務部門は14.4%【東京商工会議所の公表データ】",
  description:
    "ビジネス実務法務検定の受験者の職種・業種・年齢の内訳と、2025〜2026年度の試験回別の合格率を東京商工会議所の公表データで整理しました（2026年12月30日確認）。2級の受験者は法務部門14.4%に対し事務・営業が38.9%です。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ビジネス実務法務検定は転職に役立つ？受験者の職種・合格率を公表データで確認",
    description: "東京商工会議所の公表データで、ビジ法の受験者の職種・業種・年齢と試験回別の合格率を整理しています。",
  },
};

const CHECKED = "2026年12月30日";
const link = "text-teal font-bold hover:underline";
const thc = "p-3 text-right";
const DATA_URL = "https://kentei.tokyo-cci.or.jp/houmu/about/data.html";
const EXAM_URL = "https://kentei.tokyo-cci.or.jp/houmu/exam-info/";
const DANTAI_URL = "https://kentei.tokyo-cci.or.jp/houmu/dantai/";
const MF_FAQ = "https://recruit.mitsuifudosan.co.jp/career/recruit/faq.html";

// 東京商工会議所 データページの図「受験者の職種」（2級・3級）
const JOBS = [
  { k: "事務部門", g2: 20.6, g3: 18.7 },
  { k: "営業・販売部門", g2: 18.3, g3: 32.6 },
  { k: "総務・人事部門", g2: 15.3, g3: 10.4 },
  { k: "法務部門", g2: 14.4, g3: 6.0 },
  { k: "経営・企画部門", g2: 7.6, g3: 5.3 },
  { k: "財務・会計部門", g2: 6.1, g3: 4.1 },
  { k: "システム部門", g2: 3.7, g3: 5.4 },
  { k: "その他職種", g2: 14.0, g3: 17.5 },
];

// 同「受験者の業種」
const INDUSTRIES = [
  { k: "建設業", g2: "18.2%", g3: "8.0%" },
  { k: "金融・保険業", g2: "14.1%", g3: "13.0%" },
  { k: "情報通信・ソフトウェア", g2: "13.3%", g3: "13.0%" },
  { k: "製造業", g2: "12.8%", g3: "13.6%" },
  { k: "サービス業", g2: "9.9%", g3: "10.1%" },
  { k: "卸売業", g2: "4.5%", g3: "11.6%" },
  { k: "不動産業", g2: "4.1%", g3: "4.0%" },
  { k: "公務員・団体", g2: "3.0%", g3: "1.9%" },
  { k: "小売業", g2: "2.9%", g3: "3.7%" },
  { k: "学生", g2: "2.8%", g3: "6.0%" },
  { k: "運輸業", g2: "2.4%", g3: "3.8%" },
  { k: "その他", g2: "12.0%", g3: "11.3%" },
];

// 同「受験者の年齢」
const AGES = [
  { k: "10代", g2: "0.3%", g3: "3.0%" },
  { k: "20代", g2: "28.5%", g3: "37.1%" },
  { k: "30代", g2: "27.9%", g3: "25.5%" },
  { k: "40代", g2: "25.1%", g3: "21.4%" },
  { k: "50代", g2: "16.2%", g3: "11.9%" },
  { k: "60代", g2: "1.9%", g3: "1.1%" },
  { k: "70代以上", g2: "0.1%", g3: "記載なし" },
];

// 同「試験結果（全国分）」
const RESULTS = [
  { r: "2025年度 第57回", g: "2級", a: "6,687", b: "5,729", c: "2,027", p: "35.4%" },
  { r: "2025年度 第57回", g: "3級", a: "10,518", b: "9,467", c: "5,454", p: "57.6%" },
  { r: "2025年度 第58回", g: "1級", a: "662", b: "521", c: "48", p: "9.2%" },
  { r: "2025年度 第58回", g: "2級", a: "8,337", b: "7,050", c: "3,053", p: "43.3%" },
  { r: "2025年度 第58回", g: "3級", a: "11,310", b: "10,185", c: "3,898", p: "38.3%" },
  { r: "2026年度 第59回", g: "2級", a: "7,325", b: "6,183", c: "2,201", p: "35.6%" },
  { r: "2026年度 第59回", g: "3級", a: "10,956", b: "9,840", c: "5,602", p: "56.9%" },
  { r: "2026年度 第60回", g: "2級", a: "9,082", b: "7,788", c: "3,291", p: "42.3%" },
  { r: "2026年度 第60回", g: "3級", a: "11,017", b: "9,833", c: "6,520", p: "66.3%" },
];

const faqData = [
  {
    q: "ビジネス実務法務検定は転職に有利ですか？",
    a: "東京商工会議所は、取得が転職の結果にどう影響したかの統計を公表していないため、有利になるとは一概に言えません。公表データでは、2級の受験者の職種は事務部門20.6%・営業・販売部門18.3%・総務・人事部門15.3%・法務部門14.4%で、法務職以外の方が多く受けている検定です。応募の必須条件にするか、歓迎条件として見るかは求人ごとに異なります。",
  },
  {
    q: "転職のために取るなら何級がよいですか？",
    a: "公式の基準では、3級は「ビジネスパーソンとして最低限知っているべき法律実務基礎知識」、2級は「弁護士などの外部専門家に対する相談といった一定の対応ができる」水準です。2級は3級を受けずに受験できます。法務・総務など管理部門の求人で知識を示したい場合は2級、営業職などで基礎知識を示したい場合は3級が目安です。",
  },
  {
    q: "ビジネス実務法務検定2級の合格率はどのくらいですか？",
    a: "実受験者に対する合格率は、2025年度が第57回35.4%・第58回43.3%、2026年度が第59回35.6%・第60回42.3%でした。2026年度の合計は39.3%です（東京商工会議所 公表データ）。",
  },
  {
    q: "受験料と試験の方式を教えてください。",
    a: "2・3級は自宅などのパソコンで受けるIBT方式と、テストセンターで受けるCBT方式があります。受験料（税込）は2級7,700円・3級5,500円で、CBT方式は別にCBT利用料2,200円がかかります。1級は9,900円＋CBT利用料2,200円で、全国統一日の論述式です。受験資格の制限はありません。",
  },
  {
    q: "企業が社員に取得を求めている例はありますか？",
    a: "三井不動産の中途採用FAQでは、応募に必要な公的資格はないとしたうえで、社員が全社レベルで取得すべき資格の一つに「ビジネス実務法務3級」以上を挙げています。同社は資格の取得を昇給・昇格の条件にしていないとも記載しています（2026年12月30日確認）。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
};

const sources = [
  { label: "東京商工会議所 ビジネス実務法務検定試験 データ（試験結果・受験者の業種・職種・年齢）", url: DATA_URL },
  { label: "東京商工会議所 ビジネス実務法務検定試験 試験要項", url: EXAM_URL },
  { label: "東京商工会議所 ビジネス実務法務検定試験 団体申込とは", url: DANTAI_URL },
  { label: "三井不動産 キャリア採用 よくある質問", url: MF_FAQ },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "ビジネス実務法務検定と転職" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ビジネス実務法務検定は転職に役立つ？2級受験者のうち法務部門は14.4%【東京商工会議所の公表データ】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "14.4%", l: "2級受験者に占める法務部門" },
              { v: "38.9%", l: "2級受験者に占める事務部門と営業・販売部門の合計" },
              { v: "39.3%", l: "2級の合格率（2026年度合計）" },
              { v: "7,700円", l: "2級の受験料（IBT方式・税込）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            ビジネス実務法務検定（ビジ法）が転職でどう評価されるかを示す公的な統計はありません。当サイトでは、実施団体の東京商工会議所が公表している受験者の内訳と合格率を整理しました。
            2級の受験者は<strong>法務部門が14.4%で、事務部門20.6%・営業・販売部門18.3%・総務・人事部門15.3%</strong>のほうが多く、法務職への転職に限らず、管理部門や営業の実務知識として受けられている検定です。
            応募の必須条件とする求人は多くないため、取得は「歓迎条件」や入社後の業務への備えとして考えるのが目安です。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に東京商工会議所の検定サイトと企業の採用ページで確認した内容です。受験者の内訳は公式の図（対象年度の記載なし）を当サイトで読み取り、各級の合計が100.0%になることを確認しています。口コミや合格者の体験談は掲載していません。
          </p>
        </div>

        <h2>受験者の職種：2級は管理部門、3級は営業・販売部門が多い</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職種</th>
                <th className={thc}>2級</th>
                <th className={thc}>3級</th>
                <th className="p-3 text-right rounded-tr-lg">差（2級−3級）</th>
              </tr>
            </thead>
            <tbody>
              {JOBS.map((j) => (
                <tr key={j.k} className={`border-b border-gray-100 ${j.k === "法務部門" ? "bg-teal/5 font-bold text-navy" : ""}`}>
                  <td className="p-3">{j.k}</td>
                  <td className={thc}>{j.g2.toFixed(1)}%</td>
                  <td className={thc}>{j.g3.toFixed(1)}%</td>
                  <td className={thc}>{(j.g2 - j.g3 > 0 ? "+" : "") + (j.g2 - j.g3).toFixed(1)}pt</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※東京商工会議所 ビジネス実務法務検定試験 データ「受験者の職種」の図（{CHECKED}確認）。差は当サイトで計算しました。
        </p>
        <p className="mb-10">
          3級では営業・販売部門が32.6%で最も多く、2級になると総務・人事部門（+4.9pt）と法務部門（+8.4pt）の割合が上がります。2級の受験者のうち、法務・総務・人事・経営企画・財務会計の管理部門は合計43.4%です。
          法務部門への転職を考える場合、2級は同じ部門の実務担当者も受けている水準と言えます。法務の求人を扱う転職エージェントの求人数は<Link href="/knowledge/houmu-agent/" className={link}>法務の転職エージェント</Link>で比較しています。
        </p>

        <h2>受験者の業種と年齢</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">業種</th>
                <th className={thc}>2級</th>
                <th className="p-3 text-right rounded-tr-lg">3級</th>
              </tr>
            </thead>
            <tbody>
              {INDUSTRIES.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className={thc}>{x.g2}</td>
                  <td className={thc}>{x.g3}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">年齢</th>
                <th className={thc}>2級</th>
                <th className="p-3 text-right rounded-tr-lg">3級</th>
              </tr>
            </thead>
            <tbody>
              {AGES.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className={thc}>{x.g2}</td>
                  <td className={thc}>{x.g3}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※東京商工会議所 ビジネス実務法務検定試験 データ「受験者の業種」「受験者の年齢」の図（{CHECKED}確認）。3級の図には70代以上の区分がありません。
        </p>
        <p className="mb-10">
          2級の受験者は建設業が18.2%で最も多く、3級（8.0%）の2倍以上です。年齢は2級・3級とも20代が最も多く、2級では20〜40代が合計81.5%を占めます。3級は10代・20代の合計が40.1%で、学生（6.0%）や入社後間もない方の受験も多い構成です。
          30代・40代で管理部門へ移りたい方の転職の進め方は<Link href="/age/30s/" className={link}>30代の転職</Link>もご覧ください。
        </p>

        <h2>試験回別の合格率（2025〜2026年度）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">試験回</th>
                <th className="p-3 text-left">級</th>
                <th className={thc}>受験者数</th>
                <th className={thc}>実受験者数</th>
                <th className={thc}>合格者数</th>
                <th className="p-3 text-right rounded-tr-lg">合格率</th>
              </tr>
            </thead>
            <tbody>
              {RESULTS.map((x) => (
                <tr key={x.r + x.g} className="border-b border-gray-100">
                  <td className="p-3 whitespace-nowrap">{x.r}</td>
                  <td className="p-3">{x.g}</td>
                  <td className={thc}>{x.a}人</td>
                  <td className={thc}>{x.b}人</td>
                  <td className={thc}>{x.c}人</td>
                  <td className={thc}>{x.p}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※東京商工会議所 ビジネス実務法務検定試験 データ「試験結果（全国分）」（{CHECKED}確認）。合格率は実受験者数に対する割合です。2026年12月6日実施の1級の結果発表は2027年3月10日の予定です。
        </p>
        <p className="mb-10">
          2級の合格率は4回とも35〜44%の範囲でした。3級は回によって差が大きく、2025年度第58回は38.3%、2026年度第60回は66.3%です。2・3級はどちらも100点満点で70点以上が合格です。
          なお、受験者数から実受験者数を引いた欠席は、2026年度の2級で2,436人（受験者の約14.8%）でした。
        </p>

        <h2>各級の水準・受験料・試験方式</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">級（合格者の称号）</th>
                <th className="p-3 text-left">公式の基準（要約）</th>
                <th className="p-3 text-left">方式・時間</th>
                <th className="p-3 text-right rounded-tr-lg">受験料（税込）</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">3級（ビジネス法務リーダー）</td><td className="p-3">業務上理解しておくべき基礎的法律知識を有し、問題点の発見ができる</td><td className="p-3">IBT・CBT／多肢選択式90分</td><td className={thc}>5,500円（CBTは+2,200円）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">2級（ビジネス法務エキスパート）</td><td className="p-3">弁護士などの外部専門家への相談といった一定の対応ができる</td><td className="p-3">IBT・CBT／多肢選択式90分</td><td className={thc}>7,700円（CBTは+2,200円）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">1級（ビジネス法務エグゼクティブ）</td><td className="p-3">多面的な観点から高度な判断・対応ができる</td><td className="p-3">CBT統一試験／論述式90分×2</td><td className={thc}>9,900円＋2,200円</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※東京商工会議所 試験要項（{CHECKED}確認）。受験資格の制限はなく、2級から受けることや2・3級の併願も可能です。
        </p>
        <p className="mb-10">
          2027年度の2・3級は、第61回が試験期間2027年6月17日〜7月5日（申込5月14日〜25日）、第62回が10月21日〜11月8日（申込9月15日〜28日）の予定です。1級は2027年12月5日の統一試験です。
          IBT方式は自宅などのパソコンで受験でき、本人確認書類とカメラ・マイクが必要です。在職中に転職の準備として受ける場合は、申込期間を先に確認してください。
        </p>

        <h2>企業は検定をどう扱っているか（公式に確認できた例）</h2>
        <p className="mb-4">
          <Link href="/company/mitsui-fudosan/" className={link}>三井不動産</Link>の中途採用のよくある質問では、「応募に際し必要な公的資格などは一切ありません」としたうえで、社員が全社レベルで取得すべき資格として宅地建物取引士・日商簿記3級以上・<strong>ビジネス実務法務3級以上</strong>・ITパスポート・TOEIC730点以上を挙げています。
          同社は、資格の取得を昇給・昇格の条件にすることや、保有資格をポイント化して給与に反映することは行っていないと記載しています（{CHECKED}確認）。
        </p>
        <p className="mb-4">
          東京商工会議所の団体申込のページでは、企業での活用のイメージとして「新入社員に業務上必要な法律の基礎知識を習得させる」「契約書を締結する機会の多い営業職に受験を推奨」「全管理職に受験を必須化」などが挙げられています。これは活用の例示で、導入企業の数は公表されていません。
        </p>
        <p className="mb-10">
          このように、ビジ法は応募の時点で必須とされるより、入社後に取得を求められたり、業務の基礎知識として推奨されたりする例が確認できます。応募先の求人票で、必須条件と歓迎条件のどちらに書かれているかを確認するのが確実です。
          簿記と組み合わせて経理・管理部門を目指す場合は<Link href="/knowledge/boki1-tenshoku/" className={link}>簿記1級と転職</Link>もご覧ください。
        </p>

        <h2>よくある質問</h2>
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
          <li><Link href="/knowledge/houmu-agent/" className={link}>法務の転職エージェント</Link></li>
          <li><Link href="/review/beet-agent/" className={link}>BEET-AGENT（管理部門特化）はどんな転職エージェント？</Link></li>
          <li><Link href="/knowledge/boki1-tenshoku/" className={link}>簿記1級と転職</Link></li>
          <li><Link href="/company/mitsui-fudosan/" className={link}>三井不動産への転職</Link></li>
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
