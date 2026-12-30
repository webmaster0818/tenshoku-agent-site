import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/shokuba-waruguchi/" },
  title: "職場で悪口が聞こえるときの対処法｜人格否定・集団での無視はパワハラ指針の例・受けた人の36.9%は何もしなかった【厚生労働省】",
  description:
    "職場で自分の悪口が聞こえるときの対処法を、厚生労働省のパワハラ防止指針・職場のハラスメント実態調査・個別労働紛争の統計で整理しました。パワハラに当たりうる言動の例、記録の残し方、社内外の相談先、退職を考えるときの確認点を掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "職場で悪口が聞こえるときの対処法｜パワハラ指針の例と相談先【厚生労働省】",
    description: "人格を否定する言動や集団での無視は、パワハラ指針で該当すると考えられる例に挙げられています。",
  },
};

const CHECKED = "2026年12月8日";
const link = "text-teal font-bold hover:underline";

// 厚生労働省 令和5年度 職場のハラスメントに関する実態調査 報告書 図表137（パワハラを受けた人 n=1,546・複数回答）
const KINDS = [
  { k: "脅迫・名誉毀損・侮辱・ひどい暴言（精神的な攻撃）", r5: 48.5, r2: 49.4 },
  { k: "業務上明らかに不要なこと、遂行不可能なことの強制、仕事の妨害（過大な要求）", r5: 38.8, r2: 33.3 },
  { k: "隔離・仲間外し・無視（人間関係からの切り離し）", r5: 27.8, r2: 20.5 },
  { k: "私的なことに過度に立ち入ること（個の侵害）", r5: 27.5, r2: 24.0 },
  { k: "業務上の合理性なく、能力や経験とかけ離れた程度の低い仕事を命じることや仕事を与えないこと（過小な要求）", r5: 24.5, r2: 21.2 },
  { k: "暴行・傷害（身体的な攻撃）", r5: 5.8, r2: 5.8 },
];

// 同 図表160（パワハラを受けた後の行動・n=1,546・複数回答・主な項目）
const ACTIONS = [
  { k: "何もしなかった", v: 36.9 },
  { k: "家族や社外の友人に相談した", v: 19.3 },
  { k: "社内の同僚に相談した", v: 18.3 },
  { k: "社内の上司に相談した", v: 17.9 },
  { k: "会社を退職した", v: 14.9 },
  { k: "しばらく会社を休んだ", v: 8.5 },
  { k: "人事部等の社内の担当部署（相談窓口を除く）に相談した", v: 5.2 },
  { k: "社内の相談窓口に相談した", v: 4.5 },
  { k: "公的な機関（労働基準監督署や都道府県労働局など）に相談した", v: 3.1 },
];

const faq = [
  {
    q: "職場で悪口を言われるのはパワハラになりますか？",
    a: "内容と状況によります。厚生労働省のパワハラ防止指針は「人格を否定するような言動を行うこと」を精神的な攻撃の例、「一人の労働者に対して同僚が集団で無視をし、職場で孤立させること」を人間関係からの切り離しの例に挙げています。同僚からの言動でも「同僚又は部下からの集団による行為で、これに抵抗又は拒絶することが困難であるもの」は優越的な関係を背景とした言動に含まれます。指針には「悪口」「陰口」という言葉はなく、個別の事案ごとに判断されます。",
  },
  {
    q: "悪口が聞こえたとき、まず何をすればよいですか？",
    a: "いつ・どこで・誰が・どのような言葉を言ったか、その場にいた人を、日付ごとに記録しておくことをおすすめします。会社への相談や公的機関の助言・指導、あっせんを利用するときに、事実関係を説明する材料になります。体調に影響が出ている場合は、医療機関の受診も検討してください。",
  },
  {
    q: "会社に相談したら不利益に扱われませんか？",
    a: "労働施策総合推進法 第31条第2項（2026年10月1日施行の改正前は第30条の2第2項）は、労働者がパワハラの相談をしたことや、相談への対応に協力して事実を述べたことを理由に、解雇その他不利益な取扱いをすることを禁止しています。事業主には、相談に応じて適切に対応するための体制を整える義務もあります。",
  },
  {
    q: "社外ではどこに相談できますか？",
    a: "都道府県労働局などの総合労働相談コーナーでは、いじめ・嫌がらせ、パワハラを含む労働問題の相談を、予約不要・無料で受け付けています（面談または電話、土日祝日・年末年始は閉庁）。心の不調については、厚生労働省「こころの耳」の電話相談（0120-565-455・平日17時〜22時、土日10時〜16時）やSNS相談も利用できます。",
  },
  {
    q: "人間関係を理由に転職する人は多いですか？",
    a: "厚生労働省の雇用動向調査（令和7年）では、転職入職者が前職を辞めた理由のうち「職場の人間関係が好ましくなかった」は男性8.9%、女性11.5%でした。女性では「労働時間、休日等の労働条件が悪かった」12.9%に次いで多い理由です。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};
const sources = [
  { label: "厚生労働省 令和5年度 職場のハラスメントに関する実態調査（公表ページ）", url: "https://www.mhlw.go.jp/stf/newpage_40277.html" },
  { label: "同 報告書（図表137・図表153・図表160）", url: "https://www.mhlw.go.jp/content/11910000/001541317.pdf" },
  { label: "厚生労働省 パワハラ防止指針（令和2年厚生労働省告示第5号）", url: "https://www.mhlw.go.jp/content/11900000/000605661.pdf" },
  { label: "e-Gov法令検索 労働施策総合推進法（第31条）", url: "https://laws.e-gov.go.jp/law/341AC0000000132" },
  { label: "厚生労働省 令和7年度 個別労働紛争解決制度の施行状況", url: "https://www.mhlw.go.jp/content/11909000/001719720.pdf" },
  { label: "厚生労働省 令和7年度 都道府県労働局雇用環境・均等部（室）での法施行状況", url: "https://www.mhlw.go.jp/content/11900000/001730947.pdf" },
  { label: "厚生労働省 令和7年雇用動向調査結果の概況（表5 転職入職者が前職を辞めた理由）", url: "https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/dl/kekka_gaiyo-03.pdf" },
  { label: "厚生労働省 総合労働相談コーナーのご案内", url: "https://www.mhlw.go.jp/general/seido/chihou/kaiketu/soudan.html" },
  { label: "厚生労働省 こころの耳 電話相談", url: "https://kokoro.mhlw.go.jp/tel-soudan/" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "職場で悪口が聞こえるときの対処法" }]} />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            職場で悪口が聞こえるときの対処法｜人格否定・集団での無視はパワハラ指針の例・受けた人の36.9%は何もしなかった【厚生労働省】
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "19.3%", l: "過去3年間にパワハラを受けた労働者の割合（令和5年度調査）" },
              { v: "27.8%", l: "受けたパワハラが「隔離・仲間外し・無視」だった割合" },
              { v: "36.9%", l: "パワハラを受けた後に「何もしなかった」割合" },
              { v: "55,614件", l: "労働局等への「いじめ・嫌がらせ」の相談（令和7年度）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            職場で自分の悪口が聞こえるときは、<strong>①日時・発言者・言葉を記録する、②社内の相談窓口や人事部門に相談する、③解決しなければ労働局の総合労働相談コーナーなど社外の窓口を使う</strong>、という順で対処する方法があります。
            厚生労働省のパワハラ防止指針は、人格を否定する言動や、同僚が集団で無視して孤立させることを、パワハラに該当すると考えられる例に挙げています。一方で、厚生労働省の調査ではパワハラを受けた人の36.9%が「何もしなかった」と回答しており、社内の相談窓口に相談した人は4.5%にとどまりました。
          </p>
          <p className="text-xs text-text-muted mt-3">
            厚生労働省の指針・調査・統計と法令は{CHECKED}に確認しました。悪口がパワハラに当たるかどうかは、言動の内容や頻度、関係性などから個別に判断されます。
          </p>
        </div>

        <h2>悪口がパワハラに当たりうるケース（パワハラ防止指針）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">指針の類型</th>
                <th className="p-3 text-left rounded-tr-lg">該当すると考えられる例（原文）</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="p-3 font-bold text-navy">精神的な攻撃（脅迫・名誉棄損・侮辱・ひどい暴言）</td>
                <td className="p-3">「人格を否定するような言動を行うこと。」「相手の能力を否定し、罵倒するような内容の電子メール等を当該相手を含む複数の労働者宛てに送信すること。」</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3 font-bold text-navy">人間関係からの切り離し（隔離・仲間外し・無視）</td>
                <td className="p-3">「一人の労働者に対して同僚が集団で無視をし、職場で孤立させること。」</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="p-3 font-bold text-navy">個の侵害</td>
                <td className="p-3">「労働者の性的指向・性自認や病歴、不妊治療等の機微な個人情報について、当該労働者の了解を得ずに他の労働者に暴露すること。」</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※パワハラ防止指針（令和2年厚生労働省告示第5号）。指針は、例は限定列挙ではなく、個別の事案の状況等によって判断が異なる場合もあり得るとしています。
        </p>
        <p className="mb-10">
          パワハラは「優越的な関係を背景とした言動」であることが要件の一つですが、指針は上司からの言動に限らず、<strong>「同僚又は部下からの集団による行為で、これに抵抗又は拒絶することが困難であるもの」</strong>も含むとしています。
          同僚の陰口であっても、集団で行われ、本人が抵抗しにくい状況であれば、パワハラに当たる可能性があります。一人の同僚の一度の発言など、要件に当たらない場合でも、就業環境の問題として会社に相談することはできます。
        </p>

        <h2>受けたパワハラの内容（厚生労働省 令和5年度調査）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">受けた行為</th>
                <th className="p-3 text-right">令和5年度</th>
                <th className="p-3 text-right rounded-tr-lg">令和2年度</th>
              </tr>
            </thead>
            <tbody>
              {KINDS.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right font-bold">{x.r5}%</td>
                  <td className="p-3 text-right">{x.r2}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※厚生労働省 令和5年度 職場のハラスメントに関する実態調査 報告書 図表137（過去3年間にパワハラを受けた人・令和5年度 n=1,546／令和2年度 n=2,508・複数回答）。調査は2024年1月に全国の20〜64歳の労働者8,000人を対象にインターネットで実施されました。
        </p>
        <p className="mb-10">
          暴言・侮辱などの精神的な攻撃が48.5%で最も多く、隔離・仲間外し・無視（人間関係からの切り離し）は令和2年度の20.5%から27.8%へ7.3ポイント増えました（当サイト計算）。
          報告書では、人間関係からの切り離しと個の侵害は、女性の方が男性より割合が高いとされています。パワハラを受けた人の心身への影響としては「怒りや不満、不安などを感じた」68.5%、「仕事に対する意欲が減退した」61.1%、「眠れなくなった」25.0%が挙げられています（図表153）。
        </p>

        <h2>パワハラを受けた後の行動</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">受けた後の行動（主な項目）</th>
                <th className="p-3 text-right rounded-tr-lg">割合</th>
              </tr>
            </thead>
            <tbody>
              {ACTIONS.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right">{x.v}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※同 報告書 図表160（令和5年度 n=1,546・複数回答）。報告書の注記では、「会社を退職した」と回答した人には、その後転職や再就職をした人のみが含まれ、現在無業になっている人は調査対象外とされています。
        </p>
        <p className="mb-10">
          最も多いのは「何もしなかった」36.9%で、その理由は「何をしても解決にならないと思ったから」が65.6%でした（概要版）。社内の相談窓口に相談した人は4.5%、公的な機関に相談した人は3.1%で、相談窓口の利用はまだ少ない状況です。
          一方で14.9%が会社を退職しており、我慢を続けた結果として退職に至るケースも少なくないことがうかがえます。
        </p>

        <h2>悪口が聞こえるときの対処の手順</h2>
        <div className="space-y-4 mb-10">
          {[
            { t: "1. 日時・場所・発言者・言葉を記録する", d: "聞こえた悪口の内容を、日付ごとにメモやメールの下書きなどで残します。周りにいた人、自分がどう感じたか、体調への影響もあわせて書いておくと、相談のときに事実関係を説明しやすくなります。" },
            { t: "2. 信頼できる上司・人事部門・社内の相談窓口に相談する", d: "事業主には、パワハラの相談に応じて適切に対応するための体制を整える義務があります（労働施策総合推進法 第31条第1項）。相談したことを理由とする解雇その他の不利益な取扱いは、同条第2項で禁止されています。" },
            { t: "3. 社内で解決しなければ社外の窓口を使う", d: "都道府県労働局などの総合労働相談コーナー（全国378か所）は、予約不要・無料で相談できます。労働局長による助言・指導や、紛争調整委員会によるあっせん・調停の制度もあります。" },
            { t: "4. 心身に影響が出ていれば休む・受診する", d: "眠れない、出勤がつらいなどの状態が続く場合は、医療機関の受診や、こころの耳の電話・SNS相談の利用を検討してください。休職や退職の判断は、体調を優先して行うことが大切です。" },
          ].map((x) => (
            <div key={x.t} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">{x.t}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{x.d}</p>
            </div>
          ))}
        </div>

        <h2>労働局に寄せられる相談の件数（令和7年度）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className="p-3 text-right rounded-tr-lg">件数</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["総合労働相談件数", "1,198,010件"],
                ["民事上の個別労働紛争の相談のうち「いじめ・嫌がらせ」", "55,614件（14年連続で主な相談内容の最多）"],
                ["助言・指導の申出のうち「いじめ・嫌がらせ」", "1,163件"],
                ["あっせんの申請のうち「いじめ・嫌がらせ」", "868件"],
                ["労働施策総合推進法のパワハラ関係の相談", "77,514件"],
              ].map((r) => (
                <tr key={r[0]} className="border-b border-gray-100">
                  <td className="p-3">{r[0]}</td>
                  <td className="p-3 text-right">{r[1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          ※厚生労働省 令和7年度 個別労働紛争解決制度の施行状況（令和8年7月7日公表）、令和7年度 都道府県労働局雇用環境・均等部（室）での法施行状況。労働施策総合推進法に規定するパワハラの相談は「いじめ・嫌がらせ」の件数には含まれず、別に集計されています。
        </p>

        <h2>人間関係を理由に転職を考えるとき</h2>
        <p className="mb-4">
          雇用動向調査（令和7年）では、転職入職者が前職を辞めた理由のうち「職場の人間関係が好ましくなかった」は男性8.9%、女性11.5%でした（表5）。女性では「労働時間、休日等の労働条件が悪かった」12.9%に次いで2番目に多い理由です。
        </p>
        <p className="mb-10">
          社内で相談しても状況が変わらない場合、転職は現実的な選択肢の一つです。面接で退職理由を聞かれたときは、悪口の内容を詳しく話すよりも、職場の状況を事実として短く伝え、次の職場で取り組みたいことを中心に説明すると伝わりやすくなります。
          仕事を与えられないなど別の形の扱いについては<Link href="/knowledge/shigoto-hosareru/" className={link}>仕事を干されたときに確認すること</Link>、職場選びの目安は<Link href="/knowledge/yasumi-ooi-kyuryo-ii-shigoto/" className={link}>休みが多くて給料がいい仕事</Link>にまとめています。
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
          <li><Link href="/knowledge/joushi-atari-ga-tsuyoi/" className={link}>上司の当たりが強いと感じるとき</Link></li>
          <li><Link href="/knowledge/shigoto-hosareru/" className={link}>仕事を干されたときに確認すること</Link></li>
          <li><Link href="/knowledge/yasumi-ooi-kyuryo-ii-shigoto/" className={link}>休みが多くて給料がいい仕事</Link></li>
          <li><Link href="/knowledge/stress-nai-shigoto/" className={link}>ストレスの少ない仕事</Link></li>
          <li><Link href="/knowledge/black-kigyo-tokucho/" className={link}>ブラック企業の特徴</Link></li>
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
