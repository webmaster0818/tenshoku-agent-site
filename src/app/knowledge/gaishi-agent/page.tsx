import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/gaishi-agent/" },
  title: "外資系に強い転職エージェント6社を公式情報で比較｜許可番号・対象層・外資系の取引実績【2026年】",
  description:
    "外資系企業への転職を公式サイトで強みとして案内している転職エージェント6社を、許可番号・創業国・対象層・外資系の取引実績で比べています。経済産業省の外資系企業動向調査で、業種と母国籍の内訳も確認しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "外資系に強い転職エージェント6社を公式情報で比較",
    description: "許可番号・対象層・外資系の取引実績を各社の公式サイトで確認して比べています。",
  },
};

const CHECKED = "2026年11月29日";
const link = "text-teal font-bold hover:underline";

type Agent = {
  name: string;
  company: string;
  license: string;
  origin: string;
  target: string;
  quote: string;
  data: string;
  url: string;
  review?: string;
};

const agents: Agent[] = [
  {
    name: "JACリクルートメント",
    company: "株式会社 ジェイ エイ シー リクルートメント（東証プライム 2124）",
    license: "13-ユ-010227",
    origin: "日本（1988年設立・グループは12か国36拠点）",
    target: "管理職・エグゼクティブ・専門職のハイクラス転職",
    quote: "「外資系企業専門コンサルタントが転職をサポートします。」",
    data: "求人数約8万7,000件・下限年収600万円以上の求人約4万4,000件（2026年9月17日時点・非公開求人を含む）",
    url: "https://www.jac-recruitment.jp/market/multi-national-company/",
    review: "/review/jac/",
  },
  {
    name: "エンワールド・ジャパン",
    company: "エンワールド・ジャパン株式会社（エン株式会社の連結子会社）",
    license: "13-ユ-010605",
    origin: "日本（1999年設立）",
    target: "外資系企業・日系グローバル企業のミドルからエグゼクティブ層",
    quote: "「国内約3,200社ある主要外資系企業のうち87%以上との取引実績があります。」",
    data: "社員数292人（2025年4月現在）",
    url: "https://www.enworld.com/company/corporate-profile/",
  },
  {
    name: "ヘイズ・ジャパン",
    company: "ヘイズ・スペシャリスト・リクルートメント・ジャパン株式会社",
    license: "13-ユ-040495",
    origin: "英国（1968年創業・日本法人は2001年設立）",
    target: "外資系から大手日系企業までの専門職",
    quote: "「外資系から大手日系企業まで、幅広い業界・職種の豊富な求人を掲載中。」",
    data: "16か国155拠点・従業員8,100名以上（公式サイトの会社紹介）",
    url: "https://www.hays.co.jp/about-hays",
  },
  {
    name: "マイケル・ペイジ",
    company: "Michael Page International (Japan) K.K.",
    license: "13-ユ-040405",
    origin: "英国（1976年ロンドンで創業・東京オフィスは2001年設立）",
    target: "外資系企業のハイクラス求人（分野別に14チーム）",
    quote: "「大手から中小まで多岐にわたる外資系企業のお仕事をご紹介」",
    data: "世界34か国・100以上の拠点",
    url: "https://www.michaelpage.co.jp/gaishi",
  },
  {
    name: "ランスタッド",
    company: "ランスタッド株式会社",
    license: "13-ユ-010554",
    origin: "オランダ（親会社ランスタッド・エヌ・ヴィー・世界39の国と地域）",
    target: "年収600万円以上のハイクラス、英語人材、若手人材など",
    quote: "「外資系・グローバル企業などを中心に（中略）エグゼクティブの年収600万以上のハイクラス求人をご紹介。」",
    data: "厚生労働省 人材サービス総合サイトの就職者数は当サイトのランスタッドのページに掲載",
    url: "https://www.randstad.co.jp/",
    review: "/review/randstad/",
  },
  {
    name: "ロバート・ハーフ",
    company: "株式会社ロバートハーフジャパン",
    license: "公式サイトで確認できず",
    origin: "米国（1948年設立）",
    target: "外資系・日系グローバル企業への転職",
    quote: "「外資系・日系グローバル企業への転職をサポート」",
    data: "給与・福利厚生の交渉、無料のオンライン研修を案内",
    url: "https://www.roberthalf.com/jp/ja",
  },
];

// 経済産業省「第54回 外資系企業動向調査（令和2年調査・令和元年度実績）」表2-1（e-Stat）
const meti = { total: 2808, mfg: 489, nonMfg: 2319, na: 633, us: 607, asia: 822 };
const industries = [
  { k: "卸売業", n: 1096 },
  { k: "サービス業", n: 441 },
  { k: "情報通信業", n: 287 },
  { k: "小売業", n: 139 },
  { k: "金融・保険業", n: 130 },
];
const pct = (n: number) => ((n / meti.total) * 100).toFixed(1);

const faq = [
  {
    q: "外資系企業への転職はどの転職エージェントを使えばよいですか？",
    a: "外資系企業への転職を公式サイトで強みとして案内しているエージェントには、JACリクルートメント、エンワールド・ジャパン、ヘイズ・ジャパン、マイケル・ペイジ、ランスタッド、ロバート・ハーフなどがあります。求人数を重視する場合はJACリクルートメント（約8万7,000件・2026年9月17日時点）、外資系の取引実績を重視する場合はエンワールド・ジャパン（主要外資系企業約3,200社の87%以上と取引）が比較の起点になります。1社に絞らず、2〜3社を併用して紹介求人を比べる方法をおすすめします。",
  },
  {
    q: "外資系転職エージェントは無料で使えますか？",
    a: "JACリクルートメントは「転職を希望されている個人のお客様からは一切料金は頂きません」、エンワールド・ジャパンは「転職希望者の方は無料で当社のサービスをご利用いただけます」と公式サイトに記載しています。職業紹介の手数料は、原則として求人企業が負担します。",
  },
  {
    q: "外資系企業はどの業種に多いですか？",
    a: `経済産業省の外資系企業動向調査（令和2年調査）では、集計企業${meti.total.toLocaleString()}社のうち卸売業が1,096社（${pct(1096)}%）で最も多く、サービス業441社、情報通信業287社が続きます。母国籍はヨーロッパ系が1,197社（${pct(1197)}%）、アジア系が822社、北米系が633社です。`,
  },
  {
    q: "許可番号はどこで確認できますか？",
    a: "有料職業紹介事業の許可番号は、各社の会社概要や公式サイトのフッターに記載されています。厚生労働省の人材サービス総合サイトで許可番号を検索すると、就職者数や手数料も確認できます。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "JACリクルートメント 外資系企業の転職・トップページ・会社概要", url: "https://www.jacgroup.com/jp/about/corporate-outline.html" },
  { label: "エンワールド・ジャパン 会社概要", url: "https://www.enworld.com/company/corporate-profile/" },
  { label: "ヘイズ・ジャパン 会社紹介", url: "https://www.hays.co.jp/about-hays" },
  { label: "マイケル・ペイジ 外資系のハイクラス転職", url: "https://www.michaelpage.co.jp/gaishi" },
  { label: "ランスタッド 会社概要", url: "https://www.randstad.co.jp/about/outline/" },
  { label: "ロバート・ハーフ 公式サイト", url: "https://www.roberthalf.com/jp/ja" },
  { label: "e-Stat 経済産業省「第54回 外資系企業動向調査」表2 集計企業数", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000032102916" },
  { label: "e-Stat 経済産業省「第54回 外資系企業動向調査」表5 従業者数", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000032102919" },
  { label: "経済産業省「外資系企業動向調査」（令和2年調査をもって中止）", url: "https://www.meti.go.jp/statistics/tyo/gaisikei/index.html" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "外資系に強い転職エージェント" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            外資系に強い転職エージェント6社を公式情報で比較
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "6社", l: "公式サイトで外資系を強みとして案内" },
              { v: "5社", l: "許可番号を公式サイトで確認できた会社" },
              { v: `${meti.total.toLocaleString()}社`, l: "外資系企業動向調査の集計企業数（令和2年調査）" },
              { v: "51.0万人", l: "外資系企業の常時従業者数（同調査）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            外資系企業への転職を公式サイトで強みとして案内している転職エージェント6社について、<strong>許可番号・創業国・対象層・外資系に関する公式の記載</strong>を確認しました。
            求人数を重視する場合はJACリクルートメント（約8万7,000件）、外資系企業との取引の広さを重視する場合はエンワールド・ジャパン（主要外資系企業約3,200社の87%以上と取引）が比較の起点になります。
            英国系のヘイズ・ジャパンとマイケル・ペイジ、オランダ系のランスタッド、米国系のロバート・ハーフは、海外に本社を置く人材会社の日本法人です。
            掲載順は順位ではありません。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に各社の公式サイトで確認しています。求人数や条件は変わることがあるため、ご利用前に公式サイトにて最新情報をご確認ください。
          </p>
        </div>

        <h2>6社の比較表（公式サイトの記載）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">サービス</th>
                <th className="p-3 text-left">創業国</th>
                <th className="p-3 text-left">有料職業紹介の許可番号</th>
                <th className="p-3 text-left rounded-tr-lg">主な対象層</th>
              </tr>
            </thead>
            <tbody>
              {agents.map((a) => (
                <tr key={a.name} className="border-b border-gray-100 align-top">
                  <td className="p-3 font-bold text-navy whitespace-nowrap">{a.name}</td>
                  <td className="p-3">{a.origin}</td>
                  <td className="p-3 whitespace-nowrap">{a.license}</td>
                  <td className="p-3">{a.target}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mb-10">
          6社のうち5社は、会社概要やフッターに有料職業紹介事業の許可番号を記載していました（当サイト集計）。ロバート・ハーフは公式サイトで許可番号の記載を確認できなかったため、利用前に厚生労働省の人材サービス総合サイトで確認することをおすすめします。
          対象層は、6社とも管理職・専門職などのミドル〜ハイクラスが中心です。
        </p>

        <h2>各社の特徴</h2>
        <div className="space-y-4 mb-10">
          {agents.map((a) => (
            <div key={a.name} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-1">{a.name}</h3>
              <p className="text-xs text-text-muted mb-2">運営：{a.company}</p>
              <ul className="text-sm text-text-secondary leading-relaxed list-disc pl-5 space-y-1">
                <li>外資系に関する公式の記載：{a.quote}</li>
                <li>{a.data}</li>
              </ul>
              <p className="text-xs text-text-muted mt-2">
                出典：<a href={a.url} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">{a.name} 公式サイト</a>（{CHECKED}確認）
                {a.review && (
                  <>
                    ／当サイトの解説：<Link href={a.review} className="text-teal hover:underline">{a.name}の評判</Link>
                  </>
                )}
              </p>
            </div>
          ))}
        </div>

        <h2>外資系企業の業種と母国籍：経済産業省の調査</h2>
        <p>経済産業省の外資系企業動向調査（第54回・令和2年調査・令和元年度実績）で、集計企業の内訳は次のとおりです。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">業種</th>
                <th className="p-3 text-right">企業数</th>
                <th className="p-3 text-right rounded-tr-lg">構成比</th>
              </tr>
            </thead>
            <tbody>
              {industries.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right">{x.n.toLocaleString()}社</td>
                  <td className="p-3 text-right">{pct(x.n)}%</td>
                </tr>
              ))}
              <tr className="border-b border-gray-100"><td className="p-3">製造業（合計）</td><td className="p-3 text-right">{meti.mfg}社</td><td className="p-3 text-right">{pct(meti.mfg)}%</td></tr>
              <tr className="border-b border-gray-100 bg-teal/5 font-bold text-navy"><td className="p-3">全産業</td><td className="p-3 text-right">{meti.total.toLocaleString()}社</td><td className="p-3 text-right">100%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※出典：<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000032102916" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">e-Stat 外資系企業動向調査 表2</a>。構成比は当サイト計算です。同調査は令和2年調査をもって中止されており、これが最新の値です。{CHECKED}確認。
        </p>
        <p className="mb-10">
          母国籍別では、ヨーロッパ系が1,197社（{pct(1197)}%）、アジア系が{meti.asia}社（{pct(meti.asia)}%）、北米系が{meti.na}社（{pct(meti.na)}%・うちアメリカ{meti.us}社）です。本社所在地は東京都が1,829社（{pct(1829)}%）を占めます。
          常時従業者数は510,081人（回答2,518社）で、製造業185,383人、非製造業324,698人です（表5）。
          外資系企業の多くは卸売業（日本での販売拠点）や情報通信業で、東京に集中しているため、営業・マーケティング・IT職の求人が比較の中心になります。
        </p>

        <h2>外資系転職でエージェントを選ぶときの確認点</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "希望の業種・職種に専門チームがあるか", d: "マイケル・ペイジは分野別に14のチームを設けていると案内しています。面談の前に、希望する業種・職種を担当するチームやコンサルタントがいるかを確認すると、紹介求人の精度が上がります。" },
            { t: "英語力の要件と選考の進め方", d: "外資系の求人は、英文レジュメや英語面接が必要な場合があります。応募書類の作成や面接対策をどこまで支援するかを、各社に確認してください。" },
            { t: "日系エージェントと外資系エージェントを併用する", d: "創業国の異なるエージェントは、取引のある企業が異なる場合があります。2〜3社を併用し、紹介された求人を比べる方法は複数利用のコツのページで解説しています。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mb-10">
          ハイクラス全般のエージェントは<Link href="/type/high-class/" className={link}>ハイクラス向け転職エージェント</Link>、併用の方法は<Link href="/knowledge/multiple/" className={link}>複数利用・掛け持ちのコツ</Link>で解説しています。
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
          <li><Link href="/type/high-class/" className={link}>ハイクラス向け転職エージェント</Link></li>
          <li><Link href="/knowledge/toushi-ginkou-agent/" className={link}>投資銀行の転職エージェント（公開求人447件の募集企業の内訳）</Link></li>
          <li><Link href="/knowledge/freelance-agent/" className={link}>ITフリーランスエージェントの比較</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-consul/" className={link}>第二新卒でコンサルに転職できるか</Link></li>
          <li><Link href="/review/jac/" className={link}>JACリクルートメントの評判</Link></li>
          <li><Link href="/review/enworld/" className={link}>エンワールドの公開求人1,329件の内訳と厚労省の就職者数</Link></li>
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
