import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/review/kaigobatake/" },
  title: "かいご畑の評判は？派遣の平均賃金とマージン率・「0円で資格」の条件を運営会社の公開情報で確認【2026年12月】",
  description:
    "介護の求人サイト「かいご畑」の評判を判断する材料を、運営会社ニッソーネットの公開情報で確認しました。支社別の派遣の賃金とマージン率、求人がある24都道府県と件数、0円で資格を取れる制度の注意点を掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "かいご畑の評判は？派遣の賃金・マージン率と「0円で資格」の条件を確認【2026年12月】",
    description: "支社別の派遣の賃金とマージン率、都道府県別の求人数、資格取得の支援制度の注意点を確認しています。",
  },
};

const CHECKED = "2026年12月18日";
const link = "text-teal font-bold hover:underline";

function Table({ head, rows, right = true }: { head: string[]; rows: ReactNode[][]; right?: boolean }) {
  return (
    <div className="overflow-x-auto mb-4">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-navy text-white">
            {head.map((h, i) => (
              <th key={h} className={`p-3 ${i > 0 && right ? "text-right" : "text-left"}${i === 0 ? " rounded-tl-lg" : ""}${i === head.length - 1 ? " rounded-tr-lg" : ""}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, j) => (
            <tr key={j} className="border-b border-gray-100">
              {r.map((c, i) => (
                <td key={i} className={`p-3${i > 0 && right ? " text-right whitespace-nowrap" : ""}${i === 0 ? " font-bold text-navy" : ""}`}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ニッソーネット「労働者派遣の状況」対象期間 2024年10月1日〜2025年9月30日 [支社, 派遣料金, 賃金, マージン率]
const BRANCH: [string, number, number, string][] = [
  ["横浜", 18797, 12264, "34.8%"],
  ["東京", 18279, 12198, "33.3%"],
  ["水戸", 17674, 11724, "33.7%"],
  ["千葉", 17566, 11301, "35.7%"],
  ["北大阪", 16864, 11197, "33.6%"],
  ["神戸", 16581, 11087, "33.1%"],
  ["名古屋", 16326, 10891, "33.3%"],
  ["静岡", 16004, 10461, "34.6%"],
  ["岡山", 16173, 10451, "35.4%"],
  ["さいたま", 15756, 10426, "33.8%"],
  ["宇都宮", 16378, 10203, "37.7%"],
  ["京都", 15556, 10055, "35.4%"],
  ["福岡", 15672, 9949, "36.5%"],
  ["北九州", 14597, 8910, "39.0%"],
  ["札幌", 13707, 8708, "36.5%"],
];
// かいご畑 都道府県別の掲載求人数（2026-12-18・47都道府県の検索結果を当サイトで確認）
const JOBS: [string, number][] = [
  ["大阪府", 3629], ["神奈川県", 3165], ["埼玉県", 2629], ["東京都", 2373], ["愛知県", 2117], ["兵庫県", 1994],
  ["福岡県", 1796], ["千葉県", 1495], ["北海道", 1488], ["静岡県", 1375], ["京都府", 772], ["群馬県", 689],
  ["茨城県", 657], ["岡山県", 656], ["栃木県", 614], ["岐阜県", 506], ["奈良県", 438], ["三重県", 371],
  ["滋賀県", 296], ["山梨県", 202], ["山口県", 175], ["佐賀県", 166], ["広島県", 123], ["熊本県", 68],
];
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

const faq = [
  {
    q: "かいご畑は怪しいサービスではありませんか？",
    a: "運営会社の株式会社ニッソーネットは1999年設立で、労働者派遣事業（派27-029007）と有料職業紹介事業（27-ユ-020166）の許可番号を公式サイトで公開しています。派遣の賃金やマージン率、紹介手数料も公開しています。",
  },
  {
    q: "かいご畑は無資格・未経験でも使えますか？",
    a: "使えます。公式のよくある質問では、無資格・未経験でも応募できる求人が多いと説明しています。求人検索にも「無資格OK」「未経験OK」の条件があります。",
  },
  {
    q: "かいご畑の資格取得は本当に0円ですか？",
    a: "公式のよくある質問は「かいご畑でお仕事が決まれば、無料で介護資格が取れます」と説明しています。一方、運営会社の教育・研修事業のページには「当社のスタッフであれば一部の費用負担のみで受講、資格取得することが可能」とあります。テキスト代などの自己負担と、途中で退職した場合の扱いを登録時に確認してください。",
  },
  {
    q: "かいご畑で正社員の求人は探せますか？",
    a: "確認した時点で、求人検索の雇用形態の条件は「派遣」だけでした。運営会社は人材紹介と紹介予定派遣も行っているため、正社員を希望する場合は、登録時の相談で伝えてください。",
  },
  {
    q: "かいご畑が使えない地域はありますか？",
    a: "確認した時点で、新潟県、宮城県、沖縄県など23県には掲載求人がありませんでした。公式は、サイトに載っていない求人もあると説明しています。求人のない県の方は、ほかの介護専門サービスも利用してください。",
  },
];
const related: [string, string][] = [
  ["レバウェル介護の評判", "/review/levwell-kaigo/"],
  ["ジョブソエルの評判", "/review/jobsoelu/"],
  ["マイナビ介護職の求人の内訳", "/review/mynavi-kaigoshoku/"],
  ["看護roo!転職の評判", "/review/kangoroo/"],
  ["転職エージェントの選び方", "/knowledge/how-to-choose/"],
  ["転職サイトGreenの評判", "/review/green/"],
];
const sources: [string, string][] = [
  ["かいご畑 公式サイト サービス紹介", "https://kaigobatake.jp/service"],
  ["かいご畑 よくあるご質問", "https://kaigobatake.jp/qanda"],
  ["株式会社ニッソーネット 労働者派遣の状況", "https://www.nissonet.co.jp/company/company/margin.php"],
  ["株式会社ニッソーネット 有料職業紹介の手数料表と紹介実績（PDF）", "https://www.nissonet.co.jp/company/company/outline/jinzai.pdf"],
  ["株式会社ニッソーネット 教育・研修事業", "https://www.nissonet.co.jp/company/business/study/"],
  ["福祉の教室 ほっと倶楽部（実務者研修の受講料一覧）", "https://hukushi-hotclub.jp/"],
  ["ニッソーネット ニュースリリース 2016年4月13日（PDF）", "https://www.nissonet.co.jp/company/news/pdf/news_160413.pdf"],
  ["厚生労働省「令和6年度 労働者派遣事業報告書の集計結果（速報）」", "https://www.mhlw.go.jp/content/001684019.pdf"],
];

export default function Page() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "エージェント一覧", href: "/review/" }, { name: "かいご畑の評判" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            かいご畑の評判は？派遣の賃金・マージン率と「0円で資格」の条件を確認【2026年12月】
          </h1>
          <p className="text-text-secondary leading-relaxed">かいご畑は、介護・看護・保育の人材サービスを行う株式会社ニッソーネットの求人サイトです。<strong>掲載求人の中心は派遣で、無資格・未経験から働きながら資格を取りたい方に向いています。</strong>求人は24都道府県に合計27,794件ありました（{CHECKED}時点）。</p>
          <p className="text-text-secondary leading-relaxed mt-2">注意点は2つあります。<strong>残りの23県には掲載求人がなく</strong>、「0円で資格が取れる」という制度も、運営会社の別のページでは「一部の費用負担のみで受講」と書かれています。登録の前に、対象の講座と自己負担を確認してください。</p>

        </div>

        <h2>かいご畑の基本情報</h2>
        <Table
          right={false}
          head={["項目", "内容"]}
          rows={[
            ["運営会社", "株式会社ニッソーネット（大阪市北区・1999年9月設立）"],
            ["許可番号", "労働者派遣事業 派27-029007／有料職業紹介事業 27-ユ-020166"],
            ["求人の種類", "介護職・看護助手（検索できる雇用形態は派遣）"],
            ["掲載求人数", "27,794件（24都道府県の合計・当サイト集計）"],
            ["派遣で働く人", "2,679人（2026年6月1日時点・15支社の合計・当サイト計算）"],
            ["人材紹介の実績", "414人（2025年4月〜2026年3月）"],
            ["相談の受付", "0120-921-871（9:30〜21:00）"],
            ["利用料金", "無料"],
          ]}
        />
        <p className="mb-10 text-xs text-text-muted">※掲載求人数は、都道府県別の検索結果に表示された件数の合計です。同じ求人が複数の件数に数えられている可能性があります。</p>

        <h2>派遣の賃金とマージン率（支社別）</h2>
        <p className="mb-4">派遣会社には、賃金やマージン率の公開が法律で義務付けられています。ニッソーネットが公開している支社別の値を、賃金の高い順に並べました。</p>
        <Table
          head={["支社", "派遣料金（8時間）", "賃金（8時間）", "1時間あたりの賃金", "マージン率"]}
          rows={BRANCH.map((x) => [x[0], yen(x[1]), yen(x[2]), `約${yen(Math.round(x[2] / 8))}`, x[3]])}
        />
        <p className="text-xs text-text-muted mb-4">※対象期間は2024年10月〜2025年9月。介護のほか、保育や看護の派遣を含む支社の平均です。1時間あたりの賃金は当サイトの計算です。</p>
        <p className="mb-4">
          厚生労働省の令和6年度の集計では、介護サービスの派遣で働く人の賃金は8時間あたり平均11,093円です。横浜・東京・水戸・千葉・北大阪の5支社はこれを上回り、ほかの10支社は下回っています。賃金は地域の水準にも左右されるため、同じ地域のほかの派遣会社と時給を比べてください。
        </p>
        <p className="mb-10">
          マージン率は会社の利益の割合ではありません。公開されている内訳は、賃金65.5%、社会保険料などの法定福利費8.5%、募集広告費5.2%、教育研修費3.1%、業務管理費1.2%、事業運営費13.6%、利益2.9%です。
        </p>

        <h2>求人がある都道府県と件数</h2>
        <Table head={["都道府県", "掲載求人数", "割合"]} rows={JOBS.map((x) => [x[0], `${x[1].toLocaleString("ja-JP")}件`, `${((x[1] / 27794) * 100).toFixed(1)}%`])} />
        <p className="mb-10">
          上位6都府県（大阪・神奈川・埼玉・東京・愛知・兵庫）で、全体の57.2%を占めます。青森・岩手・宮城・秋田・山形・福島の東北6県、新潟・長野・北陸3県、四国4県、沖縄県などの23県は0件でした。支社がある地域に求人が集まっています。
        </p>

        <h2>「0円で資格が取れる」制度の注意点</h2>
        <p className="mb-4">かいご畑の特徴は、運営会社が介護の講座「福祉の教室 ほっと倶楽部」を開いていることです。ただし、公式の説明はページによって異なります。</p>
        <Table
          right={false}
          head={["公式の情報", "書かれている内容"]}
          rows={[
            ["かいご畑 よくあるご質問", "「かいご畑でお仕事が決まれば、無料で介護資格が取れます」"],
            ["運営会社 教育・研修事業", "「当社のスタッフであれば一部の費用負担のみで受講、資格取得することが可能」"],
            ["運営会社 2016年の発表資料", "実務者研修の受講料は無料。テキスト代は自己負担。一定期間内に自己都合で退職すると、受講料の全額または一部を負担"],
          ]}
        />
        <p className="mb-4">
          2016年の資料は古く、今も同じ条件かは確認できていません。かいご畑の以前の制度紹介ページは、確認した時点で表示されませんでした。登録時には、次の3点を書面で確認することをおすすめします。
        </p>
        <ul className="mb-4">
          <li>対象の講座（初任者研修、実務者研修、介護福祉士の受験対策など）</li>
          <li>受講料、テキスト代、交通費のうち自己負担になるもの</li>
          <li>途中で退職した場合に、受講料を支払う必要があるか</li>
        </ul>
        <p className="mb-10">
          参考として、ほっと倶楽部の実務者研修を一般の受講者として申し込む場合の料金は、無資格の方が154,000円、初任者研修を修了した方が110,000円です（いずれも税込・テキスト代を含む・2024年11月作成の公式一覧）。費用が無料または一部負担になれば、金額の面では大きな利点です。
        </p>

        <h2>口コミについて</h2>
        <p className="mb-10">
          口コミサイト「みん評」にかいご畑のページがありますが、確認した時点で内容を読み込めなかったため、評点と口コミの傾向は掲載していません。このページでは、運営会社が公開している数値をもとに評価の材料をまとめています。
        </p>

        <h2>かいご畑が向いている人・向いていない人</h2>
        <Table
          right={false}
          head={["向いている人", "向いていない人"]}
          rows={[
            ["無資格・未経験から、派遣で介護の仕事を始めたい方", "直接雇用の正社員の求人だけを見たい方"],
            ["働きながら実務者研修などを受けたい方", "掲載求人がない23県で働きたい方"],
            ["勤務日数や夜勤の有無を選びたい方", "看護師や保育士の求人を探している方"],
          ]}
        />
        <p className="mb-10">
          正社員の求人も比べたい方は、<Link href="/review/levwell-kaigo/" className={link}>レバウェル介護</Link>などの介護職向けサービスと併用する方法があります。
        </p>

        <h2>よくある質問</h2>
        <div className="space-y-4 mb-10">
          {faq.map((f) => (
            <div key={f.q} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">Q. {f.q}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          {related.map(([t, u]) => (
            <li key={u}><Link href={u} className={link}>{t}</Link></li>
          ))}
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも{CHECKED}に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map(([t, u]) => (
            <li key={u}><a href={u} target="_blank" rel="nofollow noopener noreferrer" className="hover:underline">{t}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
