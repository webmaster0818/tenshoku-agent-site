import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/review/bizlink/" },
  title: "ビズリンク（Bizlinkフリーランス）はどんなエージェント？公開案件4,347件のリモート比率と単価帯【2026年12月】",
  description:
    "ITフリーランス向けの「Bizlinkフリーランス」の公開案件4,347件を、公式サイトの絞り込み件数で集計しました。リモート可67.0%、週3〜4日の案件3.0%、120万円以上の案件234件など、公式の「リモート80%以上（2022年12月時点）」との違いも確認できます。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ビズリンク（Bizlinkフリーランス）の公開案件4,347件を集計",
    description: "公式の絞り込み件数から、リモート比率・稼働日数・単価帯・職種の内訳を確認しています。",
  },
};

const CHECKED = "2026年12月29日";
const TOTAL = 4347;
const link = "text-teal font-bold hover:underline";
const pct = (n: number) => `${((n / TOTAL) * 100).toFixed(1)}%`;

function Table({ head, rows, align }: { head: string[]; rows: ReactNode[][]; align: string }) {
  const c = (i: number) => (align[i] === "r" ? " text-right whitespace-nowrap" : " text-left");
  return (
    <div className="overflow-x-auto mb-4">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-navy text-white">
            {head.map((h, i) => (
              <th key={h} className={`p-3${c(i)}${i === 0 ? " rounded-tl-lg min-w-[8rem]" : ""}${i === head.length - 1 ? " rounded-tr-lg" : ""}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, j) => (
            <tr key={j} className="border-b border-gray-100">
              {r.map((x, i) => (
                <td key={i} className={`p-3${c(i)}${i === 0 ? " font-bold text-navy" : ""}`}>{x}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// freelance.bizlink.io の各絞り込みページに表示された「該当N件」（2026年12月29日に当サイトで取得）
const APPEALS: [string, number][] = [
  ["リモート可能", 2912],
  ["面接一回", 2451],
  ["長期案件", 2264],
  ["フルリモート", 1518],
  ["急募案件", 1500],
  ["10時以降出社", 1287],
  ["即日入場可能案件", 883],
  ["外国籍可能", 588],
  ["私服OK", 248],
  ["週3,4日", 129],
  ["週2日以内", 31],
  ["スポット案件", 8],
  ["時短勤務", 5],
];

const PAY: [string, number][] = [
  ["5〜20万円", 3695],
  ["20〜40万円", 3694],
  ["40〜60万円", 3720],
  ["60〜80万円", 3730],
  ["80〜100万円", 2409],
  ["100〜120万円", 1040],
  ["120万円以上", 234],
];

const POSITIONS: [string, number][] = [
  ["バックエンドエンジニア", 1972],
  ["フロントエンドエンジニア", 597],
  ["プロジェクトマネージャー", 360],
  ["モバイルアプリエンジニア", 310],
  ["PMO", 231],
  ["デザイナー・クリエイター", 130],
  ["ITコンサルタント", 104],
  ["インフラエンジニア", 84],
  ["プロデューサー/ディレクター", 71],
  ["組込系エンジニア", 34],
  ["カスタマーサポート", 1],
  ["ブリッジSE", 0],
];

const faq = [
  { q: "ビズリンクの評判はどうですか？", a: "当サイトでは、出典を確認できない口コミや評価点は掲載していません。公式サイトには利用者の声が3件掲載されていますが、運営会社が選んで載せたものです。当サイトでは公開案件の件数を絞り込み条件ごとに集計し、リモート可能の案件が4,347件中2,912件（67.0%）であることなどを確認しました。" },
  { q: "報道されている事件の「ビズリンク」と同じ会社ですか？", a: "株式会社ビズリンク（東京都品川区）は、2025年11月12日付のお知らせで、報道されている事件および当該企業とは一切関係がなく、他社の同名企業に関する報道であると説明しています。" },
  { q: "運営会社はどこですか？", a: "株式会社ビズリンク（2015年4月1日設立・資本金1億円・東京都品川区東五反田）です。会社概要には、労働者派遣事業許可（派13-318150）と有料職業紹介事業許可（13-ユ-318037）の番号が記載されています。" },
  { q: "週3日や週2日の案件はありますか？", a: "公式サイトの絞り込みでは、週3,4日の案件が129件（3.0%）、週2日以内の案件が31件（0.7%）でした（2026年12月29日時点）。公開案件の多くは週5日の稼働を前提としています。" },
  { q: "利用料はかかりますか？", a: "公式サイトには「ご利用は全て無料」と記載されています。登録後はカウンセリング、クライアントとの面談を経て仕事開始という流れです。" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "Bizlinkフリーランス トップページ（実績値の注記・お仕事開始までの流れ）", url: "https://freelance.bizlink.io/" },
  { label: "Bizlinkフリーランス 案件一覧（該当件数）", url: "https://freelance.bizlink.io/jobs" },
  { label: "Bizlinkフリーランス こだわり条件別の案件一覧（例：リモート可能）", url: "https://freelance.bizlink.io/jobs/appeal_cate/remote" },
  { label: "Bizlinkフリーランス 単価別の案件一覧（例：120万円以上）", url: "https://freelance.bizlink.io/jobs/payment_cate/120over" },
  { label: "Bizlinkフリーランス 職種別の案件一覧（例：バックエンドエンジニア）", url: "https://freelance.bizlink.io/jobs/position_cate/backend" },
  { label: "株式会社ビズリンク 会社概要（設立・資本金・事業許可番号）", url: "https://bizlink.io/about" },
  { label: "株式会社ビズリンク お知らせ「報道されている事件について」（2025年11月12日）", url: "https://bizlink.io/news/2025-11-12--2d31f20f" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "転職サービス解説", href: "/review/" }, { name: "ビズリンク（Bizlinkフリーランス）" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">ビズリンク（Bizlinkフリーランス）はどんなエージェント？公開案件4,347件のリモート比率と単価帯を集計</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "4,347件", l: "公開案件（案件一覧の該当件数）" },
              { v: pct(2912), l: "リモート可能の案件（2,912件）" },
              { v: pct(1518), l: "フルリモートの案件（1,518件）" },
              { v: pct(129 + 31), l: "週4日以下の案件（160件）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">Bizlinkフリーランスは、株式会社ビズリンク（東京都品川区）が運営する<strong>ITフリーランスエンジニア向けの案件紹介サービス</strong>です。公開案件は<strong>4,347件</strong>で、そのうち<strong>リモート可能が67.0%</strong>、<strong>フルリモートが34.9%</strong>でした。公式トップの「リモート案件80%以上」は<strong>2022年12月時点</strong>の値で、現在の絞り込み件数とは一致しません。<strong>週3,4日の案件は3.0%</strong>にとどまり、週5日の稼働を前提とした案件が中心です。</p>
          <p className="text-xs text-text-muted mt-3">公式サイトの絞り込み件数を{CHECKED}に取得し、割合は当サイトで計算しました。出典を確認できない口コミ・評価点は掲載していません。</p>
        </div>

        <h2>ビズリンクの基本データ</h2>
        <Table
          head={["項目", "内容"]}
          align="ll"
          rows={[
            ["運営会社", "株式会社ビズリンク（2015年4月1日設立・資本金1億円・東京都品川区東五反田2-3-5 五反田中央ビル8F）"],
            ["従業員数", "70名（2025年4月1日時点・会社概要）"],
            ["事業許可番号", "労働者派遣事業許可 派13-318150／有料職業紹介事業許可 13-ユ-318037"],
            ["対象", "ITフリーランスエンジニア（業務委託の案件紹介）"],
            ["利用料", "無料（公式トップの記載）"],
            ["流れ", "登録 → カウンセリング → クライアントと面談 → 仕事開始（公式トップの記載）"],
            ["グループの他サービス", "Bizlinkプロシェアリング（ビジネス職の業務委託）、Bizlinkキャリア（IT・ビジネス人材の転職支援）、Axel Agent（AI人材の業務委託・副業・転職支援）など"],
          ]}
        />
        <p className="text-xs text-text-muted mb-10">※株式会社ビズリンク 会社概要・Bizlinkフリーランス公式サイト（{CHECKED}確認）。代表者は代表取締役 姜大成氏で、2015年に株式会社Growtherとして創業し、2019年に社名を株式会社ビズリンクへ変更したと記載されています。</p>

        <h2>公式トップの実績値と現在の案件数</h2>
        <p className="mb-4">公式トップに掲げられた3つの数字には、いずれも「2022年12月時点」の注記があります。現在の絞り込み件数と並べると次のとおりです。</p>
        <Table
          head={["公式の表示", "注記", `当サイトの集計（${CHECKED}）`]}
          align="lll"
          rows={[
            ["平均年収 約950万", "2022年12月時点の週5稼働者支払報酬額（税込）の平均額", "公開案件からは算出できません（単価は案件ごとに幅があるため）"],
            ["リモート案件 80%以上", "2022年12月時点の総案件におけるリモート割合", `リモート可能 2,912件（${pct(2912)}）・うちフルリモート 1,518件（${pct(1518)}）`],
            ["案件 約5000件以上", "2022年12月時点の総案件数", "案件一覧の該当件数 4,347件"],
          ]}
        />
        <p className="mb-10">
          公式の数字は4年前の時点のもので、現在の公開案件ではリモート可能の割合は約3分の2です。案件数の「約5000件以上」には非公開の案件が含まれる可能性もありますが、公開されている一覧の件数は4,347件でした。登録前に条件を比べる際は、トップの数字ではなく、希望条件で絞り込んだ件数を確認することをおすすめします。
        </p>

        <h2>こだわり条件別の案件数</h2>
        <p className="mb-4">公式サイトの「こだわり」の絞り込み13項目について、表示された該当件数を全件取得しました。1つの案件が複数の条件に当てはまるため、合計は4,347件を上回ります。</p>
        <Table head={["こだわり条件", "該当件数", "全4,347件に対する割合"]} align="lrr" rows={APPEALS.map(([k, v]) => [k, `${v.toLocaleString()}件`, pct(v)])} />
        <p className="text-xs text-text-muted mb-4">※freelance.bizlink.io の各絞り込みページに表示された件数（{CHECKED}取得）。割合は当サイトで計算しました。</p>
        <p className="mb-10">
          「面接一回」が56.4%、「長期案件」が52.1%と半数を超えます。一方で、<strong>週3,4日は129件、週2日以内は31件</strong>で、合わせても全体の3.7%です。副業や週2〜3日の稼働を希望する場合は、件数が限られる点に注意が必要です。
        </p>

        <h2>単価帯・職種別の案件数</h2>
        <p className="mb-4">単価（月額）の絞り込み7区分の件数は次のとおりです。</p>
        <Table head={["単価帯（月額）", "該当件数"]} align="lr" rows={PAY.map(([k, v]) => [k, `${v.toLocaleString()}件`])} />
        <p className="text-xs text-text-muted mb-4">※各単価帯の絞り込みページに表示された件数（{CHECKED}取得）。7区分の合計は18,522件で全4,347件を大きく上回るため、単価に幅のある案件は複数の帯に重ねて数えられていると考えられます。各帯の割合は示していません。</p>
        <p className="mb-6">
          重なりがあるため分布としては読めませんが、<strong>120万円以上の帯に入る案件は234件</strong>（全体の{pct(234)}）、100〜120万円の帯は1,040件でした。新着案件の例では、生成AI導入支援のプリセールスエンジニアが月70万円、LLM・AIエージェント導入支援が月100万円と表示されていました。
        </p>
        <Table head={["職種", "該当件数", "全4,347件に対する割合"]} align="lrr" rows={POSITIONS.map(([k, v]) => [k, `${v.toLocaleString()}件`, pct(v)])} />
        <p className="text-xs text-text-muted mb-4">※各職種の絞り込みページに表示された件数（{CHECKED}取得）。12職種の合計は3,894件で、職種が設定されていない案件もあると考えられます。</p>
        <p className="mb-10">
          職種ではバックエンドエンジニアが1,972件（45.4%）と最も多く、インフラエンジニアは84件、ブリッジSEは0件でした。インフラ系の案件を探す場合は、職種の絞り込みだけでなく、AWSなどのスキルでの検索も併用すると取りこぼしを減らせます。
        </p>

        <h2>使う前に確認したい点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li><strong>同名企業の報道との関係</strong>：株式会社ビズリンクは2025年11月12日付のお知らせで、報道されている事件は他社の同名企業に関するもので、同社とは一切関係がないと説明しています。</li>
          <li><strong>公式の実績値は2022年12月時点</strong>：平均年収・リモート割合・案件数は4年前の値です。現在の条件は絞り込み件数で確認してください。</li>
          <li><strong>週5日の案件が中心</strong>：週4日以下の案件は160件（3.7%）です。稼働日数を抑えたい場合は、<Link href="/review/midworks/" className={link}>Midworks</Link>や<Link href="/review/findy-freelance/" className={link}>Findy Freelance</Link>など他のサービスの案件とも比べてください。</li>
          <li><strong>報酬の支払条件</strong>：公式トップには支払サイトやマージン率の記載は見当たりませんでした。契約前のカウンセリングで確認が必要です。</li>
        </ul>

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
          <li><Link href="/knowledge/freelance-agent/" className={link}>ITフリーランスエージェントの比較</Link></li>
          <li><Link href="/review/midworks/" className={link}>Midworksの解説</Link></li>
          <li><Link href="/review/levtech-freelance/" className={link}>レバテックフリーランスの解説</Link></li>
          <li><Link href="/review/pe-bank/" className={link}>PE-BANKの解説</Link></li>
          <li><Link href="/review/" className={link}>転職エージェント・サービスの解説一覧</Link></li>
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
