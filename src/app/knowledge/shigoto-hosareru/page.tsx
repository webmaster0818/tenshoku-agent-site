import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/shigoto-hosareru/" },
  title: "仕事を干されたときに確認すること｜「仕事を与えない」はパワハラ指針の過小な要求の例・受けた人の24.5%【厚生労働省】",
  description:
    "仕事を干されたときに確認したいことを、厚生労働省のパワハラ指針、職場のハラスメント実態調査（令和5年度）、個別労働紛争の施行状況（令和7年度）で整理しました。相談先と退職時の雇用保険の扱いも掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "仕事を干されたときに確認すること【厚生労働省の指針と調査】",
    description: "仕事を与えないことがパワハラに当たる場合と、相談先・退職時の扱いを公的資料で確認しています。",
  },
};

const CHECKED = "2026年12月3日";

// 厚生労働省「職場のハラスメントに関する実態調査（令和5年度）」報告書 図表137 受けたパワハラの内容（複数回答）
const TYPES = [
  { k: "精神的な攻撃（脅迫・名誉毀損・侮辱・ひどい暴言）", r5: 48.5, r2: 49.4 },
  { k: "過大な要求（不要なこと・遂行不可能なことの強制、仕事の妨害）", r5: 38.8, r2: 33.3 },
  { k: "人間関係からの切り離し（隔離・仲間外し・無視）", r5: 27.8, r2: 20.5 },
  { k: "個の侵害（私的なことに過度に立ち入ること）", r5: 27.5, r2: 24.0 },
  { k: "過小な要求（程度の低い仕事を命じる・仕事を与えない）", r5: 24.5, r2: 21.2, hl: true },
  { k: "身体的な攻撃（暴行・傷害）", r5: 5.8, r2: 5.8 },
];
const PAWAHARA_RATE = 19.3; // 過去3年間にパワハラを受けた割合（同調査）

// 厚生労働省「令和7年度個別労働紛争解決制度の施行状況」（令和8年7月7日公表）
const KOBETSU = [
  { k: "いじめ・嫌がらせ", v: 55614, p: 17.0 },
  { k: "自己都合退職", v: 38386, p: 11.7 },
  { k: "労働条件の引き下げ", v: 33368, p: 10.2 },
  { k: "解雇", v: 32651, p: 10.0 },
  { k: "退職勧奨", v: 26022, p: 7.9 },
];
// 厚生労働省「令和7年度 労働施策総合推進法等の施行状況」
const PAWAHARA_SODAN = [
  { y: "令和5年度", v: 60053 },
  { y: "令和6年度", v: 70429 },
  { y: "令和7年度", v: 77514 },
];

const faq = [
  {
    q: "仕事を与えられないのはパワハラですか？",
    a: "厚生労働省のパワハラ指針は、パワハラの類型の一つ「過小な要求」の該当例として「気にいらない労働者に対して嫌がらせのために仕事を与えないこと」を挙げています。一方で「労働者の能力に応じて、一定程度業務内容や業務量を軽減すること」は該当しない例とされています。業務上の合理性があるかどうかで判断が分かれ、指針も個別の事案の状況によって判断が異なる場合があるとしています。",
  },
  {
    q: "仕事を干される人はどのくらいいますか？",
    a: `厚生労働省「職場のハラスメントに関する実態調査（令和5年度）」では、過去3年間に勤務先でパワハラを受けた人は${PAWAHARA_RATE}%でした。パワハラを受けた人（1,546人）のうち、「業務上の合理性なく、能力や経験とかけ離れた程度の低い仕事を命じることや仕事を与えないこと（過小な要求）」を受けた人は24.5%で、令和2年度調査の21.2%から増えています。`,
  },
  {
    q: "どこに相談できますか？",
    a: "まず勤務先の相談窓口です。労働施策総合推進法第31条（令和8年9月30日までは第30条の2）により、事業主には相談に応じる体制の整備が義務づけられ、相談したことを理由とする不利益な取扱いも禁止されています。社内で解決しない場合は、都道府県労働局の総合労働相談コーナーに相談でき、労働局長による助言・指導・勧告や、紛争調整委員会による調停を求めることもできます。",
  },
  {
    q: "仕事を干されて退職した場合、失業給付は自己都合扱いになりますか？",
    a: "ハローワークは「上司、同僚等からの故意の排斥又は著しい冷遇若しくは嫌がらせを受けたことによって離職した者」を特定受給資格者の範囲に含めています。該当すると給付制限がなく、給付日数が自己都合より多くなる場合があります。ただし最終的な判定は、受給資格の決定時に本人への確認と調査を経てハローワークが行うため、経緯を示す記録を残しておくことが大切です。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "厚生労働省 事業主が職場における優越的な関係を背景とした言動に起因する問題に関して雇用管理上講ずべき措置等についての指針（令和2年厚生労働省告示第5号・令和8年10月1日適用版）", url: "https://www.mhlw.go.jp/content/11900000/000584512.pdf" },
  { label: "厚生労働省 職場におけるハラスメントの防止のために", url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyoukintou/seisaku06/index.html" },
  { label: "厚生労働省 職場のハラスメントに関する実態調査（令和5年度）報告書", url: "https://www.mhlw.go.jp/content/11200000/001541299.pdf" },
  { label: "厚生労働省 令和7年度個別労働紛争解決制度の施行状況（令和8年7月7日公表）", url: "https://www.mhlw.go.jp/stf/houdou/newpage_00235.html" },
  { label: "厚生労働省 令和7年度 労働施策総合推進法等の施行状況（詳細）", url: "https://www.mhlw.go.jp/content/11900000/001730947.pdf" },
  { label: "e-Gov法令検索 労働施策の総合的な推進並びに労働者の雇用の安定及び職業生活の充実等に関する法律", url: "https://laws.e-gov.go.jp/law/341AC0000000132" },
  { label: "e-Gov法令検索 労働基準法", url: "https://laws.e-gov.go.jp/law/322AC0000000049" },
  { label: "e-Gov法令検索 民法", url: "https://laws.e-gov.go.jp/law/129AC0000000089" },
  { label: "ハローワークインターネットサービス 特定受給資格者及び特定理由離職者の範囲の概要", url: "https://www.hellowork.mhlw.go.jp/insurance/insurance_range.html" },
  { label: "厚生労働省 特定受給資格者及び特定理由離職者の範囲と判断基準", url: "https://www.mhlw.go.jp/content/11600000/001366800.pdf" },
];

const th = "p-3 text-right";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "仕事を干されたとき" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            仕事を干されたときに確認すること｜「仕事を与えない」はパワハラ指針の過小な要求の例・受けた人の24.5%【厚生労働省】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "24.5%", l: "パワハラを受けた人のうち「過小な要求」を受けた割合（令和5年度）" },
              { v: `${PAWAHARA_RATE}%`, l: "過去3年間に勤務先でパワハラを受けた人の割合" },
              { v: "55,614件", l: "「いじめ・嫌がらせ」の相談件数（令和7年度・14年連続最多）" },
              { v: "77,514件", l: "労働施策総合推進法に基づくパワハラ関係の相談（令和7年度）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            仕事を干されたと感じたときは、<strong>まず業務を減らされた理由に業務上の合理性があるかを確かめ、合理性が見当たらない場合は経緯を記録したうえで社内の相談窓口や労働局に相談する</strong>ことをおすすめします。
            厚生労働省のパワハラ指針は、「気にいらない労働者に対して嫌がらせのために仕事を与えないこと」をパワハラの類型「過小な要求」の該当例に挙げています。
            同省の実態調査（令和5年度）では、パワハラを受けた人の24.5%が過小な要求を受けたと回答しています。
          </p>
          <p className="text-xs text-text-muted mt-3">
            指針・調査・施行状況・法令・ハローワークの説明は、いずれも{CHECKED}に公表元で確認しました。
          </p>
        </div>

        <h2>パワハラ指針で「仕事を与えない」はどう扱われているか</h2>
        <p className="mb-4">
          厚生労働省のパワハラ指針（令和2年厚生労働省告示第5号）は、職場のパワーハラスメントの代表的な言動として6つの類型を示しています。仕事を干されることに関係するのは「過小な要求」と「人間関係からの切り離し」の2つです。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">類型</th>
                <th className="p-3 text-left">該当すると考えられる例</th>
                <th className="p-3 text-left rounded-tr-lg">該当しないと考えられる例</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100 align-top">
                <td className="p-3 font-bold">過小な要求<br /><span className="font-normal text-xs">業務上の合理性なく能力や経験とかけ離れた程度の低い仕事を命じることや仕事を与えないこと</span></td>
                <td className="p-3">・管理職である労働者を退職させるため、誰でも遂行可能な業務を行わせること<br />・気にいらない労働者に対して嫌がらせのために仕事を与えないこと</td>
                <td className="p-3">・労働者の能力に応じて、一定程度業務内容や業務量を軽減すること</td>
              </tr>
              <tr className="border-b border-gray-100 align-top">
                <td className="p-3 font-bold">人間関係からの切り離し<br /><span className="font-normal text-xs">隔離・仲間外し・無視</span></td>
                <td className="p-3">・自身の意に沿わない労働者に対して、仕事を外し、長期間にわたり、別室に隔離したり、自宅研修させたりすること<br />・一人の労働者に対して同僚が集団で無視をし、職場で孤立させること</td>
                <td className="p-3">・新規に採用した労働者を育成するために短期間集中的に別室で研修等の教育を実施すること<br />・懲戒規定に基づき処分を受けた労働者に対し、通常の業務に復帰させるために、その前に、一時的に別室で必要な研修を受けさせること</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※厚生労働省 パワハラ指針（令和8年10月1日適用版）2⑺ホ・ハの原文。指針は、これらの例は限定列挙ではなく、個別の事案の状況等によって判断が異なる場合もあり得るとしています。
        </p>
        <p className="mb-10">
          指針は、客観的にみて業務上必要かつ相当な範囲で行われる適正な業務指示や指導はパワハラに該当しないとしています。
          そのため、病気からの復帰直後に業務量を調整された、配置転換の直後で担当業務が決まっていない、といった場合は、すぐにパワハラに当たるとは限りません。
          「誰でもできる業務だけを長期間続けさせられている」「理由を説明されないまま担当をすべて外された」「別室で何もさせない状態が続いている」といった状況は、指針の該当例に近い状態といえます。
        </p>

        <h2>受けたパワハラのうち「過小な要求」は約4人に1人</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">受けたパワハラの内容（複数回答）</th>
                <th className={th}>令和5年度調査</th>
                <th className="p-3 text-right rounded-tr-lg">令和2年度調査</th>
              </tr>
            </thead>
            <tbody>
              {TYPES.map((x) => (
                <tr key={x.k} className={`border-b border-gray-100 ${x.hl ? "bg-teal/5 font-bold" : ""}`}>
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.r5}%</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.r2}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※厚生労働省「職場のハラスメントに関する実態調査（令和5年度）」報告書 図表137。対象はパワハラを受けたと回答した人（令和5年度 n=1,546、令和2年度 n=2,508）。調査は全国の20〜64歳の労働者8,000人を対象としたもので、PwCコンサルティングへの委託事業です。「その他」（4.8%・3.9%）は省略しています。
        </p>
        <p className="mb-10">
          過去3年間に勤務先でパワハラを受けた人は{PAWAHARA_RATE}%で、そのうち過小な要求を受けた人は24.5%でした。令和2年度調査（21.2%）より3.3ポイント高く、人間関係からの切り離しも20.5%から27.8%に増えています。
          男女別では、過小な要求を受けた割合は男性25.4%・女性23.4%です（図表140）。仕事を干される状態は、パワハラの中でも珍しいものではないことがわかります。
        </p>

        <h2>相談件数：「いじめ・嫌がらせ」は14年連続で最多</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">民事上の個別労働紛争の相談内容（令和7年度）</th>
                <th className={th}>件数</th>
                <th className="p-3 text-right rounded-tr-lg">構成比</th>
              </tr>
            </thead>
            <tbody>
              {KOBETSU.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.v.toLocaleString("ja-JP")}件</td>
                  <td className="p-3 text-right whitespace-nowrap">{x.p}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※厚生労働省「令和7年度個別労働紛争解決制度の施行状況」（令和8年7月7日公表）。構成比は延べ件数32万7,359件に対する割合です。令和4年4月以降、法律上のパワハラに関する相談は労働施策総合推進法に基づいて対応しているため、この「いじめ・嫌がらせ」には含まれていません。
        </p>
        <p className="mb-4">
          令和7年度の総合労働相談件数は119万8,010件で、そのうち民事上の個別労働紛争の相談で最も多いのが「いじめ・嫌がらせ」の55,614件です。
          これとは別に、労働施策総合推進法に基づくパワハラ関係の相談は{PAWAHARA_SODAN.map((x) => `${x.y} ${x.v.toLocaleString("ja-JP")}件`).join("、")}と増え続けています。
          令和7年度に労働局がパワハラ防止措置について行った是正指導は1,524件、労働局長への紛争解決援助の申立ては1,675件、調停の申請は692件でした（労働施策総合推進法等の施行状況）。
        </p>
        <p className="mb-10">
          相談件数の多さは、仕事を干される・無視されるといった悩みを一人で抱えずに、公的な窓口に持ち込む人が多いことを示しています。
        </p>

        <h2>仕事を干されたときに確認すること</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "業務を減らされた理由を確かめる", d: "体調への配慮、配置転換の直後、業務の縮小など、業務上の理由がある場合はパワハラに当たらないことがあります。上司に理由と、今後どのような業務を担当する予定かを確認し、回答を記録しておきます。" },
            { t: "経緯を記録する", d: "いつから・どの業務を外されたか、誰から何を言われたか、会議やメールから外された事実などを日付とともに記録します。メールやチャットの履歴も保存しておくと、社内外の相談や、退職時のハローワークでの確認に使えます。" },
            { t: "社内の相談窓口に相談する", d: "労働施策総合推進法第31条（令和8年9月30日までは第30条の2）は、事業主に相談体制の整備などの雇用管理上の措置を義務づけ、相談したことや事実を述べて協力したことを理由とする解雇その他の不利益な取扱いを禁止しています。" },
            { t: "社内で解決しなければ労働局に相談する", d: "都道府県労働局の総合労働相談コーナーで相談できます。当事者の一方からの申出でも、労働局長による助言・指導・勧告（第36条）や、紛争調整委員会による調停（第37条）を求めることができ、申出を理由とする不利益な取扱いも禁止されています。" },
            { t: "賃金が減っていないかを確かめる", d: "仕事を与えられないことを理由に給与を減らされた場合は、雇用契約・就業規則と照らし合わせます。労働基準法第26条は、使用者の責に帰すべき事由による休業の場合に平均賃金の60%以上の休業手当の支払いを、民法第536条第2項は債権者の責めに帰すべき事由で履行できなくなった場合の反対給付を定めています。個別の事案に当てはまるかは、労働基準監督署や弁護士などに確認してください。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

        <h2>退職する場合の雇用保険の扱い</h2>
        <p className="mb-4">
          ハローワークは、特定受給資格者（倒産・解雇などで離職した人）の範囲に「上司、同僚等からの故意の排斥又は著しい冷遇若しくは嫌がらせを受けたことによって離職した者」を含めています。
          また「事業所において使用者の責めに帰すべき事由により行われた休業が引き続き3か月以上となったことにより離職した者」も範囲に含まれます。
        </p>
        <p className="mb-10">
          特定受給資格者に当たると、自己都合退職の場合の給付制限がなく、年齢と被保険者期間によっては給付日数も多くなります。
          ただし厚生労働省の判断基準は「最終的な離職理由の判定は、受給資格決定時に離職者ご本人に対する確認と調査を経て行います」としており、自分で自己都合と書いた場合でも、記録をもとに異議を申し立てられます。
          転職を考える場合は、<Link href="/knowledge/kaisha-yamekata/" className="text-teal font-bold hover:underline">会社の辞め方</Link>や<Link href="/knowledge/shigoto-yamedoki/" className="text-teal font-bold hover:underline">仕事の辞めどき</Link>もあわせて確認してください。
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
          <li><Link href="/knowledge/black-kigyo-tokucho/" className="text-teal font-bold hover:underline">ブラック企業の特徴と見分け方</Link></li>
          <li><Link href="/knowledge/busho-ido-shitai/" className="text-teal font-bold hover:underline">部署異動したいときに確認すること</Link></li>
          <li><Link href="/knowledge/kaisha-yamekata/" className="text-teal font-bold hover:underline">会社の辞め方</Link></li>
          <li><Link href="/knowledge/shigoto-yamedoki/" className="text-teal font-bold hover:underline">仕事の辞めどき</Link></li>
          <li><Link href="/knowledge/it-kigyo-miwakekata/" className="text-teal font-bold hover:underline">入ってはいけないIT企業の見分け方</Link></li>
          <li><Link href="/knowledge/ginkoin-tenshokusaki/" className="text-teal font-bold hover:underline">銀行員の転職先</Link></li>
          <li><Link href="/knowledge/houmon-eigyo-kotsu/" className="text-teal font-bold hover:underline">訪問営業のコツ</Link></li>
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
