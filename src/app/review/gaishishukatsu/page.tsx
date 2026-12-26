import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/review/gaishishukatsu/" },
  title: "外資就活ドットコムの評判は？会員の約7割が難関大・スカウト承諾は年3.7万件、2026年11月のメールアドレス漏えいも確認【決算資料で解説】",
  description:
    "外資就活ドットコムの評判を、運営会社ハウテレビジョンの決算説明資料・有価証券報告書・公式のお知らせで確認しました。会員の大学別分布、スカウト承諾数の推移（当サイト計算）、2026年11月17日に公表されたメールアドレスの外部送信（104,318名）の内容と対応、第二新卒・既卒の人の使い分けを解説します。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "外資就活ドットコムの評判は？決算資料と公式のお知らせで確認",
    description: "会員の大学別分布、スカウト承諾数の推移、2026年11月のメールアドレス外部送信の内容をまとめています。",
  },
};

const CHECKED = "2026年12月26日";
const link = "text-teal font-bold hover:underline";

function Table({ head, rows, align }: { head: string[]; rows: ReactNode[][]; align: string }) {
  const c = (i: number) => (align[i] === "r" ? " text-right whitespace-nowrap" : " text-left");
  return (
    <div className="overflow-x-auto mb-4">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-navy text-white">
            {head.map((h, i) => (
              <th key={h} className={`p-3${c(i)}${i === 0 ? " rounded-tl-lg min-w-[7rem]" : ""}${i === head.length - 1 ? " rounded-tr-lg" : ""}`}>{h}</th>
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

// ハウテレビジョン「2027年1月期 第3四半期 決算説明資料」p.28 新卒サービス会員の大学別分布（2026年3月末時点・2027年卒会員）
const UNIV: [string, string][] = [
  ["MARCH", "12%"],
  ["早稲田大学", "10%"],
  ["慶應義塾大学", "9%"],
  ["関関同立", "7%"],
  ["上位国公立大", "7%"],
  ["東京大学", "6%"],
  ["地方旧帝大学", "6%"],
  ["上理ICU", "5%"],
  ["京都大学", "4%"],
  ["大阪大学", "3%"],
  ["一橋大学", "2%"],
  ["東京科学大学", "2%"],
  ["海外大", "2%"],
  ["その他", "26%"],
];

// 同資料 p.11 新卒サービスの累積値の差分（当サイト計算）：[期間, 送客数（掲載型）, スカウト承諾数（配信型）]
const YEARLY: [string, number, number][] = [
  ["2018年2月〜2019年1月", 371114, 1642],
  ["2019年2月〜2020年1月", 442392, 3159],
  ["2020年2月〜2021年1月", 484665, 860],
  ["2021年2月〜2022年1月", 400333, 9690],
  ["2022年2月〜2023年1月", 380383, 11345],
  ["2023年2月〜2024年1月", 336826, 23688],
  ["2024年2月〜2025年1月", 927285, 25736],
  ["2025年2月〜2026年1月", 360137, 37413],
  ["2026年2月〜10月（9か月）", 271437, 36213],
];

const n = (x: number) => x.toLocaleString("ja-JP");

const faq = [
  { q: "外資就活ドットコムの評判はどうですか？", a: "当サイトでは、出典を確認できない口コミや評価点は掲載していません。公表されている数字では、iOSアプリのApp Storeの評価は4.8（1,005件、2026年12月26日時点）です。運営会社の決算説明資料では、2027年卒会員の約7割が東大・京大・早慶・MARCH・関関同立などの大学群に属しています。" },
  { q: "外資就活ドットコムで個人情報の漏えいがあったのは本当ですか？", a: "運営会社は2026年11月17日、会員登録の手続きで入力されたメールアドレスが、広告の効果測定などを行う外部事業者（計12社、可能性を含む）に送信されていたと公表しました。対象は104,318名で、送信されたのはメールアドレスのみ、氏名・パスワード・電話番号・学生証の画像は含まれないとしています。外部からの不正アクセスではなく、10月9日に修正済みです。" },
  { q: "外資就活ドットコムは第二新卒や既卒でも使えますか？", a: "外資就活ドットコムは学生の就職活動向けのサイトです。社会人の転職には、同じ運営会社の「外資就活ネクスト（旧Liiga）」があります。卒業後に新卒採用枠へ応募できるかは企業ごとに異なるため、応募先の募集要項で「既卒可」「卒業後◯年以内」などの条件を確認してください。" },
  { q: "外資就活ドットコムは無料ですか？", a: "学生の会員登録は無料です。運営会社の売上の大半は採用企業からの掲載料・スカウト配信料で、有価証券報告書によると新卒サービスの売上高は20億8,004万円（2025年2月〜2026年1月）でした。" },
  { q: "外資就活ドットコムのスカウトは選考に有利ですか？", a: "スカウトの内容は企業ごとに異なり、一律に有利とは言えません。決算説明資料では、スカウト機能（配信型採用広告）が新卒売上の3割強を占め、企業のスカウトを承諾した会員は2026年10月末までの累積で150,941件です。承諾後の選考の扱い（選考免除・特別イベントなど）はスカウトごとに確認する必要があります。" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "外資就活ドットコム 公式サイト", url: "https://gaishishukatsu.com/" },
  { label: "外資就活ドットコム 利用規約", url: "https://gaishishukatsu.com/terms" },
  { label: "外資就活ドットコムにおけるメールアドレスの外部事業者への送信（漏えい）に関するお詫びとお知らせ（2026年11月17日）", url: "https://gaishishukatsu.com/next-image/announcement/20261117.pdf" },
  { label: "株式会社ハウテレビジョン 2027年1月期 第3四半期 決算説明資料（2026年12月9日）", url: "https://howtelevision.co.jp/api/media/20261209_tdnet_002.pdf" },
  { label: "株式会社ハウテレビジョン 有価証券報告書 第16期（2025年2月1日〜2026年1月31日）", url: "https://howtelevision.co.jp/api/media/20260428_edinet_001.pdf" },
  { label: "外資就活総合研究所「2028年卒 優秀層の就職活動調査（2026年10月）」（2026年11月16日）", url: "https://howtelevision.co.jp/api/media/20261116_tdnet_001.pdf" },
  { label: "App Store「外資就活ドットコム 面接対策・インターン・就活アプリ」", url: "https://apps.apple.com/jp/app/id517232947" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "転職サービス解説", href: "/review/" }, { name: "外資就活ドットコムの評判" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">外資就活ドットコムの評判は？会員の約7割が難関大・スカウト承諾は年3.7万件、2026年11月のメールアドレス漏えいも確認</h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "約7割", l: "2027年卒会員のうち東大・早慶・MARCHなどの大学群" },
              { v: "37,413件", l: "スカウト承諾数（2025年2月〜2026年1月の増加分）" },
              { v: "104,318名", l: "メールアドレスが外部送信された対象者（2026年11月公表）" },
              { v: "4.8", l: "App Storeの評価（1,005件・2026年12月26日）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">外資就活ドットコムは、東証スタンダード上場の株式会社ハウテレビジョンが運営する<strong>学生向けの就職活動サイト</strong>です。外資系・日系の大手企業のインターン・本選考情報、先輩の選考体験記、企業からのスカウトが中心で、会員は難関大の学生に偏っています。2026年11月17日には、<strong>会員登録の手続きで入力されたメールアドレスが外部事業者に送信されていた</strong>ことを運営会社が公表しました。</p>
          <p className="text-xs text-text-muted mt-3">運営会社の決算説明資料・有価証券報告書・公式のお知らせとApp Storeの表示を{CHECKED}に確認し、年ごとの増加数は当サイトで計算しました。出典を確認できない口コミ・評価点は掲載していません。</p>
        </div>

        <h2>外資就活ドットコムの基本データ</h2>
        <Table
          head={["項目", "内容"]}
          align="ll"
          rows={[
            ["運営会社", "株式会社ハウテレビジョン（東京都港区・証券コード7064・東証スタンダード）"],
            ["対象", "学生（公式サイトの表記「外資・日系トップ企業を目指す学生のための就職活動サイト」）"],
            ["主な機能", "新卒採用情報（インターン・本選考）、ES・選考体験記、Premiumスカウト、選考対策コラム、コミュニティ、AI就活ツール"],
            ["会員の特徴", "平均TOEICスコア787点、理系学生・院生も多い（決算説明資料）"],
            ["累積会員数", "777,646人（2026年10月末、新卒・中途サービスの合計。新卒は2030年卒予定まで含む）"],
            ["新卒サービスの売上高", "20億8,004万円（2025年2月〜2026年1月、前期比117.6%）"],
            ["社会人向けの姉妹サービス", <Link key="l" href="/review/liiga/" className={link}>外資就活ネクスト（旧Liiga）</Link>],
          ]}
        />
        <p className="text-xs text-text-muted mb-10">※公式サイト、ハウテレビジョン 有価証券報告書 第16期、2027年1月期 第3四半期 決算説明資料（{CHECKED}確認）。</p>

        <h2>会員の大学別分布</h2>
        <Table head={["大学・大学群", "割合"]} align="lr" rows={UNIV.map(([a, b]) => [a, b])} />
        <p className="text-xs text-text-muted mb-4">※ハウテレビジョン「2027年1月期 第3四半期 決算説明資料」p.28（2026年3月末時点・2027年卒会員）。割合の多い順に当サイトで並べ替えています。端数処理のため合計は100%になりません。</p>
        <p className="mb-10">
          資料では「その他」と海外大を除く大学群をまとめて「約7割」と示しています。早稲田・慶應・MARCHの3つで約3割、東大・京大・一橋・東京科学大・阪大・地方旧帝大で約2割です。
          掲載企業も外資系の投資銀行・コンサル・商社などの選考難度が高い企業が中心で、体験記や選考情報はこうした企業を受ける学生に役立つ内容が多くなっています。
        </p>

        <h2>企業への送客数とスカウト承諾数の推移</h2>
        <Table
          head={["期間", "送客数（掲載型）", "スカウト承諾数（配信型）"]}
          align="lrr"
          rows={YEARLY.map(([p, a, b]) => [p, `${n(a)}件`, `${n(b)}件`])}
        />
        <p className="text-xs text-text-muted mb-4">※ハウテレビジョン「2027年1月期 第3四半期 決算説明資料」p.11の累積値の差分を当サイトで計算。送客数は掲載型採用広告のクリック数（スカウト経由の応募数は含まない）、スカウト承諾数は企業から送られたスカウトを承諾した会員数です（同資料の定義）。</p>
        <p className="mb-10">
          スカウトを承諾した会員は、2021年2月〜2022年1月の9,690件から、2025年2月〜2026年1月は37,413件まで増えました。2026年は2月〜10月の9か月で36,213件と、前年を上回るペースです。決算説明資料は、2021年のリニューアル以降にスカウト機能の利用が広がり、新卒売上の3割強を占めると説明しています。
          求人情報を自分で探すだけでなく、プロフィールを登録して企業からの連絡を受ける使い方が広がっていることが、数字から読み取れます。
        </p>

        <h2>2026年11月のメールアドレス外部送信（漏えい）</h2>
        <p className="mb-4">運営会社が2026年11月17日に公表したお知らせの要点は次のとおりです。</p>
        <Table
          head={["項目", "内容"]}
          align="ll"
          rows={[
            ["起きたこと", "会員登録の手続き中の一部画面のURLにメールアドレスが含まれ、画面に設置された外部事業者の計測タグがURLごと送信していた"],
            ["期間", "2024年7月8日のシステム刷新以降。2026年10月7日に発見し、10月9日に修正"],
            ["対象者", "104,318名（重複除く）。登録を完了しなかった人・退会した人を含む"],
            ["送信された情報", "メールアドレスのみ（氏名・パスワード・電話番号・学生証の画像は含まない）"],
            ["送信先", "広告の効果測定やアクセス解析などの提供事業者 計12社（可能性を含む）"],
            ["二次被害", "公表時点で確認されていない"],
            ["会員の手続き", "不要。運営会社がこの件を理由にパスワード変更や個人情報の入力を求めることはないとしている"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※外資就活ドットコム「メールアドレスの外部事業者への送信（漏えい）に関するお詫びとお知らせ」（2026年11月17日、{CHECKED}確認）。</p>
        <p className="mb-10">
          外部からの不正アクセスではなく、システムの実装に原因があったと説明されています。対象者にはメールで個別に連絡済みで、個人情報保護法に基づき総務省関東総合通信局に報告したとしています。
          不安がある場合は、外資就活ドットコムを名乗る心当たりのないメールのリンクを開かず、お知らせに記載された個人情報お問い合わせ窓口に問い合わせてください。
        </p>

        <h2>就活の早期化を示す同社の調査</h2>
        <p className="mb-10">
          運営会社の外資就活総合研究所が2028年卒の会員700名（うち大学生501名）に行った調査（2026年10月6日〜18日）では、10月時点で内定（内々定）を得た大学生は21.8%で、前年同時期の2027年卒（13.1%）の約1.7倍でした。サマーインターン参加者の69.1%が本選考優遇・早期選考の案内を受けたと回答しています。
          外資就活ドットコムの会員を対象にした調査のため、学生全体の傾向とは異なる点に注意が必要ですが、外資系・大手企業を目指す場合は大学3年の夏から選考が動くことを前提に準備する必要があります。
        </p>

        <h2>第二新卒・既卒の人はどう使い分けるか</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10 text-sm">
          <li><strong>社会人の転職</strong>：同じ運営会社の<Link href="/review/liiga/" className={link}>外資就活ネクスト（旧Liiga）</Link>が対象です。会員の職種はコンサルタント29%、営業・事業開発25%、金融13%です。</li>
          <li><strong>卒業後に新卒枠で応募したい</strong>：企業によっては「卒業後3年以内」などの条件で新卒採用に応募できます。条件は企業ごとに違うため、当サイトの<Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>大手企業の第二新卒採用のまとめ</Link>や各社の募集要項で確認してください。</li>
          <li><strong>若手向けの転職エージェント</strong>：20代向けの<Link href="/review/mynavi-job20s/" className={link}>マイナビジョブ20&apos;s</Link>なども選択肢です。</li>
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
          <li><Link href="/review/liiga/" className={link}>Liiga（外資就活ネクスト）の評判</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>大手企業の第二新卒採用</Link></li>
          <li><Link href="/review/mynavi-job20s/" className={link}>マイナビジョブ20&apos;sの評判</Link></li>
          <li><Link href="/review/" className={link}>転職エージェント・サービスの評判一覧</Link></li>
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
