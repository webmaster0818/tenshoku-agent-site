import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/revenge-tenshoku/" },
  title: "リベンジ転職とは？新卒で落ちた企業に再挑戦できるか・大手27社の応募資格と再応募のルール【公式採用ページで確認】",
  description:
    "リベンジ転職は、新卒の就活で入れなかった企業や業界に転職で再挑戦することです。大手27社のうち17社は、働いた経験があっても新卒採用などに応募できます。再応募のルールと、若手が大きい企業へ移った割合も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "リベンジ転職とは？大手27社の応募資格と、新卒で落ちた企業への再応募のルール",
    description: "大手27社の応募資格と再応募のルール、若手の転職先の統計をまとめています。",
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

// 当サイトの各社ページで公式採用ページを確認した内容 [会社, slug, 条件, 確認日]
const OK: [string, string, string, string][] = [
  ["味の素", "ajinomoto", "新卒採用。就労経験の有無は問わない", "12月15日"],
  ["DeNA", "dena", "新卒採用。卒業年次・就業経験の期間による制約なし", "12月14日"],
  ["日立製作所", "hitachi", "新卒採用。職歴の有無は問わない", "12月13日"],
  ["富士通", "fujitsu", "新卒採用。職歴の有無は問わない", "12月6日"],
  ["KDDI", "kddi", "新卒採用。就業経験は問わない", "12月15日"],
  ["日本IBM", "ibm", "新卒採用。11職種中10職種で就業経験があっても可", "12月15日"],
  ["任天堂", "nintendo", "新卒採用。2025年4月以降の卒業なら就労経験は不問", "12月7日"],
  ["ソニー", "sony", "新卒採用。卒業後3年未満なら職歴があっても可", "12月6日"],
  ["オリエンタルランド", "olc", "新卒採用。2024年4月以降の卒業なら就業経験があっても可", "12月14日"],
  ["花王", "kao", "新卒採用（2028年度）。既卒3年まで・就労の有無は不問", "2027年1月1日"],
  ["楽天グループ", "rakuten", "新卒採用（ビジネス総合職）。就業経験3年未満も対象", "12月9日"],
  ["ソフトバンク", "softbank", "新卒採用。入社時30歳未満の就業者も対象（2027年度は受付終了）", "12月16日"],
  ["講談社", "kodansha", "定期採用（2028年度）。1998年4月2日以降生まれなら就業中でも可", "12月16日"],
  ["NTTデータ", "nttdata", "新卒採用。社会人経験1年未満まで", "11月29日"],
  ["サイバーエージェント", "cyberagent", "社会人向けの新卒採用「Re:Career採用」（エンジニア・クリエイター）", "11月30日"],
  ["ディスコ", "disco", "第二新卒採用。卒業後3年以内で職務経歴がある方", "12月10日"],
  ["電通", "dentsu", "第二新卒採用。社会人経験2年以上〜4年目相当", "12月7日"],
];
const NG: [string, string, string, string][] = [
  ["ANA（全日本空輸）", "ana", "新卒採用は、他社に就業していないことが条件（自社養成パイロットを除く）", "12月10日"],
  ["JAL（日本航空）", "jal", "新卒採用は、正社員としての就業経験がない方が対象", "12月14日"],
  ["博報堂", "hakuhodo", "新卒採用は、就業経験のないことが条件", "12月4日"],
  ["富士フイルム", "fujifilm", "新卒採用は、既卒3年以内でも就労経験があると対象外", "12月17日"],
  ["丸紅", "marubeni", "就業経験があればキャリア採用", "12月2日"],
  ["三井不動産", "mitsui-fudosan", "新卒採用は職歴がない方。第二新卒の募集もなし", "12月12日"],
  ["三菱地所", "mitsubishi-estate", "新卒採用は、就業経験がある方は対象外", "12月15日"],
  ["JTB", "jtb", "新卒採用は職歴がある方は対象外。別に26歳までの第二新卒求人あり", "12月16日"],
];
// 再応募のルール [会社, slug, 採用の区分, ルール]
const AGAIN: [string, string, string, string][] = [
  ["講談社", "kodansha", "定期採用", "応募資格を満たせば可能。過去の選考結果は考慮されない"],
  ["富士フイルム", "fujifilm", "キャリア採用", "可能。選考で不利になることはない"],
  ["ソフトバンク", "softbank", "キャリア採用", "不合格になった職種は、選考から1年以上たっていれば可能"],
  ["電通", "dentsu", "キャリア採用", "不合格になった職種は、選考から1年未満の再応募は不可"],
  ["任天堂", "nintendo", "キャリア採用", "1年以内の応募は控えるよう案内"],
  ["トヨタ自動車", "toyota", "キャリア採用", "1年以内に同じ職種で不合格になった場合は控えるよう案内"],
  ["三菱地所", "mitsubishi-estate", "キャリア採用（総合職）", "2025年8月以降の選考で、書類選考以降に不合格となった方は対象外"],
  ["KDDI", "kddi", "新卒採用", "本選考で不合格になった場合、再度の本エントリーは不可"],
];

const faq = [
  {
    q: "リベンジ転職とリベンジ退職は違いますか？",
    a: "違います。リベンジ転職は、以前に入れなかった企業や業界へ再挑戦する転職です。リベンジ退職は、勤務先への不満を示すために、繁忙期に突然辞めるなどの形で退職することを指します。",
  },
  {
    q: "新卒で落ちた企業に第二新卒で応募すると不利になりますか？",
    a: "会社によって違います。講談社は過去の選考結果を考慮しないと説明していますが、KDDIの新卒採用は、本選考で不合格になった方の再度の本エントリーを認めていません。応募する企業の採用サイトのよくある質問で確認してください。",
  },
  {
    q: "リベンジ転職はいつまでにするのがよいですか？",
    a: "新卒と同じ枠を狙うなら、卒業後3年以内が目安です。当サイトが確認した企業では、ソニーやディスコが卒業後3年を区切りにしています。中途採用に応募する場合は、必須の経験年数を満たす時期が目安になります。",
  },
  {
    q: "リベンジ転職で大手企業に入れる可能性はありますか？",
    a: "可能性はあります。厚生労働省「令和7年 雇用動向調査」では、20〜24歳の転職者の34.6%、25〜29歳の33.2%が従業員1,000人以上の企業に入っています。ただし、特定の企業への入りやすさを示す数値ではありません。",
  },
  {
    q: "面接で「新卒のときに落ちた」と伝えるべきですか？",
    a: "応募歴を聞かれたら、事実を伝えてください。企業に過去の応募記録が残っている場合があります。落ちた後に身に付けた経験と、今も志望する理由を合わせて説明すると、変化が伝わります。",
  },
];
const related: [string, string][] = [
  ["第二新卒で大手企業に転職できるか", "/knowledge/dai2-shinsotsu-ote/"],
  ["第二新卒はいつまでか", "/knowledge/dai2-shinsotsu-itsumade/"],
  ["社会人3年目の転職", "/knowledge/shakaijin-3nenme-tenshoku/"],
  ["社会人2年目の転職", "/knowledge/shakaijin-2nenme-tenshoku/"],
  ["第二新卒におすすめの転職エージェント", "/type/second-new-grad/"],
  ["転職サイトGreenの評判", "/review/green/"],
];
const sources: [string, string][] = [
  ["厚生労働省「令和7年 雇用動向調査」第9-1表（e-Stat）", "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040489928"],
  ["厚生労働省「令和7年 雇用動向調査」第11-3表（e-Stat）", "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040489951"],
  ["厚生労働省「令和7年 雇用動向調査結果の概況」表6（PDF）", "https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/dl/gaikyou.pdf"],
  ["厚生労働省「新規学卒就職者の離職状況（令和5年3月卒業者）」別紙1", "https://www.mhlw.go.jp/content/001757271.pdf"],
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
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "リベンジ転職とは" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            リベンジ転職とは？大手27社の応募資格と、新卒で落ちた企業への再応募のルール
          </h1>
          <p className="text-text-secondary leading-relaxed">リベンジ転職は、<strong>新卒の就職活動で入れなかった企業や業界に、転職で再び挑戦すること</strong>を指す言葉です。法令や公的な統計に定義はなく、主に第二新卒の転職で使われています。</p>
          <p className="text-text-secondary leading-relaxed mt-2">当サイトが公式採用ページを確認した大手27社では、<strong>17社が、働いた経験があっても新卒と同じ枠や第二新卒の枠に応募できる</strong>と案内しています。一方、8社は新卒採用の対象から外しており、中途採用が入口です。新卒のときに落ちた企業へ再応募できるかも、会社ごとに決まりが違います。</p>

        </div>

        <h2>働いた経験があっても新卒枠・第二新卒枠に応募できる17社</h2>
        <p className="mb-4">新卒と同じ枠なら、実務経験が少なくても応募できます。会社名から、応募資格や初任給をまとめたページに進めます。</p>
        <Table
          right={false}
          head={["会社", "応募できる枠と条件", "確認日"]}
          rows={OK.map((x) => [<Link key={x[1]} href={`/knowledge/${x[1]}-dai2-shinsotsu/`} className={link}>{x[0]}</Link>, x[2], x[3].includes("年") ? x[3] : `2026年${x[3]}`])}
        />
        <p className="mb-10">
          卒業時期、年齢、就業経験の年数のどれで区切るかは会社によって違います。任天堂やオリエンタルランドのように卒業時期で決まる会社は、毎年4月に対象の範囲が動くため、応募できる最後の年度を先に確認してください。
        </p>

        <h2>働いた経験があると新卒採用に応募できない8社</h2>
        <Table
          right={false}
          head={["会社", "条件", "確認日"]}
          rows={NG.map((x) => [<Link key={x[1]} href={`/knowledge/${x[1]}-dai2-shinsotsu/`} className={link}>{x[0]}</Link>, x[2], x[3].includes("年") ? x[3] : `2026年${x[3]}`])}
        />
        <p className="mb-10">
          この8社を目指す場合は、中途採用の必須経験を満たしてから応募する進め方が基本になります。
          残りの2社のうち、<Link href="/knowledge/toyota-dai2-shinsotsu/" className={link}>トヨタ自動車</Link>は2023年4月以降の卒業なら新卒採用の対象ですが、就業経験の扱いは書かれていません。<Link href="/knowledge/keyence-dai2-shinsotsu/" className={link}>キーエンス</Link>も、既卒者の扱いの記載がありません。応募の前に問い合わせてください。
        </p>

        <h2>新卒で落ちた企業に再応募できるか</h2>
        <p className="mb-4">リベンジ転職で見落としやすいのが、再応募のルールです。27社のうち、公式ページに記載を確認できた8社をまとめました。</p>
        <Table
          right={false}
          head={["会社", "採用の区分", "再応募のルール"]}
          rows={AGAIN.map((x) => [<Link key={x[1]} href={`/knowledge/${x[1]}-dai2-shinsotsu/`} className={link}>{x[0]}</Link>, x[2], x[3].includes("年") ? x[3] : `2026年${x[3]}`])}
        />
        <p className="mb-10">
          中途採用では、同じ職種への再応募まで1年を空けるよう求める会社が目立ちます。新卒採用と中途採用は区分が別のため、新卒で落ちた方が中途採用に応募するときの扱いは、各社の採用窓口で確認するのが確実です。
        </p>

        <h2>統計で見る若手の転職先</h2>
        <Table
          head={["厚生労働省「令和7年 雇用動向調査」", "20〜24歳", "25〜29歳"]}
          rows={[
            ["従業員1,000人以上の企業に入った人", "34.6%", "33.2%"],
            ["前職より規模の大きい企業へ移った人", "50.4%", "43.8%"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※1行目は転職者全体、2行目は前職も雇用されて働いていた転職者に占める割合です（当サイトで集計）。パートタイムで働く人を含みます。</p>
        <p className="mb-10">
          20代前半では、転職した人の約半数が前の会社より大きい企業へ移っています。大学を卒業して就職した人の3年以内の離職率は31.2%（令和5年3月卒）で、早い時期の転職自体は珍しくありません。
          ただし、25〜29歳では、転職で賃金が増えた人が49.8%、減った人が23.9%でした。入りたかった企業でも、年収が下がる場合があることは考えておく必要があります。
        </p>

        <h2>リベンジ転職の進め方</h2>
        <ul className="mb-10">
          <li><strong>1. 応募できる枠を確かめる：</strong>新卒枠、第二新卒枠、中途採用のどれに当てはまるかを、卒業時期と就業経験の年数で確認します。新卒枠の締切は早く、入社の1年以上前に終わる会社もあります。</li>
          <li><strong>2. 落ちた理由を分けて考える：</strong>適性検査、書類、面接のどこで落ちたのかを整理します。対策が変わっていなければ、結果も変わりにくくなります。</li>
          <li><strong>3. 今の仕事で得た経験を言葉にする：</strong>担当した業務、工夫した点、結果を具体的に書きます。志望企業の求人票にある必須条件と並べて、足りない経験を確かめます。</li>
          <li><strong>4. 志望企業だけに絞らない：</strong>同じ業界の別の会社や取引先、グループ会社も候補に入れます。志望企業と近い仕事を経験してから応募する方法もあります。</li>
          <li><strong>5. 在職中に進める：</strong>選考の結果が出るまで、今の勤務先を辞めずに進めると、収入が途切れません。</li>
        </ul>

        <h2>リベンジ転職をする前に考えたいこと</h2>
        <p className="mb-10">
          「新卒で落ちた企業に入ること」自体が目的になると、入社後の仕事の内容や働き方の確認が後回しになります。当時の志望理由を今の自分に置き換えても志望するかを、担当したい業務、勤務地、年収の3点で見直してください。今の会社の異動や担当の変更で希望がかなう場合は、転職しない選択もあります。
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
        <p className="text-sm text-text-secondary">企業ごとの条件は、各社の公式採用ページを当サイトで確認した日付を表に記載しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map(([t, u]) => (
            <li key={u}><a href={u} target="_blank" rel="nofollow noopener noreferrer" className="hover:underline">{t}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
