import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/mensetsu-shitsumon-kotaekata/" },
  title: "転職の面接でよく聞かれる質問と答え方｜労働局が示す13の質問と、企業が尋ねてはいけない14事項【厚生労働省の資料で確認】",
  description:
    "転職の面接でよく聞かれる質問と答え方を、労働局・ハローワークの面接資料と厚生労働省の統計で整理しました。青森労働局が挙げる13の質問ごとの答え方の要点、企業が採用選考で重視する点（若年者雇用実態調査）、面接で尋ねてはいけない14事項と、令和6年度にハローワークが把握した854件の指摘を掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "転職の面接でよく聞かれる質問と答え方｜労働局が示す13の質問と尋ねてはいけない14事項",
    description: "労働局・ハローワークの面接資料と厚生労働省の統計で、面接の質問と答え方を整理しています。",
  },
};

const CHECKED = "2026年12月13日";
const link = "text-teal font-bold hover:underline";

// 青森労働局「面接試験の受け方」（令和6年12月）第6 面接試験でよくある質問（原文）
// 「確かめたいこと」「答え方の要点」は当サイトの整理
const QUESTIONS = [
  { q: "退職理由をお聞かせください。", aim: "同じ理由で早期に辞めないか", tip: "事実を短く述べ、次の職場で実現したいことにつなげます。前職の批判で終わらせないことが要点です。" },
  { q: "志望動機についてお聞かせください。", aim: "この会社・仕事を選んだ根拠", tip: "求人票や会社の公表情報のどこに関心を持ったかを、自分の経験と結び付けて述べます。" },
  { q: "当社を選んだポイントはなんですか。", aim: "同業他社との違いを理解しているか", tip: "事業内容・取引先・働き方など、他社と比べて選んだ点を1〜2つに絞ります。" },
  { q: "この職種があなたに適していると思う理由をお聞かせください。", aim: "職務と経験・適性の一致", tip: "これまでの業務で担当した内容と、応募職種の業務の共通点を具体的に挙げます。" },
  { q: "希望する職種に就けなかった場合はどうしますか。", aim: "配属の柔軟性", tip: "受け入れられる範囲と、譲れない条件があればその理由を正直に伝えます。" },
  { q: "自己ＰＲをしてください。", aim: "入社後に発揮できる強み", tip: "強みを1つに絞り、裏付けとなる業務上の事実（担当範囲・期間・数字）を添えます。" },
  { q: "「これだけは誰にも負けない」というものがありますか。", aim: "自己評価の根拠", tip: "比べる相手や範囲を限定し、継続してきた行動で示します。" },
  { q: "あなたの長所と短所をお聞かせください。", aim: "自己理解と改善の姿勢", tip: "短所は業務への影響と、改善のために続けている工夫をあわせて述べます。" },
  { q: "あなたのキャリアに足りないものはなんですか。", aim: "課題の認識と学ぶ姿勢", tip: "不足している経験・知識を認めたうえで、入社後や現在の学習計画を伝えます。" },
  { q: "仕事をする上で大切なものはなんですか。", aim: "仕事の進め方・価値観の相性", tip: "抽象的な言葉だけでなく、そう考えるようになった業務上の出来事を添えます。" },
  { q: "仕事で何か失敗したことはありますか。", aim: "失敗への対処と再発防止", tip: "失敗の内容・その後の対応・再発防止のために変えたことの順で述べます。" },
  { q: "あなたは、当社にどのような貢献ができますか。", aim: "即戦力として期待できる範囲", tip: "応募職種の業務のうち、入社直後から担える部分と、時間をかけて身に付ける部分を分けて伝えます。" },
  { q: "この業界の現状と将来についてどう考えていますか。", aim: "業界研究の深さ", tip: "公的統計や会社の決算資料など、確認できる情報をもとに自分の見方を述べます。" },
];

// 厚生労働省「公正な採用選考の基本」就職差別につながるおそれがある14事項（原文）
const JIKOU = [
  { g: "本人に責任のない事項の把握", items: ["本籍・出生地に関すること", "家族に関すること（職業、続柄、健康、病歴、地位、学歴、収入、資産など）", "住宅状況に関すること（間取り、部屋数、住宅の種類、近隣の施設など）", "生活環境・家庭環境などに関すること"] },
  { g: "本来自由であるべき事項（思想・信条にかかわること）の把握", items: ["宗教に関すること", "支持政党に関すること", "人生観、生活信条などに関すること", "尊敬する人物に関すること", "思想に関すること", "労働組合（加入状況や活動歴など）、学生運動などの社会運動に関すること", "購読新聞・雑誌・愛読書などに関すること"] },
  { g: "採用選考の方法", items: ["身元調査などの実施", "本人の適性・能力に関係ない事項を含んだ応募書類の使用", "合理的・客観的に必要性が認められない採用選考時の健康診断の実施"] },
];

// 厚生労働省「令和5年 若年者雇用実態調査」表4 若年正社員の採用選考にあたり重視した点（複数回答・中途採用者／新規学卒者）
const JUUSHI = [
  { k: "職業意識・勤労意欲・チャレンジ精神", mid: 72.7, new: 79.3 },
  { k: "コミュニケーション能力", mid: 66.9, new: 74.8 },
  { k: "マナー・社会常識", mid: 58.1, new: 58.6 },
  { k: "業務に役立つ職業経験・訓練経験", mid: 42.3, new: 14.7 },
];

const faqData = [
  {
    q: "転職の面接で特によく聞かれる質問は何ですか？",
    a: "ハローワーク米沢が管内の事業所に行ったアンケートでは、面接での質問の「上位3つは志望動機、職務経歴、退職理由」でした（調査年は資料に記載なし）。青森労働局の資料でも、よくある質問の1番目に退職理由、2番目に志望動機が挙げられています。",
  },
  {
    q: "退職理由は正直に答えるべきですか？",
    a: "事実と違う内容を答えるのは避けるべきです。青森労働局「面接試験の受け方」は、退職理由について「面接試験で事実と違うことを言うのはいけないことです」と書いています。前職への不満が理由の場合も、事実を簡潔に述べたうえで、次の職場で取り組みたいことを中心に話すとよいでしょう。",
  },
  {
    q: "中途採用の面接で企業は何を重視していますか？",
    a: "厚生労働省「令和5年 若年者雇用実態調査」では、若年正社員を中途採用する事業所が選考で重視した点は「職業意識・勤労意欲・チャレンジ精神」72.7%、「コミュニケーション能力」66.9%、「マナー・社会常識」58.1%の順でした。「業務に役立つ職業経験・訓練経験」は42.3%で、新規学卒者の採用（14.7%）より高くなっています。",
  },
  {
    q: "面接で家族や尊敬する人物を聞かれたら答えなければいけませんか？",
    a: "家族に関すること、尊敬する人物に関すること、愛読書などは、厚生労働省が「就職差別につながるおそれがある」として示している14事項に含まれます。答える義務の有無を定めた規定はありませんが、応募者の適性・能力と関係のない質問であり、気になる場合はハローワークに相談できます。",
  },
  {
    q: "面接で尋ねてはいけない質問をされた例はどのくらいありますか？",
    a: "厚生労働省の公正採用選考特設サイトによると、令和6年度にハローワークで把握した、本人の適性・能力以外の事項を把握されたとの指摘は854件です。内訳は家族に関すること41.8%、思想・信条9.4%、住宅状況8.4%、本籍・出生地7.1%などで、「面接の空気を和らげるために聞いてしまうケースが多い」と説明されています。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const sources = [
  { label: "青森労働局「面接試験の受け方」（令和6年12月・第6 面接試験でよくある質問）", url: "https://jsite.mhlw.go.jp/aomori-roudoukyoku/content/contents/002105371.pdf" },
  { label: "ハローワーク米沢「面接対策」（管内事業所へのアンケート）", url: "https://jsite.mhlw.go.jp/yamagata-hellowork/content/contents/002350381.pdf" },
  { label: "厚生労働省「公正な採用選考の基本」", url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/newpage_56780.html" },
  { label: "厚生労働省 公正採用選考特設サイト「採用選考時に配慮すべき事項」（令和6年度の指摘854件の内訳）", url: "https://kouseisaiyou.mhlw.go.jp/consider.html" },
  { label: "e-Gov法令検索 職業安定法 第5条の5", url: "https://laws.e-gov.go.jp/law/322AC0000000141" },
  { label: "厚生労働省 職業紹介事業者、求人者、労働者の募集を行う者…等が均等待遇、労働条件等の明示、求職者等の個人情報の取扱い…等に関して適切に対処するための指針", url: "https://www.mhlw.go.jp/content/000924131.pdf" },
  { label: "厚生労働省「令和5年 若年者雇用実態調査の概況」事業所調査 表4", url: "https://www.mhlw.go.jp/toukei/list/dl/4-21c-jyakunenkoyou-r05_02.pdf" },
  { label: "厚生労働省「令和7年 転職者実態調査の概況」個人調査 表13-1", url: "https://www.mhlw.go.jp/toukei/list/dl/6-18c-r07-2-03.pdf" },
];

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "面接の質問と答え方" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            転職の面接でよく聞かれる質問と答え方｜労働局が示す13の質問と、企業が尋ねてはいけない14事項
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: "13問", l: "青森労働局が挙げる面接でよくある質問" },
              { v: "72.7%", l: "中途採用で「職業意識・勤労意欲」を重視した事業所（令和5年）" },
              { v: "14事項", l: "就職差別につながるおそれがある事項（厚生労働省）" },
              { v: "854件", l: "適性・能力以外の事項を把握されたとの指摘（令和6年度・ハローワーク）" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            転職の面接で特によく聞かれるのは、<strong>志望動機・職務経歴・退職理由</strong>です（ハローワーク米沢の事業所アンケート）。
            青森労働局の資料は、これらを含む13の質問を「よくある質問」として挙げ、事前に自分の考えをまとめておくよう勧めています。
            答え方の基本は、<strong>業務上の事実（担当範囲・期間・数字）を根拠に、入社後に何ができるかへつなげること</strong>です。
            一方で、家族・本籍・尊敬する人物・愛読書などは、厚生労働省が<strong>採用選考で尋ねるべきでない14事項</strong>に挙げています。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に、労働局・ハローワークの面接資料、厚生労働省の公正採用選考の資料と統計調査で確認した内容です。回答例は当サイトが整理した考え方で、特定の企業の選考結果を保証するものではありません。
          </p>
        </div>

        <h2>面接でよくある13の質問と答え方の要点</h2>
        <p>
          質問は青森労働局「面接試験の受け方」（令和6年12月）の原文です。「企業が確かめたいこと」と「答え方の要点」は、当サイトが質問の趣旨から整理したものです。
        </p>
        <div className="overflow-x-auto mb-4 mt-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">質問（原文）</th>
                <th className="p-3 text-left">企業が確かめたいこと</th>
                <th className="p-3 text-left rounded-tr-lg">答え方の要点</th>
              </tr>
            </thead>
            <tbody>
              {QUESTIONS.map((x, i) => (
                <tr key={x.q} className="border-b border-gray-100">
                  <td className="p-3">{i + 1}. {x.q}</td>
                  <td className="p-3">{x.aim}</td>
                  <td className="p-3">{x.tip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※質問は青森労働局「面接試験の受け方」第6 面接試験でよくある質問（{CHECKED}確認）。</p>
        <p className="mb-10">
          ハローワーク米沢の資料は、管内の事業所へのアンケート（回答率62.6%）の結果として「上位3つは志望動機、職務経歴、退職理由ですが、それ以外にも質問事項は多岐にわたります」と説明しています。
          退職理由について青森労働局の資料は「面接試験で事実と違うことを言うのはいけないことです」と書いており、前職の事情は事実のまま簡潔に伝えることが前提です。
          長所・短所の答え方は<Link href="/knowledge/mensetsu-tsuyomi-yowami/" className={link}>面接の強み・弱みの答え方</Link>、転職エージェントとの面談の準備は<Link href="/knowledge/interview-prep/" className={link}>転職エージェントとの面談</Link>にまとめています。
        </p>

        <h2>中途採用で企業が重視する点（若年者雇用実態調査）</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">重視した点（複数回答）</th>
                <th className="p-3 text-right">中途採用者</th>
                <th className="p-3 text-right rounded-tr-lg">新規学卒者</th>
              </tr>
            </thead>
            <tbody>
              {JUUSHI.map((x) => (
                <tr key={x.k} className="border-b border-gray-100">
                  <td className="p-3">{x.k}</td>
                  <td className="p-3 text-right">{x.mid.toFixed(1)}%</td>
                  <td className="p-3 text-right">{x.new.toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">
          ※厚生労働省「令和5年 若年者雇用実態調査の概況」事業所調査 表4（若年正社員の採用選考をした事業所＝100）。対象は15〜34歳の若年正社員の採用で、転職者全体の値ではありません。{CHECKED}確認。
        </p>
        <p className="mb-10">
          中途採用でも、最も多く重視されているのは経験そのものより<strong>職業意識・勤労意欲</strong>で、<strong>職業経験は新卒採用の約3倍の割合（42.3%と14.7%）</strong>で重視されています。
          志望動機や「当社にどのような貢献ができますか」への答えでは、意欲を言葉で述べるだけでなく、これまでの業務の事実で裏付けることが求められます。
          なお、転職した人が今の勤め先を選んだ理由は「仕事の内容・職種に満足がいくから」40.2%、「自分の技能・能力が活かせるから」38.4%が上位でした（令和7年 転職者実態調査 表13-1）。
        </p>

        <h2>企業が面接で尋ねてはいけない14事項</h2>
        <p>
          厚生労働省は、応募者の適性・能力と関係のない事項で採否を決めないよう、就職差別につながるおそれがある事項として次の14事項を挙げています（「これらに限られるわけではありません」と注記）。
        </p>
        {JIKOU.map((g) => (
          <div key={g.g} className="mb-4">
            <h3 className="font-bold text-navy text-sm mb-2">{g.g}</h3>
            <ul className="list-disc pl-6 text-sm space-y-1">
              {g.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </div>
        ))}
        <p className="mb-4">
          厚生労働省は「これらの事項は採用基準としないつもりでも、把握すれば結果としてどうしても採否決定に影響を与えることになってしまい、就職差別につながるおそれがあります」と説明しています。
          また、職業安定法 第5条の5と指針により、人種・民族・社会的身分・門地・本籍・出生地など社会的差別の原因となるおそれのある事項、思想及び信条、労働組合への加入状況の収集は、特別な職業上の必要性がある場合などを除き認められていません。
        </p>
        <p className="mb-10">
          令和6年度にハローワークが把握した「本人の適性・能力以外の事項を把握された」との指摘は<strong>854件</strong>で、内訳は家族に関すること41.8%、思想・信条9.4%、住宅状況8.4%、本籍・出生地7.1%などでした（公正採用選考特設サイト）。
          特設サイトは「面接の空気を和らげるために聞いてしまうケースが多いようです」と説明しています。こうした質問を受けて気になった場合は、最寄りのハローワークに相談できます。
          面接の前後で応募先とやり取りする際のメール文面は<Link href="/knowledge/email-template/" className={link}>転職活動のメール例文</Link>を参考にしてください。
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
          <li><Link href="/knowledge/mensetsu-tsuyomi-yowami/" className={link}>面接の強み・弱みの答え方</Link></li>
          <li><Link href="/knowledge/interview-prep/" className={link}>転職エージェントとの面談の準備</Link></li>
          <li><Link href="/knowledge/resume/" className={link}>職務経歴書の書き方</Link></li>
          <li><Link href="/knowledge/zangyo-shitakunai/" className={link}>残業したくないのはわがままか</Link></li>
          <li><Link href="/knowledge/keyence-dai2-shinsotsu/" className={link}>キーエンスに第二新卒で入れるか（応募資格の確認例）</Link></li>
          <li><Link href="/knowledge/how-to-choose/" className={link}>転職エージェントの選び方</Link></li>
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
