import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta from "@/components/FelmatCta";
import AgentHero from "@/components/AgentHero";

export const metadata: Metadata = {
  title: "お仕事ラボの評判は？薬剤師特化の転職・派遣サービスを解説【2026年】",
  description: "お仕事ラボは株式会社AXISが運営する薬剤師専門の転職・派遣サービスです。公開求人12,581件(2026年12月29日確認)の内訳、厚生労働省に登録された就職者数、派遣の賃金の平均を公的資料と公式情報で確認し、口コミの傾向とあわせて解説します。",
  alternates: { canonical: "/review/oshigoto-lab/" },
};

const faqData = [
  {
    "q": "お仕事ラボの利用に費用はかかりますか？",
    "a": "求職者の利用は無料です。3ステップで無料転職サポートに申し込めると公式に案内されています。"
  },
  {
    "q": "派遣薬剤師としても働けますか？",
    "a": "お仕事ラボは正社員・パート・派遣の3形態に対応しており、派遣のお仕事専用ページも公式サイトに用意されています。2025年4月〜2026年3月の実績では、派遣労働者数は41人、賃金の平均は1日8時間あたり20,692円です(公式の公開資料、2026年12月29日確認)。"
  },
  {
    "q": "求人はどのくらいありますか？",
    "a": "公開求人12,581件(公式サイト2026年12月27日更新表示)に加え、非公開求人も多数と公式に記載されています。勤務形態別では正社員9,348件・パート3,057件・派遣176件でした(2026年12月29日、当サイト確認)。"
  },
  {
    "q": "お仕事ラボの面談は対面ですか？",
    "a": "初回の面談は電話・オンライン(Zoom)・対面から選べ、時間は30分〜90分と案内されています。対面の面談は、首都圏・関西エリアにお住まいの方が対象で、希望エリアのカフェなどで行うと公式のよくある質問に記載されています。それ以外の地域の方は電話またはオンラインです(2026年12月29日確認)。"
  },
  {
    "q": "登録に必要なものは何ですか？",
    "a": "申し込み時に用意する書類はありません。氏名・生年月日・電話番号・メールアドレス・雇用形態・住まいの6項目を入力します。面談後に、お仕事ラボの書式の登録票または履歴書を提出すると本登録が完了します(2026年12月29日確認)。"
  },
  {
    "q": "お仕事ラボの登録を断られることはありますか？",
    "a": "利用規約の第3条に、日本国内に住所がない場合、登録情報に虚偽や記載漏れがある場合、すでに会員である場合などは、会員登録を断ることがあると定められています。希望条件に合う求人が必ず見つかるという記載はありません(2026年12月29日確認)。"
  },
  {
    "q": "お仕事ラボの退会方法を教えてください。",
    "a": "利用規約では、所定の退会手続きに従って申し込むと定めていますが、具体的な手順は規約に記載されていません。担当コンサルタントまたは公式サイトのお問い合わせ窓口に連絡し、退会の希望を伝えてください(2026年12月29日確認)。"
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
          { name: "お仕事ラボの評判・特徴" },
        ]}
      />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            お仕事ラボの評判は？薬剤師特化の転職・派遣サービスを解説【2026年】
          </h1>
          <p className="text-xs text-text-muted mb-2">最終更新: 2026年12月29日（公開求人の勤務形態・地域別の内訳、厚生労働省に登録された就職者数、派遣の賃金とマージン率を追加）</p>
          <p className="text-text-secondary leading-relaxed">お仕事ラボは、調剤薬局を運営するアイセイ薬局の100%子会社、株式会社AXISが運営する薬剤師専門の転職・派遣サービスです。公開求人は12,581件(公式サイト2026年12月27日更新表示)で、正社員の求人が約74%を占めます。厚生労働省に登録された紹介による就職者は、直近の令和7年度で51人です。口コミは件数が少なく時期も古いため、本ページでは公的資料と公式サイトで確認できる数値をあわせて整理しています。</p>
        </div>

        <AgentHero slug="oshigoto-lab" />


        <div className="bg-teal/5 rounded-2xl p-5 sm:p-6 mb-10 border border-teal/15">
          <p className="font-bold text-teal mb-2 text-lg">この記事の要点</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li className="flex items-start gap-2"><span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span><span><strong>薬剤師専門の転職・派遣サービスです</strong>。正社員・パート・派遣の3形態に対応しています。</span></li>
            <li className="flex items-start gap-2"><span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span><span><strong>公開求人は12,581件で、正社員9,348件・パート3,057件・派遣176件です</strong>(公式サイト2026年12月27日更新表示・当サイト12月29日確認)。非公開求人も多数と案内しています。</span></li>
            <li className="flex items-start gap-2"><span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span><span><strong>紹介による就職者は年45〜76人です</strong>(令和2〜7年度・厚生労働省の登録情報)。有料職業紹介の許可番号は13-ユ-307575です。</span></li>
            <li className="flex items-start gap-2"><span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span><span><strong>求職者の利用は無料です</strong>。面談は電話・オンラインに対応し、首都圏・関西では対面も選べます。</span></li>
          </ul>
        </div>

        <h2>お仕事ラボの基本データ【2026年12月29日確認】</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">サービス名</th><td className="px-3 py-2 border-b">お仕事ラボ(薬剤師専門の転職・派遣サービス)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">運営会社</th><td className="px-3 py-2 border-b">株式会社AXIS(株式会社アイセイ薬局の100%子会社・代表取締役社長 生井 伸一)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32">所在地</th><td className="px-3 py-2 border-b">東京都千代田区丸の内2-2-2 丸の内三井ビルディング2F</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">対象</th><td className="px-3 py-2 border-b">薬剤師(正社員・パート・派遣)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">公開求人数</th><td className="px-3 py-2 border-b">12,581件(公式サイト2026年12月27日更新表示)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">有料職業紹介事業許可番号</th><td className="px-3 py-2 border-b">13-ユ-307575(平成28年2月1日許可)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32">労働者派遣事業許可番号</th><td className="px-3 py-2 border-b">派13-306282</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32">面談の方法</th><td className="px-3 py-2 border-b">電話・オンライン(Zoom)・対面(首都圏・関西エリア)。30分〜90分</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">検索軸</th><td className="px-3 py-2 border-b">エリア/沿線/勤務形態/業種(調剤薬局・ドラッグストア・病院など)/詳細条件</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">料金</th><td className="px-3 py-2 border-b">求職者は無料(登録料・入会費・年会費なし)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32">公式の公表値</th><td className="px-3 py-2 border-b">満足度97.3%(お客様満足アンケート・2024年度実施)。回答者数や設問は公式ページに記載されていません</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">公式サイト</th><td className="px-3 py-2 border-b">oshigoto-lab.com</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">出典：お仕事ラボ公式サイト(oshigoto-lab.com)の<a href="https://www.oshigoto-lab.com/" target="_blank" rel="nofollow noopener" className="underline">トップページ</a>・<a href="https://www.oshigoto-lab.com/about" target="_blank" rel="nofollow noopener" className="underline">「運営会社について」</a>・<a href="https://www.oshigoto-lab.com/merit" target="_blank" rel="nofollow noopener" className="underline">「お仕事ラボの特長」</a>、2026年12月29日確認。許可年月日は厚生労働省「人材サービス総合サイト」によります。求人数は変動します。</p>

        <h2 id="jobs">公開求人12,581件の内訳（勤務形態・地域別・当サイト集計）</h2>
        <p className="text-sm text-text-secondary mb-4">公式の求人検索で条件を1つずつ指定し、表示された件数を記録しました（2026年12月29日）。派遣で働きたい方や地方で探す方は、総数ではなく条件別の件数が判断の目安になります。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">勤務形態</th><th className="bg-gray-50 text-left px-3 py-2 border-b">公開求人</th><th className="bg-gray-50 text-left px-3 py-2 border-b">総数に占める割合</th></tr>
            </thead>
            <tbody>
              <tr><td className="px-3 py-2 border-b">正社員</td><td className="px-3 py-2 border-b">9,348件</td><td className="px-3 py-2 border-b">約74%</td></tr>
              <tr><td className="px-3 py-2 border-b">パート</td><td className="px-3 py-2 border-b">3,057件</td><td className="px-3 py-2 border-b">約24%</td></tr>
              <tr><td className="px-3 py-2 border-b">派遣</td><td className="px-3 py-2 border-b">176件</td><td className="px-3 py-2 border-b">約1%</td></tr>
            </tbody>
          </table>
        </div>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">地方</th><th className="bg-gray-50 text-left px-3 py-2 border-b">公開求人</th><th className="bg-gray-50 text-left px-3 py-2 border-b">件数の多い都道府県</th></tr>
            </thead>
            <tbody>
              <tr><td className="px-3 py-2 border-b">関東</td><td className="px-3 py-2 border-b">3,607件</td><td className="px-3 py-2 border-b">東京1,388件・神奈川601件・埼玉541件・千葉497件</td></tr>
              <tr><td className="px-3 py-2 border-b">関西</td><td className="px-3 py-2 border-b">2,678件</td><td className="px-3 py-2 border-b">大阪1,155件・兵庫656件・京都457件</td></tr>
              <tr><td className="px-3 py-2 border-b">北海道・東北</td><td className="px-3 py-2 border-b">1,402件</td><td className="px-3 py-2 border-b">北海道518件・福島205件</td></tr>
              <tr><td className="px-3 py-2 border-b">中国・四国</td><td className="px-3 py-2 border-b">1,309件</td><td className="px-3 py-2 border-b">広島380件・岡山218件</td></tr>
              <tr><td className="px-3 py-2 border-b">九州・沖縄</td><td className="px-3 py-2 border-b">1,232件</td><td className="px-3 py-2 border-b">福岡392件・熊本169件・沖縄162件</td></tr>
              <tr><td className="px-3 py-2 border-b">甲信越・北陸</td><td className="px-3 py-2 border-b">1,208件</td><td className="px-3 py-2 border-b">長野273件・石川247件・新潟216件</td></tr>
              <tr><td className="px-3 py-2 border-b">東海</td><td className="px-3 py-2 border-b">1,066件</td><td className="px-3 py-2 border-b">愛知416件・静岡367件</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-text-secondary mb-4"><strong>当サイトの見方：</strong>47都道府県のすべてに公開求人があり、関東と関西で全体の約半分を占めます。一方、公開されている派遣の求人は176件で、全体の約1%にとどまります。派遣を希望する場合は、公開求人だけで判断せず、面談で希望エリアの派遣先があるかを確認することをおすすめします。件数が最も少ないのは鳥取県の61件で、佐賀県・高知県の各68件が続きます。求人が少ない地域では、他の薬剤師向けサービスとの併用も検討してください。</p>
        <p className="text-xs text-text-muted mb-8">出典：<a href="https://www.oshigoto-lab.com/job" target="_blank" rel="nofollow noopener" className="underline">お仕事ラボ公式サイトの求人検索</a>（2026年12月29日に当サイトが確認）。都道府県別の合計は12,502件で、残りの79件は勤務地の区分が「その他」などの求人とみられます。割合は当サイトの計算です。件数は日々変動します。</p>

        <h2 id="placements">紹介による就職者数（厚生労働省の登録情報）</h2>
        <p className="text-sm text-text-secondary mb-4">有料職業紹介事業者は、紹介によって就職した人数と、無期雇用で就職した人のうち6か月以内に離職した人数を、厚生労働省「人材サービス総合サイト」に登録しています。株式会社AXIS（許可番号13-ユ-307575・平成28年2月1日許可）の登録内容は次のとおりです。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">情報登録年度</th><th className="bg-gray-50 text-left px-3 py-2 border-b">就職者数</th><th className="bg-gray-50 text-left px-3 py-2 border-b">うち無期雇用</th><th className="bg-gray-50 text-left px-3 py-2 border-b">6か月以内の離職者（無期雇用）</th></tr>
            </thead>
            <tbody>
              <tr><td className="px-3 py-2 border-b">令和2年度</td><td className="px-3 py-2 border-b">69人</td><td className="px-3 py-2 border-b">48人</td><td className="px-3 py-2 border-b">6人</td></tr>
              <tr><td className="px-3 py-2 border-b">令和3年度</td><td className="px-3 py-2 border-b">62人</td><td className="px-3 py-2 border-b">54人</td><td className="px-3 py-2 border-b">3人</td></tr>
              <tr><td className="px-3 py-2 border-b">令和4年度</td><td className="px-3 py-2 border-b">76人</td><td className="px-3 py-2 border-b">51人</td><td className="px-3 py-2 border-b">2人</td></tr>
              <tr><td className="px-3 py-2 border-b">令和5年度</td><td className="px-3 py-2 border-b">61人</td><td className="px-3 py-2 border-b">45人</td><td className="px-3 py-2 border-b">10人</td></tr>
              <tr><td className="px-3 py-2 border-b">令和6年度</td><td className="px-3 py-2 border-b">45人</td><td className="px-3 py-2 border-b">32人</td><td className="px-3 py-2 border-b">4人</td></tr>
              <tr><td className="px-3 py-2 border-b">令和7年度</td><td className="px-3 py-2 border-b">51人</td><td className="px-3 py-2 border-b">43人</td><td className="px-3 py-2 border-b">0人（不明3人）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-text-secondary mb-4"><strong>当サイトの見方：</strong>紹介による就職者は年45〜76人で推移しています。公開求人が1万件を超えているのに対し、実際に紹介で就職した人数は多くありません。登録すれば必ず就職先が決まるという規模の実績ではない点を踏まえ、他のサービスと比べながら利用することをおすすめします。公式サイトには「早期退職者0人」（3カ月離職者調査・2024年度実績）という表示がありますが、厚生労働省の登録は6か月以内の離職者数で、期間と集計方法が異なるため、直接比べることはできません。</p>
        <p className="text-xs text-text-muted mb-8">出典：<a href="https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/GICB101010.do?action=initDisp&amp;screenId=GICB101010" target="_blank" rel="nofollow noopener" className="underline">厚生労働省「人材サービス総合サイト」</a>職業紹介事業詳細（株式会社AXIS・13-ユ-307575、令和8年12月1日現在の掲載情報を2026年12月29日に確認）。就職者数は4か月以上の有期雇用と無期雇用の合計で、派遣で働いた人は含みません。令和6年度にも離職の有無が不明の人が3人います。</p>

        <h2 id="haken">派遣薬剤師の賃金とマージン率（公式の公開資料）</h2>
        <p className="text-sm text-text-secondary mb-4">労働者派遣事業を行う会社は、派遣料金と賃金の平均、マージン率を公開しています。株式会社AXISの2025年4月1日〜2026年3月31日の実績は次のとおりです。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">項目</th><th className="bg-gray-50 text-left px-3 py-2 border-b">実績</th></tr>
            </thead>
            <tbody>
              <tr><td className="px-3 py-2 border-b">派遣労働者数</td><td className="px-3 py-2 border-b">41人</td></tr>
              <tr><td className="px-3 py-2 border-b">派遣先の事業所数</td><td className="px-3 py-2 border-b">94か所</td></tr>
              <tr><td className="px-3 py-2 border-b">派遣料金の平均（1日8時間あたり）</td><td className="px-3 py-2 border-b">29,768円</td></tr>
              <tr><td className="px-3 py-2 border-b">派遣労働者の賃金の平均（1日8時間あたり）</td><td className="px-3 py-2 border-b">20,692円（1時間あたりに直すと約2,587円・当サイト計算）</td></tr>
              <tr><td className="px-3 py-2 border-b">マージン率</td><td className="px-3 py-2 border-b">30.5%</td></tr>
              <tr><td className="px-3 py-2 border-b">教育訓練</td><td className="px-3 py-2 border-b">保険請求・薬歴・在宅医療などの研修（無償・有給で受講できると案内）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-text-secondary mb-4">マージンには社会保険料の事業主負担分（賃金の約16%と案内）や有給休暇の費用、教育訓練費が含まれ、すべてが会社の利益になるわけではありません。賃金は平均値のため、実際の条件は派遣先ごとに確認してください。派遣社員には薬剤師賠償責任保険が付き、保険料は会社が負担すると案内されています。</p>
        <p className="text-xs text-text-muted mb-8">出典：お仕事ラボ公式サイト<a href="https://www.oshigoto-lab.com/margin_rate" target="_blank" rel="nofollow noopener" className="underline">「マージン率の公開資料」</a>・<a href="https://www.oshigoto-lab.com/about-haken" target="_blank" rel="nofollow noopener" className="underline">「派遣のお仕事とは」</a>（2026年12月29日確認）。労使協定の対象は薬剤師と一般事務で、数値に薬剤師以外の派遣が含まれるかどうかは記載されていません。</p>

        <h2 id="flow">お仕事ラボの利用の流れ</h2>
        <ol className="list-decimal pl-5 space-y-1 text-sm text-text-secondary mb-3">
          <li><strong>申し込み</strong>：氏名・連絡先など6項目を入力します（約1分と案内）。登録後にコンサルタントから電話またはメールで連絡があり、完了メールのURLから電話の日時を予約することもできます</li>
          <li><strong>面談・本登録</strong>：電話・オンライン・対面のいずれかで30分〜90分の面談を行い、登録票または履歴書を提出すると本登録が完了します</li>
          <li><strong>求人の案内</strong>：希望に合う求人の紹介を受けます。求人を出していない職場へコンサルタントが打診することもあると案内されています</li>
          <li><strong>書類準備・面接</strong>：履歴書・職務経歴書の添削と、面接先ごとの対策を受けられます。面接への同席はエリアによって対応しています</li>
          <li><strong>内定・就業</strong>：雇用条件通知書の内容を確認し、質問や条件の調整はコンサルタントが代行します。派遣の場合は株式会社AXISと雇用契約を結びます</li>
          <li><strong>入社後の相談</strong>：提示された条件と違うなどの困りごとを、電話やメールで相談できます</li>
        </ol>
        <p className="text-sm text-text-secondary mb-4">公式のよくある質問では、薬剤師の転職活動の期間を平均1〜3か月、応募する数の目安を2〜3社程度と案内しています。なお、株式会社AXISは2026年12月26日から2027年1月3日まで年末年始の休業期間で、営業開始は1月4日です。この期間の問い合わせは返信に時間がかかる場合があると案内されています。</p>
        <p className="text-xs text-text-muted mb-8">出典：お仕事ラボ公式サイト<a href="https://www.oshigoto-lab.com/flow" target="_blank" rel="nofollow noopener" className="underline">「申し込み後の流れ」</a>・<a href="https://www.oshigoto-lab.com/qa" target="_blank" rel="nofollow noopener" className="underline">「よくあるご質問」</a>・<a href="https://www.oshigoto-lab.com/2026/11/post-516604" target="_blank" rel="nofollow noopener" className="underline">「年末年始営業のご案内」</a>（2026年12月29日確認）。</p>

        <h2>お仕事ラボの特徴(公式の公表情報より)</h2>
        <div className="space-y-4 mb-8">
          <div className="card-hover p-5"><h3 className="font-bold text-navy mb-1 text-sm">薬剤師の3つの働き方に対応</h3><p className="text-sm text-text-secondary leading-relaxed">正社員・パート・派遣の求人を扱っており、常勤からパートへの変更など、働き方を変える相談も同じ窓口でできます。派遣では、直接雇用を前提とする紹介予定派遣も案内しています。</p></div>
          <div className="card-hover p-5"><h3 className="font-bold text-navy mb-1 text-sm">エリア・沿線からの求人検索</h3><p className="text-sm text-text-secondary leading-relaxed">全国の求人をエリア・沿線・駅から検索できます。土日休み、車通勤可、年間休日120日以上、認定薬剤師の取得支援などの条件でも絞り込めます。</p></div>
          <div className="card-hover p-5"><h3 className="font-bold text-navy mb-1 text-sm">薬局を運営するグループの人材会社</h3><p className="text-sm text-text-secondary leading-relaxed">親会社のアイセイ薬局は全国400店舗を超える薬局を運営しています(公式サイトの記載)。グループの薬局以外の求人とあわせて比較したい場合は、面談で紹介元の内訳を確認すると安心です。</p></div>
        </div>

        <h2>第三者サイトでのお仕事ラボの評判</h2>
        <div className="glass-card p-6 mb-4">
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>口コミサイト「みん評」(株式会社マイスタースタジオ運営)のお仕事ラボのページには口コミが6件あり、同ページに表示されている評価は5点満点中2.78です。当サイトで評点別に数えると、5点が2件、4点が2件、2点が1件、1点が1件でした。</li>
            <li>6件のうち5件は2018〜2019年の投稿です。この時期の投稿では、調剤薬局の求人の多さ、求人が出ていない企業への交渉、面接時の交通費の支給、書類作成の指導を評価する内容が見られます。一方で、正社員を希望したのに派遣の求人を紹介されたという投稿もあります。最新の投稿(2023年)は、面接後に担当者からの連絡が途絶えたという内容です。</li>
            <li>件数が少なく投稿時期も古いため、現在のサービス内容を示すものではありません。みん評は、同サイトの性質上厳しい声が多くなり、低評価が多いことが必ずしも問題を示すものではないと注記しています。</li>
          </ul>
        </div>
        <p className="text-xs text-text-muted mb-8">出典：<a href="https://minhyo.jp/oshigoto-lab" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">みん評「お仕事ラボの口コミ・評判」</a>(2026年12月16日取得)。同ページに株式会社AXISが運営する薬剤師向けのサービスとして掲載されていることを確認しています。件数・評価は取得日時点の値です。評点別の件数と投稿時期は当サイトが全6件を数えたもので、口コミ本文は転載せず当サイトで傾向を要約しています。</p>

        <FelmatCta slug="oshigoto-lab" heading="お仕事ラボ公式サイトで薬剤師の求人を探す" note="薬剤師専門の転職サービスです。利用は無料です。" />

        <h2>お仕事ラボが向いている人・向いていない人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">向いている人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>調剤薬局・病院・ドラッグストアへの転職を考えている薬剤師</li>
              <li>派遣・パートなど働き方を柔軟に変えたい薬剤師</li>
              <li>沿線・駅から通いやすい職場を探したい人</li>
              <li>首都圏・関西で、担当者と対面で相談したい薬剤師</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">他サービスの方が合う人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>薬剤師以外の医療職の人 →<a href="/review/nishima-pharma/" className="text-teal underline">にしまファーマ</a>等の医療系サービスの利用をおすすめします</li>
              <li>登録販売者など隣接職種の人 →対象となるかを事前にご確認ください</li>
              <li>派遣の求人を数多く比べたい人 →公開されている派遣求人は176件(2026年12月29日時点)のため、他の派遣サービスとの併用が向いています</li>
            </ul>
          </div>
        </div>

        <h2>お仕事ラボ よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <h2>まとめ</h2>
        <p>お仕事ラボは、アイセイ薬局のグループ会社が運営する薬剤師専門の転職・派遣サービスです。公開求人12,581件のうち正社員が約74%を占め、派遣は176件です(2026年12月29日時点)。紹介による就職者は年45〜76人で、口コミの件数も多くないため、登録後の面談で希望エリアの求人と担当者の対応を確かめてください。薬剤師の転職では特化型を2社ほど併用し、紹介される求人を比較することをおすすめします。</p>

        <FelmatCta slug="oshigoto-lab" heading="お仕事ラボ公式サイトで薬剤師の求人を探す" note="薬剤師専門の転職サービスです。利用は無料です。" />

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <Link href="/review/nishima-pharma/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              にしまファーマの詳細
            </Link>
            <Link href="/knowledge/yakuzaishi-tenshoku-site-erabikata/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              薬剤師の転職サイトの選び方
            </Link>
            <Link href="/knowledge/multiple/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              エージェント複数利用のコツ
            </Link>
            <Link href="/knowledge/how-to-choose/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              エージェントの選び方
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
