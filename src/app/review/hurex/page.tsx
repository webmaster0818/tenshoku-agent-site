import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/review/hurex/" },
  title: "ヒューレックスはどんな転職エージェント？求人30,614件の県別・職種別・年収別の件数と厚労省の就職者数を確認【2026年12月】",
  description:
    "仙台が本社の転職エージェント、ヒューレックスを公式求人検索と厚生労働省の公開データで確認しました。求人は30,614件で、東北6県の求人が約4分の1を占めます。年度別の就職者数・離職者数、手数料、県別・職種別・年収別の件数をまとめています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "ヒューレックスはどんな転職エージェント？求人30,614件を集計",
    description: "ヒューレックスの公開求人の県別・職種別・年収別件数と、厚労省に届け出た就職者数・離職者数を確認しました。",
  },
};

const CHECKED = "2026年12月20日";
const link = "text-teal font-bold hover:underline";
const TOTAL = 30614;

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

// 都道府県別の求人検索ページ（/job-search/pref/<県>）の件数を地域ごとに合計
const REGION: [string, number][] = [
  ["関東", 9452],
  ["東北6県", 7970],
  ["東海", 4766],
  ["九州・沖縄", 3634],
  ["甲信越・北陸", 2186],
  ["関西", 1970],
  ["中国", 1073],
  ["北海道", 897],
  ["四国", 261],
];
const REGION_SUM = REGION.reduce((a, b) => a + b[1], 0); // 32,209

const PREF: [string, number][] = [
  ["東京都", 3943],
  ["宮城県", 3360],
  ["愛知県", 2219],
  ["山形県", 1574],
  ["福島県", 1549],
  ["福岡県", 1511],
  ["静岡県", 1351],
  ["栃木県", 1342],
  ["埼玉県", 1223],
  ["新潟県", 1039],
];

const JOB: [string, number][] = [
  ["営業", 7787],
  ["技術職（電気・電子・機械）", 6164],
  ["技術職（建築・土木・その他）", 4694],
  ["ITエンジニア", 2365],
  ["経理・財務", 1628],
  ["法務・人事・総務・広報", 1456],
  ["サービス・外食・販売", 1051],
  ["技術職（医療・化学・食品）", 992],
  ["経営・管理職・企画・マーケティング", 985],
  ["一般事務", 817],
  ["教育・保育・物流・購買・その他", 649],
  ["Web関連職", 274],
  ["専門職（士業・金融・不動産・コンサルタント）", 62],
];

const INCOME: [string, number][] = [
  ["200万円台", 3045],
  ["300万円台", 11745],
  ["400万円台", 9375],
  ["500万円台", 3876],
  ["600万円台", 1533],
  ["700万円台", 478],
  ["800万円台", 291],
  ["900万円台", 53],
  ["1,000万円以上", 100],
];

// 人材サービス総合サイト 04-ユ-010088（情報登録年度）
const MHLW: [string, number, number][] = [
  ["令和2年度", 495, 44],
  ["令和3年度", 460, 46],
  ["令和4年度", 608, 69],
  ["令和5年度", 662, 39],
  ["令和6年度", 681, 59],
  ["令和7年度", 676, 61],
];

const faq = [
  {
    q: "ヒューレックスの口コミの評価はどうですか？",
    a: "当サイトでは、出典を確認できない口コミの集計は掲載していません。このページでは、公式の求人検索の件数と、ヒューレックスが厚生労働省の人材サービス総合サイトに公開している就職者数・離職者数を当サイトで確認した結果をまとめています。",
  },
  {
    q: "ヒューレックスは東北以外の求人もありますか？",
    a: `あります。${CHECKED}に求人検索を確認したところ、全${TOTAL.toLocaleString()}件のうち都道府県別の件数が最も多いのは東京都（3,943件）で、宮城県（3,360件）、愛知県（2,219件）が続きました。拠点は仙台本社・東京本社のほか、札幌・名古屋・関西・中四国・福岡に支社があります。一方、四国4県の合計は261件で、地域によって件数に大きな差があります。`,
  },
  {
    q: "ヒューレックスは無料ですか？",
    a: "求職者は無料です。公式のよくある質問では、費用は求人企業から受け取るコンサルティングフィーで運営していると説明しています。企業向けの料金ページでは、採用1名につき初年度理論年収の35%相当額の完全成功報酬と記載されています。",
  },
  {
    q: "必ず求人を紹介してもらえますか？",
    a: "公式のよくある質問では、紹介できる求人がない場合もあると回答しています。応募から合否の返答までは3日〜1か月で、目安は2週間とされています。在職中の利用や他社との併用もできます。",
  },
];

const related: [string, string][] = [
  ["福岡の転職エージェント", "/area/fukuoka/"],
  ["名古屋の転職エージェント", "/area/nagoya/"],
  ["dodaの評判", "/review/doda/"],
  ["JACリクルートメントの評判", "/review/jac/"],
  ["転職サービス解説一覧", "/review/"],
];

const sources: [string, string][] = [
  ["ヒューレックス 求人検索", "https://www.hurex.jp/job-search/index.html"],
  ["ヒューレックス 会社概要", "https://www.hurex.jp/company/summary/"],
  ["ヒューレックス よくある質問", "https://www.hurex.jp/questions/"],
  ["ヒューレックス サービス紹介", "https://www.hurex.jp/service/service-introduction/"],
  ["ヒューレックス 企業向け 料金", "https://www.hurex.jp/for-charge/"],
  ["ヒューレックス 金融機関の皆様へ", "https://www.hurex.jp/for-financial/"],
  ["厚生労働省 人材サービス総合サイト（許可番号 04-ユ-010088 で検索）", "https://jinzai.hellowork.mhlw.go.jp/"],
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
      <Breadcrumb items={[{ name: "転職サービス解説", href: "/review/" }, { name: "ヒューレックス" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            ヒューレックスはどんな転職エージェント？求人30,614件の県別・職種別・年収別の件数と厚労省の就職者数を確認
          </h1>
          <p className="text-text-secondary leading-relaxed">
            <strong>ヒューレックスは、仙台と東京に本社を置き、地方の転職に力を入れている転職エージェントです。</strong>2003年に設立され、全国の地域金融機関と提携して地元企業の求人を集めていると説明しています。
            {CHECKED}に公式の求人検索を確認したところ、求人は{TOTAL.toLocaleString()}件で、都道府県別の件数では<strong>東北6県が全体の約4分の1</strong>を占めていました。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            厚生労働省の人材サービス総合サイトでは、令和7年度の就職者は676人（すべて無期雇用）、そのうち6か月以内の離職者は61人です。
            東北・甲信越・東海などでUターン・Iターンを考えている方に向いています。一方で、四国や中国地方の求人は少なめです。
          </p>
          <p className="text-xs text-text-muted mt-3">{CHECKED}に、ヒューレックスの公式サイトと厚生労働省の人材サービス総合サイトで確認した内容です。口コミサイトの評価は集計していません。</p>
        </div>

        <h2>厚労省に公開している就職者数と離職者数</h2>
        <Table
          head={["情報登録年度", "就職者（無期雇用）", "6か月以内の離職者", "離職者の割合"]}
          rows={MHLW.map(([y, n, r]) => [y, `${n}人`, `${r}人`, `${((r / n) * 100).toFixed(1)}%`])}
        />
        <p className="text-xs text-text-muted mb-4">
          ※厚生労働省 人材サービス総合サイト（許可番号 04-ユ-010088・令和8年12月1日現在の表示・{CHECKED}確認）。就職者はいずれの年度も全員が無期雇用で、離職したかどうか判明しなかった人は0人と表示されています。離職者の割合は当サイトの計算です。年度は同サイトの「情報登録年度」の表記です。
        </p>
        <p className="mb-10">
          就職者数は令和3年度の460人から令和6年度の681人まで増え、令和7年度は676人でした。6か月以内の離職者の割合は5.9〜11.3%で推移しています。
          令和7年度の手数料実績率は、営業34.9%、会計事務34.7%、総務・人事・企画事務34.7%などで、企業向けの料金ページにある「初年度理論年収の35%相当額」とほぼ一致します。
        </p>

        <h2>求人30,614件の地域別・県別の件数</h2>
        <Table
          head={["地域", "求人数", "割合"]}
          rows={REGION.map(([k, n]) => [k, `${n.toLocaleString()}件`, `${((n / REGION_SUM) * 100).toFixed(1)}%`])}
        />
        <p className="text-xs text-text-muted mb-4">
          ※{CHECKED}、ヒューレックスの都道府県別の求人検索ページ（47都道府県）に表示された件数を当サイトで地域ごとに合計しました。複数の勤務地がある求人は重ねて数えられるため、47都道府県の合計（{REGION_SUM.toLocaleString()}件）は総件数（{TOTAL.toLocaleString()}件）より多くなります。割合は47都道府県の合計に対する当サイトの計算です。
        </p>
        <Table
          head={["都道府県（上位10）", "求人数"]}
          rows={PREF.map(([k, n]) => [k, `${n.toLocaleString()}件`])}
        />
        <p className="mb-10">
          県別では東京都に次いで宮城県が多く、山形県・福島県も上位10に入っています。東北6県の合計7,970件は、関東1都6県の9,452件に近い水準です。
          件数が少ないのは高知県46件、徳島県50件、鳥取県55件、愛媛県67件、奈良県78件で、大阪府も888件にとどまります。関西・中国・四国で探す場合は、他の転職エージェントとの併用を検討すると選択肢が広がります。
        </p>

        <h2>職種別・年収別の件数</h2>
        <Table
          head={["職種", "求人数", "割合"]}
          rows={JOB.map(([k, n]) => [k, `${n.toLocaleString()}件`, `${((n / TOTAL) * 100).toFixed(1)}%`])}
        />
        <p className="text-xs text-text-muted mb-4">※{CHECKED}、求人検索で職種を1つずつ指定したときの件数を当サイトで転記しました。13区分の合計は28,924件で、総件数より1,690件少なくなっています。</p>
        <Table
          head={["想定年収の下限", "求人数", "割合"]}
          rows={INCOME.map(([k, n]) => [k, `${n.toLocaleString()}件`, `${((n / TOTAL) * 100).toFixed(1)}%`])}
        />
        <p className="text-xs text-text-muted mb-4">
          ※求人検索の「年収」の条件（◯万円以上）を順に指定したときの件数の差から、当サイトで計算しました。1,000万円以上の100件を全件確認したところ、いずれも想定年収の下限が1,000万円以上だったため、この条件は想定年収の下限で判定していると判断しました。
        </p>
        <p className="mb-10">
          営業と技術職（電気・電子・機械、建築・土木）の3区分で全体の約6割を占め、地方のメーカーや建設会社の求人が中心です。
          想定年収の下限は300万円台と400万円台で約7割を占め、下限が500万円以上の求人は6,331件（20.7%）でした。
        </p>

        <h2>サービスの特徴と会社概要</h2>
        <Table
          right={false}
          head={["項目", "公式サイトの記載"]}
          rows={[
            ["運営会社", "ヒューレックス株式会社（2003年4月設立・資本金1億円・社員81人）"],
            ["拠点", "仙台本社・東京本社、札幌・名古屋・関西・中四国・福岡の各支社"],
            ["許可番号", "有料職業紹介事業 04-ユ-010088"],
            ["料金", "求職者は無料"],
            ["地域金融機関との提携", "金融機関向けページでは「全国340を超える地域金融機関様との業務提携」。サービス紹介ページでは「160を超える金融機関」と記載（時点の記載なし）"],
            ["非公開求人", "非公開求人が全体の8割近く"],
            ["入社後のフォロー", "入社当日・3週間後・2か月後に連絡"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※ヒューレックス 会社概要・サービス紹介・金融機関の皆様へ・トップページ（{CHECKED}確認）。</p>
        <p className="mb-10">
          提携している金融機関の数は、公式サイト内でもページによって100超・160超・200超・340超と異なる数値が書かれており、どれもいつ時点の数値かが記載されていません。
          全件の一覧は公開されていませんが、公式サイトのお知らせでは秋田銀行・東邦銀行・荘内銀行・百五銀行・栃木銀行などとの提携が告知されています。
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
