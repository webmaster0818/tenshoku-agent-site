import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/shakaijin-2nenme-tenshoku/" },
  title: "社会人2年目の転職は早い？大卒の10.9%が2年目に離職・就業経験があっても新卒採用に応募できる大手10社【厚労省の統計・公式採用ページ】",
  description:
    "社会人2年目で離職する大卒者は10.9%（令和5年3月卒・約4.9万人）です。入社1〜2年未満で辞めた理由、就業経験があっても新卒採用に応募できる大手10社と対象外の6社、キャリア採用の必須経験年数、有給休暇と雇用保険の注意点を公的統計と公式採用ページで確認しました。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "社会人2年目の転職は早い？大卒の10.9%が2年目に離職・新卒採用に応募できる大手10社",
    description: "厚生労働省の統計と各社の公式採用ページから、社会人2年目の転職で使える応募の入口を整理しています。",
  },
};

const CHECKED = "2026年12月15日";
const link = "text-teal font-bold hover:underline";
const n = (v: number) => v.toLocaleString("ja-JP");
const f1 = (v: number) => v.toFixed(1);

// 厚生労働省「新規学校卒業就職者の在職期間別離職状況」 就職2年目の離職者数（人）・離職率（%）
const SECOND = [
  { y: "令和2年3月卒", u: 51715, ur: 11.3, h: 19827, hr: 11.7 },
  { y: "令和3年3月卒", u: 53825, ur: 12.3, h: 18167, hr: 12.2 },
  { y: "令和4年3月卒", u: 53245, ur: 11.9, h: 15819, hr: 11.5 },
  { y: "令和5年3月卒", u: 49621, ur: 10.9, h: 14301, hr: 11.0 },
  { y: "令和6年3月卒", u: 46315, ur: 10.0, h: 13283, hr: 10.7 },
];

// 厚生労働省「令和5年 若年者雇用実態調査」表17（%・3つまでの複数回答）
// [6か月〜1年未満, 1年〜2年未満, 2年〜3年未満, 総数]
const REASONS = [
  { k: "労働時間・休日・休暇の条件がよくなかった", v: [32.4, 29.1, 30.3, 28.5] },
  { k: "人間関係がよくなかった", v: [37.4, 25.1, 23.1, 26.4] },
  { k: "賃金の条件がよくなかった", v: [15.2, 22.3, 30.0, 21.8] },
  { k: "仕事が自分に合わない", v: [34.6, 20.7, 18.8, 21.7] },
  { k: "ノルマや責任が重すぎた", v: [12.7, 16.0, 14.3, 15.2] },
  { k: "会社に将来性がない", v: [10.1, 10.1, 14.6, 11.5] },
  { k: "自分の技能・能力が活かせられなかった", v: [10.2, 9.3, 7.2, 6.9] },
];

// 当サイトが各社の公式採用ページで確認した新卒採用の応募資格（c＝確認日）
const OPEN = [
  { s: "kddi", name: "KDDI", t: "「※既卒者も応募可。就業経験は問わない」", c: "12月15日" },
  { s: "ibm", name: "日本IBM", t: "11職種中10職種で就業経験・職歴の有無を問わない", c: "12月15日" },
  { s: "ajinomoto", name: "味の素", t: "既卒者も「就労経験の有無は問いません」", c: "12月15日" },
  { s: "dena", name: "DeNA", t: "「卒業年次、就業経験期間による制約はございません」", c: "12月14日" },
  { s: "hitachi", name: "日立製作所", t: "既卒者も「職歴の有無は問いません」", c: "12月13日" },
  { s: "fujitsu", name: "富士通", t: "既卒者も「職歴の有無は問いません」", c: "12月6日" },
  { s: "rakuten", name: "楽天グループ", t: "ビジネス総合職は「就業経験（3年未満）がある方も対象」。英語力の条件あり", c: "12月9日" },
  { s: "sony", name: "ソニー", t: "「最終学歴卒業後3年未満の方（職歴をお持ちの場合を含みます）」", c: "12月6日" },
  { s: "disco", name: "ディスコ", t: "卒業後3年以内で職務経歴がある方向けの「第二新卒採用」（東京本社）", c: "12月10日" },
  { s: "olc", name: "オリエンタルランド", t: "2024年4月以降の卒業なら「就業経験がある方も応募いただけます」。2027年4月入社の受付は終了", c: "12月14日" },
];
const CLOSED = [
  { s: "mitsui-fudosan", name: "三井不動産", t: "「職歴がない方」が条件。キャリア採用は就業経験満4年以上が目安" },
  { s: "mitsubishi-estate", name: "三菱地所", t: "就業経験がある既卒者は対象外。キャリア採用は3年以上（業務職は4年以上）" },
  { s: "jal", name: "JAL（業務企画職）", t: "「企業での正社員としての就業経験のない方」が条件" },
  { s: "hakuhodo", name: "博報堂", t: "「就業経験のないこと」が条件" },
  { s: "marubeni", name: "丸紅", t: "就業経験がある方はキャリア採用（掲載10件の必須経験は最短で2年程度以上）" },
  { s: "nttdata", name: "NTTデータ", t: "社会人経験満1年以上の方は経験者採用へ応募" },
];

// 当サイトが数えたキャリア採用の必須経験年数（KDDI 12/15・DeNA 12/14・トヨタ自動車 12/8）
const YEARS = [
  { k: "KDDI", all: 114, y: 71, two: 20 },
  { k: "DeNA", all: 67, y: 34, two: 1 },
  { k: "トヨタ自動車", all: 75, y: 21, two: 2 },
];
const sumY = YEARS.reduce((a, x) => a + x.y, 0);
const sumTwo = YEARS.reduce((a, x) => a + x.two, 0);

const faq = [
  {
    q: "社会人2年目の転職は早すぎますか？",
    a: "統計上は珍しくありません。厚生労働省の集計では、令和5年3月に大学を卒業して就職した人のうち10.9%（49,621人）が就職2年目に離職しています。ただし離職した人の割合であり、全員が転職したわけではありません。早いかどうかより、応募したい求人の必須経験年数を満たすかで判断するのが確実です。",
  },
  {
    q: "社会人2年目は第二新卒に入りますか？",
    a: "一般に第二新卒に含まれます。第二新卒に法令上の定義はありませんが、厚生労働省の指針は卒業後少なくとも3年間は新卒枠に応募できるようにすることを企業に求めており、卒業後3年以内が一つの目安です。企業ごとの条件は異なり、電通の第二新卒採用のように「社会人経験2年以上」を必須とする募集もあります。",
  },
  {
    q: "社会人2年目でも新卒採用に応募できますか？",
    a: `会社によります。当サイトが公式採用ページで確認した範囲では、KDDI・味の素・DeNA・日立製作所・富士通・楽天グループ・ソニー・ディスコ・オリエンタルランド・日本IBMの10社が、就業経験のある方も新卒採用（または新卒と同じ条件の第二新卒採用）の対象にしています。三井不動産・三菱地所・博報堂などは、就業経験のある方を新卒採用の対象外としています。`,
  },
  {
    q: "社会人2年目で転職すると有給休暇はどうなりますか？",
    a: "転職先では継続勤務の年数が一から数え直しになります。労働基準法 第39条では、雇入れから6か月継続勤務して全労働日の8割以上出勤した人に10労働日、1年6か月で11労働日の有給休暇を与えると定めています。入社日から付与するなど、法律を上回る制度の会社もあるため、求人票や就業規則で確認してください。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "厚生労働省「新規学卒就職者の離職状況（令和5年3月卒業者）を公表します」", url: "https://www.mhlw.go.jp/stf/houdou/0000177553_00011.html" },
  { label: "厚生労働省「新規学校卒業就職者の在職期間別離職状況」", url: "https://www.mhlw.go.jp/content/11800000/001318985.pdf" },
  { label: "厚生労働省「令和5年 若年者雇用実態調査の概況」表17", url: "https://www.mhlw.go.jp/toukei/list/dl/4-21c-jyakunenkoyou-r05_gaikyou.pdf" },
  { label: "e-Gov法令検索 労働基準法 第39条（年次有給休暇）", url: "https://laws.e-gov.go.jp/law/322AC0000000049" },
];

const th = "p-3 text-right";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "社会人2年目の転職" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            社会人2年目の転職は早い？大卒の10.9%が2年目に離職・新卒採用に応募できる大手10社
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "10.9%", l: "大卒で就職2年目に離職した割合（令和5年3月卒）" },
              { v: "29.1%", l: "1〜2年未満で辞めた理由の1位「労働時間・休日・休暇の条件」" },
              { v: `${OPEN.length}社`, l: "就業経験があっても新卒採用の対象（当サイト確認）" },
              { v: `${sumY}件中${sumTwo}件`, l: "必須経験が2年以下のキャリア採用（大手3社・当サイト集計）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            社会人2年目で会社を辞める人は珍しくなく、大学を卒業して就職した人の<strong>10.9%（令和5年3月卒・49,621人）が2年目に離職</strong>しています。
            ただし、大手企業のキャリア採用は経験3年以上を必須とする求人が多く、2年目の方は応募できる求人が限られます。
            一方で、就業経験があっても新卒採用に応募できる会社もあるため、<strong>「新卒採用の枠」と「経験2年以下で応募できるキャリア採用」の両方を確認する</strong>ことが、2年目の転職では特に大切です。
          </p>
          <p className="text-xs text-text-muted mt-3">
            統計と法令は{CHECKED}に確認しました。各社の応募資格は、表に記載した日に公式採用ページで確認した内容です。募集の条件は変わるため、応募前に公式ページをご確認ください。
          </p>
        </div>

        <h2>就職2年目に離職した人の割合</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">卒業年</th>
                <th className={th}>大学卒（人数）</th>
                <th className={th}>大学卒（割合）</th>
                <th className={th}>高校卒（人数）</th>
                <th className="p-3 text-right rounded-tr-lg">高校卒（割合）</th>
              </tr>
            </thead>
            <tbody>
              {SECOND.map((x) => (
                <tr key={x.y} className="border-b border-gray-100">
                  <td className="p-3">{x.y}</td>
                  <td className={th}>{n(x.u)}人</td>
                  <td className={th}>{f1(x.ur)}%</td>
                  <td className={th}>{n(x.h)}人</td>
                  <td className={th}>{f1(x.hr)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※厚生労働省「新規学校卒業就職者の在職期間別離職状況」。就職した人全体に対する、2年目に離職した人の割合です。雇用保険の加入記録をもとにした集計で、令和6年3月卒は令和8年6月時点の値です。</p>
        <p className="mb-10">
          大学卒の2年目の離職率は、令和3年3月卒の12.3%をピークに下がり、令和6年3月卒では10.0%です。令和5年3月卒の1年目は11.0%、3年目は9.3%で、2年目だけが特に高いわけではありません。
          勤続年数ごとの転職者の割合は<Link href="/knowledge/tenshoku-nanenme/" className={link}>転職は何年目が多いか</Link>で解説しています。
        </p>

        <h2>1年以上2年未満で最初の会社を辞めた理由</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">辞めた主な理由</th>
                <th className={th}>6か月〜1年未満</th>
                <th className={th}>1年〜2年未満</th>
                <th className={th}>2年〜3年未満</th>
                <th className="p-3 text-right rounded-tr-lg">総数</th>
              </tr>
            </thead>
            <tbody>
              {REASONS.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  {x.v.map((v, i) => (
                    <td key={i} className={`p-3 text-right${i === 1 ? " font-bold text-navy" : ""}`}>{f1(v)}%</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※厚生労働省「令和5年 若年者雇用実態調査」表17。15〜34歳の若年労働者が最初に勤めた会社を辞めた理由（3つまでの複数回答）で、勤続期間別の割合です。主な項目を抜粋しています。</p>
        <p className="mb-10">
          1年未満で辞めた人では「人間関係」「仕事が自分に合わない」が上位ですが、1年以上2年未満では「労働時間・休日・休暇の条件」が最も多くなります。
          「賃金の条件」を挙げた人は、6か月〜1年未満の15.2%から、1年〜2年未満で22.3%、2年〜3年未満で30.0%と、勤続が長くなるほど増えています。
          2年目の転職では、面接で辞めた理由を聞かれることを想定し、労働時間や賃金のどの条件を変えたいのかを数字で説明できるようにしておくと、求人選びの基準にもなります。
        </p>

        <h2>就業経験があっても新卒採用に応募できる大手10社</h2>
        <p>当サイトが第二新卒の応募条件を調べた企業のうち、就業経験のある方を新卒採用（または新卒と同じ条件の第二新卒採用）の対象にしている会社です。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">会社</th>
                <th className="p-3 text-left">応募資格の記載</th>
                <th className="p-3 text-right rounded-tr-lg">確認日（2026年）</th>
              </tr>
            </thead>
            <tbody>
              {OPEN.map((x) => (
                <tr key={x.s} className="border-b border-gray-100">
                  <td className="p-3 whitespace-nowrap"><Link href={`/knowledge/${x.s}-dai2-shinsotsu/`} className={link}>{x.name}</Link></td>
                  <td className="p-3">{x.t}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mb-4">
          新卒採用で入社する場合、入社時期は4月など決まった時期になり、初任給や研修も新卒と同じ扱いになるのが一般的です。入社までの期間が長くなる点も含めて検討してください。
          卒業時期の条件にも注意が必要です。たとえば<Link href="/knowledge/nintendo-dai2-shinsotsu/" className={link}>任天堂</Link>は就労経験を問いませんが、2028年度入社の対象は2025年4月以降に卒業した方のため、2025年3月に卒業した社会人2年目の方は含まれません。
        </p>

        <h3>就業経験があると新卒採用の対象外になる会社</h3>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">会社</th>
                <th className="p-3 text-left rounded-tr-lg">応募資格の記載</th>
              </tr>
            </thead>
            <tbody>
              {CLOSED.map((x) => (
                <tr key={x.s} className="border-b border-gray-100">
                  <td className="p-3 whitespace-nowrap"><Link href={`/knowledge/${x.s}-dai2-shinsotsu/`} className={link}>{x.name}</Link></td>
                  <td className="p-3">{x.t}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">※各社の出典URLと確認日は、会社名のリンク先に掲載しています。</p>

        <h2>キャリア採用で求められる経験年数（大手3社）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">会社</th>
                <th className={th}>公開求人</th>
                <th className={th}>うち経験年数の記載あり</th>
                <th className="p-3 text-right rounded-tr-lg">うち1〜2年以上で応募可</th>
              </tr>
            </thead>
            <tbody>
              {YEARS.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className={th}>{x.all}件</td>
                  <td className={th}>{x.y}件</td>
                  <td className={th}>{x.two}件</td>
                </tr>
              ))}
              <tr className="border-b border-gray-100 font-bold">
                <td className="p-3">合計</td>
                <td className={th}>{YEARS.reduce((a, x) => a + x.all, 0)}件</td>
                <td className={th}>{sumY}件</td>
                <td className={th}>{sumTwo}件（{f1((sumTwo / sumY) * 100)}%）</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※当サイトが公式の公開求人を1件ずつ数えた結果です（KDDI 12月15日・DeNA 12月14日・<Link href="/knowledge/toyota-dai2-shinsotsu/" className="text-teal hover:underline">トヨタ自動車</Link> 12月8日）。年数の記載がない求人も、職種の実務経験を必須としているものが多くあります。</p>
        <p className="mb-10">
          経験年数を書いた求人のうち、2年以下の経験で応募できるものは約2割で、残りは3年以上です。3社だけの集計のため、企業全体の傾向を示すものではありませんが、大手のキャリア採用を目指す場合は、あと1年の経験で応募できる求人が増える可能性があります。
          未経験の職種に移りたい場合や、労働時間など今の条件を早く変えたい場合は、<Link href="/type/second-new-grad/" className={link}>第二新卒向けの転職エージェント</Link>で経験年数を問わない求人を確認する方法があります。
        </p>

        <h2>2年目に辞める前に確認したい制度</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "有給休暇は転職先で数え直しになる", d: "労働基準法 第39条では、雇入れから6か月で10労働日、1年6か月で11労働日の有給休暇が与えられます（いずれも全労働日の8割以上の出勤が条件）。転職すると勤続年数は通算されないため、入社直後に使える日数を求人票で確認してください。" },
            { t: "雇用保険の基本手当は離職前2年間に12か月以上の加入が条件", d: "自己都合で辞める場合、離職前の2年間に被保険者期間が通算12か月以上あることが原則の条件です。入社から1年を過ぎた直後は、出勤日数が少ない月があると12か月に届かないことがあります。" },
            { t: "転職先を決めてから退職日を決める", d: "在職中に応募すれば、収入が途切れず、条件を比べる時間も確保できます。新卒採用の枠で応募する場合は入社時期が先になるため、退職日との間隔も確認してください。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mb-10">
          退職日による社会保険料や住民税の違いは<Link href="/knowledge/shigoto-yamedoki/" className={link}>仕事の辞めどき</Link>、年齢別の転職後の賃金は<Link href="/knowledge/tenshoku-nenshu-agaru/" className={link}>転職で年収は上がるのか</Link>にまとめています。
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
          <li><Link href="/knowledge/shakaijin-3nenme-tenshoku/" className={link}>社会人3年目の転職</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-itsumade/" className={link}>第二新卒はいつまで</Link></li>
          <li><Link href="/knowledge/dai2-shinsotsu-ote/" className={link}>第二新卒で大手企業に転職できるか</Link></li>
          <li><Link href="/knowledge/dentsu-dai2-shinsotsu/" className={link}>電通に第二新卒で入れるか</Link></li>
          <li><Link href="/type/second-new-grad/" className={link}>第二新卒におすすめの転職エージェント</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">統計と法令はいずれも{CHECKED}に当サイトで内容を確認しています。各社の採用情報の出典は、会社ごとのページに掲載しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
          <li><a href="https://www.hellowork.mhlw.go.jp/insurance/insurance_basicbenefit.html" target="_blank" rel="noopener noreferrer" className="hover:underline">ハローワークインターネットサービス 基本手当について</a></li>
        </ul>
      </article>
    </>
  );
}
