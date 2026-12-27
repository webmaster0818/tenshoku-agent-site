import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta from "@/components/FelmatCta";
import AgentHero from "@/components/AgentHero";

export const metadata: Metadata = {
  title: "第二新卒エージェントneoの口コミ・評判は？公式の声204件とみん評5件を集計【2026年】",
  description: "第二新卒エージェントneoの口コミ・評判を、公式サイトの利用者の声204件、みん評5件(2.71)、コエテコキャリア2件(3.8)から当サイトが集計しました。評価された点、不満の内容、面談場所、規約上の注意点を2026年12月16日の確認値でご説明します。",
  alternates: { canonical: "/review/daini-agent-neo/" },
};

const faqData = [
  {
    "q": "第二新卒エージェントneoの利用に費用はかかりますか？",
    "a": "求職者の利用は無料です。採用企業側が報酬を負担する人材紹介の標準モデルです。"
  },
  {
    "q": "高卒・中退でも利用できますか？",
    "a": "公式サイトの学歴区分に「大学中退・高卒・高校中退・中卒」が明示されており(2026年12月16日確認)、学歴を問わず支援対象としています。"
  },
  {
    "q": "第二新卒エージェントneoの口コミで多い不満は何ですか？",
    "a": "みん評(5件)では、担当者の話し方が合わないこと、希望職種の求人が少なく全件への応募を促されたことが挙げられています。コエテコキャリア(2件)では、求人の質や面接対策は完璧とまでは言えないという内容があります。件数が少ないため、全体の傾向とは限りません(2026年12月16日確認)。"
  },
  {
    "q": "相談だけの利用や、途中での利用停止はできますか？",
    "a": "公式サイトのよくあるご質問では、就職や転職を決めていない段階での相談も受け付けると案内されています。利用を停止する場合は担当のキャリアアドバイザーに連絡し、登録情報は本人確認の後に削除されます(2026年12月16日確認)。"
  },
  {
    "q": "他の20代特化エージェントとどう使い分ければいいですか？",
    "a": "学歴・経歴に不安がある場合の幅広い受け入れが第二新卒エージェントneoの特徴です。大手グループ基盤のマイナビジョブ20's、オーダーメイド型のUZUZと2〜3社併用して、求人と担当者の相性を比較するのがおすすめです。"
  },
  {
    "q": "第二新卒エージェントneoを退会するにはどうすればよいですか？",
    "a": "運営会社の情報サイト「キャリアトラス」によると、面談を受けたことがある場合は面談担当者へのLINE・メール・電話、お問い合わせフォーム、代表番号(0120-934-016)のいずれかで連絡します。面談を受けていない場合は、お問い合わせフォームか代表番号で連絡します。登録情報は本人確認の後に削除されると、公式サイトのよくあるご質問で案内されています(2026年12月27日確認)。"
  },
  {
    "q": "連絡がしつこいと感じたらどうすればよいですか？",
    "a": "運営会社の記事は、面談の回数に制限がなくやり取りが多くなりやすいため、「連絡はLINEかメールで」など連絡手段や時間帯の希望を担当者に伝えるよう案内しています。利用規約にも、就職活動を続ける意向を確かめるために連絡する場合があると定められています。利用をやめる場合は申し出により終了すると規約に定められています(2026年12月27日確認)。"
  }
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

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <Breadcrumb
        items={[
          { name: "エージェント一覧", href: "/review/" },
          { name: "第二新卒エージェントneoの評判・特徴" },
        ]}
      />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            第二新卒エージェントneoの口コミ・評判は？公式の声204件とみん評5件を集計【2026年】
          </h1>
          <p className="text-text-secondary leading-relaxed">第二新卒エージェントneoは、株式会社ネオキャリアが運営する20代向けの就活・転職支援サービスです。第二新卒だけでなく、既卒・フリーター・高卒・中退など、学歴や就業状況を問わない幅広い受け入れを明確に打ち出しているのが特徴です。当サイトでは、公式サイトに掲載されている利用者の声204件と、第三者の口コミサイト2つの内容を集計し、評価されている点と不満の内容を整理しました。</p>
        </div>

        <AgentHero slug="daini-agent-neo" />


        <div className="bg-teal/5 rounded-2xl p-5 sm:p-6 mb-10 border border-teal/15">
          <p className="font-bold text-teal mb-2 text-lg">この記事の要点</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li className="flex items-start gap-2"><span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span><span><strong>口コミの傾向</strong>：第三者サイトの評価はみん評2.71(5件)、コエテコキャリア3.8(2件)です。書類添削や面接対策の丁寧さが評価される一方、担当者の話し方や求人の少なさへの不満があります。件数は合計7件と少数です。</span></li>
            <li className="flex items-start gap-2"><span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span><span><strong>第二新卒・既卒・フリーター・高卒など20代を幅広く支援しています</strong>。学歴選択肢に「大学中退・高卒・高校中退・中卒」まで用意されています。</span></li>
            <li className="flex items-start gap-2"><span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span><span><strong>就業状況を問わず登録可能</strong>です(正社員・未就業・就業経験なし・派遣・アルバイト・契約社員)。</span></li>
            <li className="flex items-start gap-2"><span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span><span><strong>電話相談窓口(平日9:00-19:00)</strong>があり、利用は無料です。</span></li>
          </ul>
        </div>

        <h2>第二新卒エージェントneoの基本データ【2026年12月27日確認】</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">サービス名</th><td className="px-3 py-2 border-b">第二新卒エージェントneo(20代の就活・転職支援サービス)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">運営会社</th><td className="px-3 py-2 border-b">株式会社ネオキャリア</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">対象</th><td className="px-3 py-2 border-b">20代(第二新卒・既卒・フリーター・高卒・中退者を含む)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">対象学歴</th><td className="px-3 py-2 border-b">大学・大学院卒/大学中退/高卒/高校中退/中卒(公式サイトの検索区分)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">受付</th><td className="px-3 py-2 border-b">電話受付 0120-934-016(平日9:00〜19:00)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">許可番号</th><td className="px-3 py-2 border-b">有料職業紹介事業 13-ユ-070309(運営会社の情報サイト「キャリアトラス」の記載)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">公開求人数</th><td className="px-3 py-2 border-b">779件(公式サイトの求人検索の全件表示。非公開の求人は含みません)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">拠点</th><td className="px-3 py-2 border-b">東京本社(新宿区西新宿)・大阪支社(北区曽根崎新地)・福岡支社(博多区博多駅中央街)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">料金</th><td className="px-3 py-2 border-b">求職者は無料</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">公式サイト</th><td className="px-3 py-2 border-b">daini-agent.jp</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">出典：第二新卒エージェントneo公式サイト(<a href="https://www.daini-agent.jp/company" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">会社概要</a>・<a href="https://www.daini-agent.jp/joboffer" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">求人検索</a>)、許可番号は<a href="https://www.neo-career.co.jp/careertrus/tenshoku_dainishinsotsuagentneo_hyoban" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">株式会社ネオキャリア「キャリアトラス」</a>(2026年12月25日更新)。いずれも2026年12月27日確認。求人数は日々変わります。当サイトでは口コミ・数値の創作は行っていません。</p>

        <h2>第二新卒エージェントneoの特徴(公式公表ベース)</h2>
        <div className="space-y-4 mb-8">
          <div className="card-hover p-5"><h3 className="font-bold text-navy mb-1 text-sm">学歴不問の明確な受け入れ設計</h3><p className="text-sm text-text-secondary leading-relaxed">学歴選択肢に中卒・高校中退まで含まれており、学歴に不安がある人でも申し込みやすい構成が公式サイト上で明示されています。</p></div>
          <div className="card-hover p-5"><h3 className="font-bold text-navy mb-1 text-sm">就業状況を問わない登録導線</h3><p className="text-sm text-text-secondary leading-relaxed">正社員・未就業・就業経験なし・派遣・アルバイト・契約社員と、あらゆる就業状況からの検索・登録に対応しています。</p></div>
          <div className="card-hover p-5"><h3 className="font-bold text-navy mb-1 text-sm">人材大手ネオキャリアの運営</h3><p className="text-sm text-text-secondary leading-relaxed">運営のネオキャリアは人材サービスを幅広く展開する企業で、20代若手領域の支援ノウハウを持ちます。</p></div>
        </div>

        <h2>第三者サイトでの第二新卒エージェントneoの評判</h2>
        <div className="glass-card p-6 mb-4">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>口コミサイト「コエテコキャリア」(GMOメディア株式会社運営)の第二新卒エージェントneoのページでは、口コミは2件、総合評価は5点満点中3.8です(★4が1件、★3が1件)。</li>
            <li>1件は、社会人経験の少ない人に合う求人が多いという内容です。もう1件は、入社後も電話で長く相談に応じてもらえた点を他社より優れていると評価する一方で、求人の質や面接対策は完璧とまでは言えないと述べています。</li>
            <li>件数が2件と少ないため、サービス全体の傾向を示すものではありません。コエテコキャリアは、無料登録・面談後の口コミ投稿にAmazonギフトカードを進呈するキャンペーンを案内しています。</li>
          </ul>
        </div>
        <p className="text-xs text-text-muted mb-8">出典：<a href="https://coeteco.jp/career/job_change/daini-agent-neo" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">コエテコキャリア「第二新卒エージェントneoの評判・口コミ」</a>(2026年12月16日取得)。同ページに運営会社が株式会社ネオキャリア、URLがdaini-agent.jpと記載されていることを確認しています。件数・評価は取得日時点の値で、口コミ本文は転載せず当サイトで傾向を要約しています。</p>

        <h3 className="font-bold text-navy mt-6 mb-3">みん評の口コミ5件の内容</h3>
        <p className="text-sm text-text-secondary leading-relaxed mb-3">「みん評」の総合評価は5点満点中2.71、口コミは5件です。投稿時期は2023年7月から2024年3月で、2024年4月以降の投稿はありません。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead><tr><th className="bg-gray-50 text-left px-3 py-2 border-b">投稿時期</th><th className="bg-gray-50 text-left px-3 py-2 border-b">評価</th><th className="bg-gray-50 text-left px-3 py-2 border-b">内容の要約</th></tr></thead>
            <tbody>
              <tr><td className="px-3 py-2 border-b">2024年3月</td><td className="px-3 py-2 border-b">評価なし</td><td className="px-3 py-2 border-b">担当者の話し方が友人のようで合わないと感じ、希望職種の求人が少ないため全件に応募するよう促されたという不満です。</td></tr>
              <tr><td className="px-3 py-2 border-b">2023年12月</td><td className="px-3 py-2 border-b">4.0</td><td className="px-3 py-2 border-b">経歴に自信がなくても丁寧に対応され、面談や書類添削が役立ったという内容です。希望に合わない求人もあったと述べています。</td></tr>
              <tr><td className="px-3 py-2 border-b">2023年8月</td><td className="px-3 py-2 border-b">5.0</td><td className="px-3 py-2 border-b">電話・LINE・Web通話で相談でき、書類の添削を通じて転職の軸や強みを整理できたという内容です。</td></tr>
              <tr><td className="px-3 py-2 border-b">2023年8月</td><td className="px-3 py-2 border-b">4.0</td><td className="px-3 py-2 border-b">短期間で退職した後に利用し、別の業界へ移りたい若手に向くと評価しています。</td></tr>
              <tr><td className="px-3 py-2 border-b">2023年7月</td><td className="px-3 py-2 border-b">4.0</td><td className="px-3 py-2 border-b">第二新卒向けの求人が多く、企業の説明と面接前の対策が分かりやすかったという内容です。</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">出典：<a href="https://minhyo.jp/daini-agent" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">みん評「第二新卒エージェントneoの口コミ・評判」</a>(2026年12月16日取得・全5件を確認)。口コミ本文は転載せず、当サイトで要約しています。みん評は、サイトの性質上、厳しい声が多くなると案内しています。</p>

        <h2>公式サイトの利用者の声204件の集計</h2>
        <p className="text-sm text-text-secondary leading-relaxed mb-3">公式サイトには、内定を得た利用者へのアンケートが「利用者の声」として掲載されています。当サイトで全9ページ・204件を確認し、「サービスを使ってよかった点」の回答を語句で分類しました。1件が複数の項目に当てはまる場合があります。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead><tr><th className="bg-gray-50 text-left px-3 py-2 border-b">よかった点として挙げられた内容</th><th className="bg-gray-50 text-left px-3 py-2 border-b">件数(204件中)</th></tr></thead>
            <tbody>
              <tr><td className="px-3 py-2 border-b">求人・企業の紹介や、企業情報の提供</td><td className="px-3 py-2 border-b">81件(40%)</td></tr>
              <tr><td className="px-3 py-2 border-b">相談のしやすさ・親身さ・丁寧さ</td><td className="px-3 py-2 border-b">68件(33%)</td></tr>
              <tr><td className="px-3 py-2 border-b">面接対策など、面接に関するもの</td><td className="px-3 py-2 border-b">57件(28%)</td></tr>
              <tr><td className="px-3 py-2 border-b">連絡・日程調整・対応の早さ</td><td className="px-3 py-2 border-b">40件(20%)</td></tr>
              <tr><td className="px-3 py-2 border-b">履歴書・職務経歴書・志望動機などの書類</td><td className="px-3 py-2 border-b">21件(10%)</td></tr>
            </tbody>
          </table>
        </div>
        <ul className="space-y-1 text-sm text-text-secondary list-disc pl-5 mb-3">
          <li>利用者満足度は5.0が193件、4.0が9件、3.0が2件です。3.0を付けた2件も、よかった点の欄には面接先の情報や不採用理由の共有を挙げています。</li>
          <li>年齢の記載がある198件の中央値は23歳です。20〜24歳が126件、25〜29歳が59件、19歳以下が12件、30歳以上が1件でした。</li>
          <li>公式サイトの声は運営会社が選んで掲載したものです。不満の内容は含まれにくいため、上記の第三者サイトの口コミとあわせてご覧ください。掲載時期の記載は確認できませんでした。</li>
        </ul>
        <p className="text-xs text-text-muted mb-8">出典：<a href="https://www.daini-agent.jp/user-voices" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第二新卒エージェントneo公式サイト「利用者の声」</a>(2026年12月16日に全9ページを確認し、当サイトで集計)。分類は当サイトが語句で数えたもので、公式の集計ではありません。</p>

        <h2>運営会社が公表している実績と、その条件</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead><tr><th className="bg-gray-50 text-left px-3 py-2 border-b">項目</th><th className="bg-gray-50 text-left px-3 py-2 border-b">公表値</th><th className="bg-gray-50 text-left px-3 py-2 border-b">条件・注記</th></tr></thead>
            <tbody>
              <tr><td className="px-3 py-2 border-b">内定までの期間</td><td className="px-3 py-2 border-b">最短2日・平均26日</td><td className="px-3 py-2 border-b">2023年3月1日〜2024年2月29日に内定を得た利用者の実績</td></tr>
              <tr><td className="px-3 py-2 border-b">書類選考の通過率</td><td className="px-3 py-2 border-b">94.7%</td><td className="px-3 py-2 border-b">2023年3月1日〜2024年2月29日に面談した利用者の実績</td></tr>
              <tr><td className="px-3 py-2 border-b">就業経験なしからの就職・転職支援</td><td className="px-3 py-2 border-b">10,000人以上</td><td className="px-3 py-2 border-b">公式サイト「よくあるご質問」の記載。集計期間の記載は確認できませんでした</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">出典：<a href="https://www.neo-career.co.jp/careertrus/tenshoku_dainishinsotsuagentneo_hyoban" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">株式会社ネオキャリア「キャリアトラス」</a>(2026年12月11日更新)、<a href="https://www.daini-agent.jp/faq" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">公式サイト「よくあるご質問」</a>。いずれも2026年12月27日確認(キャリアトラスは2026年12月25日更新)。期間は2024年2月までの実績で、現在の数値とは異なる場合があります。</p>

        <h2>公開求人数の比較【2026年12月27日 当サイト調べ】</h2>
        <p className="text-sm text-text-secondary leading-relaxed mb-3">20代向けの就職・転職支援サービスについて、各社の公式サイトの求人検索に表示された件数を当サイトで確認しました。公開されている求人は一部で、各社とも登録後に非公開の求人を紹介すると案内しています。件数が多いことと、自分に合う求人を紹介されやすいことは同じではありませんので、目安としてご覧ください。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead><tr><th className="bg-gray-50 text-left px-3 py-2 border-b">サービス</th><th className="bg-gray-50 text-left px-3 py-2 border-b">公開求人数</th><th className="bg-gray-50 text-left px-3 py-2 border-b">条件・注記</th></tr></thead>
            <tbody>
              <tr><td className="px-3 py-2 border-b">第二新卒エージェントneo</td><td className="px-3 py-2 border-b">779件</td><td className="px-3 py-2 border-b">求人検索の全件表示。公式サイトのよくあるご質問では、取引企業は約10,000社と案内されています</td></tr>
              <tr><td className="px-3 py-2 border-b">ハタラクティブ</td><td className="px-3 py-2 border-b">6,455件</td><td className="px-3 py-2 border-b">求人検索の結果(募集終了を除く)</td></tr>
              <tr><td className="px-3 py-2 border-b"><a href="/review/mynavi-job20s/" className="text-teal underline">マイナビジョブ20's</a></td><td className="px-3 py-2 border-b">全件は確認できず</td><td className="px-3 py-2 border-b">全件の件数表示がなく、「職種未経験OK」で絞り込んだ検索結果は5,545件でした</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">出典：<a href="https://www.daini-agent.jp/joboffer" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">第二新卒エージェントneo「求人検索」</a>、<a href="https://hataractive.jp/joboffers/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">ハタラクティブ「求人検索」</a>、<a href="https://mynavi-job20s.jp/jobs?cat=job_fea:6" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">マイナビジョブ20's「求人検索(職種未経験OK)」</a>(いずれも2026年12月27日確認)。求人数は日々変わります。</p>

        <h2>登録前に確認したい点</h2>
        <ul className="space-y-2 text-sm text-text-secondary list-disc pl-5 mb-3">
          <li><strong>面談の場所</strong>：公式サイトの「就職相談場所」と会社概要には、東京本社(JR新宿駅南口から徒歩5分)・大阪支社(西梅田駅9番出口から徒歩1分)・福岡支社(博多駅直結)の3か所が掲載されています(2026年12月27日確認)。一方、運営会社の情報サイト「キャリアトラス」では、対面の面談は東京・大阪と案内されています。福岡などで対面の面談を希望する場合は、予約時にご確認ください。WEB面談も選べます。</li>
          <li><strong>面談中の会話</strong>：利用規約には、面談中に個人情報が周囲に聞こえる、または見える場合があり、利用者は同意のうえで面談を受けると定められています。持病など周囲に聞かれたくない事情がある場合は、WEB面談や電話での相談をご検討ください。</li>
          <li><strong>提出書類</strong>：提出した履歴書・職務経歴書は返却されず、申し出により削除すると定められています。</li>
          <li><strong>サービスの継続</strong>：規約では、適合する求人の発生が見込まれると判断される限り提供すると定められています。連絡が途切れた場合は、担当者またはお問い合わせ窓口に継続の意向をお伝えください。</li>
        </ul>
        <p className="text-xs text-text-muted mb-8">出典：<a href="https://www.daini-agent.jp/terms" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">就職・転職支援サービス利用規約</a>、<a href="https://www.daini-agent.jp/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">公式サイト</a>の就職相談場所、<a href="https://www.daini-agent.jp/company" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">会社概要</a>(2026年12月27日確認)。</p>

        <h2>「やばい」「しつこい」と言われる理由と、規約上の扱い</h2>
        <p className="text-sm text-text-secondary leading-relaxed mb-3">検索では「やばい」「しつこい」という語が一緒に調べられています。当サイトでは、運営会社自身の記事と利用規約で確認できる範囲に限ってご説明します。</p>
        <ul className="space-y-2 text-sm text-text-secondary list-disc pl-5 mb-3">
          <li><strong>運営会社の記事が紹介している不満</strong>：運営会社ネオキャリアの情報サイト「キャリアトラス」は、Googleマップの口コミから、選考に進む段階で連絡が途絶えたこと、担当者の態度が高圧的に感じられたこと、面談中に周囲の声が聞こえたことの3点を、悪い評判として紹介しています。件数の記載はなく、全体の傾向を示すものではありません。</li>
          <li><strong>面談中の声について</strong>：利用規約には、面談中に個人情報が周囲に聞こえる、または見える場合があり、同意のうえで面談を受けると定められています。上の3点のうち、この点は規約でもあらかじめ示されています。</li>
          <li><strong>連絡の多さについて</strong>：同じ記事は、面談の回数に制限がなく担当者とのやり取りが多くなりやすいため、連絡手段や時間帯の希望を担当者に伝えるよう案内しています。また規約には、就職活動を続ける意向を確かめるために、運営会社から連絡する場合があると定められています。</li>
          <li><strong>連絡が途絶えた場合</strong>：規約では、適合する求人の発生が見込まれると判断する限りサービスを提供すると定められています。連絡が止まった場合は、担当者またはお問い合わせ窓口に、続ける意向をお伝えください。担当者の変更は、やり取りの中で希望を伝えれば受け付けると、運営会社の記事で案内されています。</li>
        </ul>
        <h3 className="font-bold text-navy mt-6 mb-3">退会・利用停止の方法</h3>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead><tr><th className="bg-gray-50 text-left px-3 py-2 border-b">状況</th><th className="bg-gray-50 text-left px-3 py-2 border-b">連絡方法</th></tr></thead>
            <tbody>
              <tr><td className="px-3 py-2 border-b">面談を受けたことがある</td><td className="px-3 py-2 border-b">面談担当者へのLINE・メール・電話、お問い合わせフォーム、代表番号(0120-934-016)への電話</td></tr>
              <tr><td className="px-3 py-2 border-b">面談を受けていない</td><td className="px-3 py-2 border-b">お問い合わせフォーム、代表番号(0120-934-016)への電話</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-text-secondary leading-relaxed mb-3">公式サイトのよくあるご質問では、利用を停止する場合は担当のキャリアアドバイザーに連絡し、本人確認の後に登録情報が削除されると案内されています。</p>
        <p className="text-xs text-text-muted mb-8">出典：<a href="https://www.neo-career.co.jp/careertrus/tenshoku_dainishinsotsuagentneo_hyoban" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">株式会社ネオキャリア「キャリアトラス」</a>(2026年12月25日更新)、<a href="https://www.daini-agent.jp/terms" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">就職・転職支援サービス利用規約</a>、<a href="https://www.daini-agent.jp/faq" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">公式サイト「よくあるご質問」</a>(いずれも2026年12月27日確認)。キャリアトラスは運営会社自身の記事です。口コミ本文は転載せず、当サイトで要約しています。</p>

        <FelmatCta slug="daini-agent-neo" heading="第二新卒エージェントneo公式サイトで就職・転職の相談をする" note="20代の就職・転職支援サービスです。利用は無料です。" />

        <h2>第二新卒エージェントneoが向いている人・向いていない人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">向いている人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>高卒・中退など学歴に不安があり正社員を目指したい20代</li>
              <li>フリーター・ニートから就職活動を始めたい人</li>
              <li>電話で相談しながら進めたい人</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">他サービスの方が合う人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>大卒でキャリアアップ転職をしたい20代 →<a href="/review/mynavi-job20s/" className="text-teal underline">マイナビジョブ20's</a>などとの併用をおすすめします</li>
              <li>30代以上 →総合型の転職エージェントをおすすめします</li>
            </ul>
          </div>
        </div>

        <h2>第二新卒エージェントneo よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <h2>まとめ</h2>
        <p>第二新卒エージェントneoの口コミは、書類添削や面接対策の丁寧さを評価する声と、担当者との相性や求人の少なさへの不満に分かれています。学歴・就業状況を問わない幅広い受け入れを掲げる20代特化の就職・転職支援サービスです。高卒・中退・フリーターからの正社員就職の相談先として選択肢になり、利用は無料です。20代特化型のサービスを複数併用し、相性を比較することをおすすめします。</p>

        <FelmatCta slug="daini-agent-neo" heading="第二新卒エージェントneo公式サイトで就職・転職の相談をする" note="20代の就職・転職支援サービスです。利用は無料です。" />

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <Link href="/review/uzuz/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              UZUZ(第二の就活)の詳細
            </Link>
            <Link href="/review/mynavi-job20s/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              マイナビジョブ20'sの詳細
            </Link>
            <Link href="/type/second-new-grad/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              第二新卒向けエージェントまとめ
            </Link>
            <Link href="/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              ランキングTOPへ
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
