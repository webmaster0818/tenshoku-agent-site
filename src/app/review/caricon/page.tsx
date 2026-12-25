import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AgentHero from "@/components/AgentHero";
import A8Cta from "@/components/A8Cta";

export const metadata: Metadata = {
  title: "キャリコンとは？紹介される社数・面談・個人情報の扱いを公式情報で確認【2026年】",
  description: "キャリコン(Crown Cat株式会社)は、20代に合う転職エージェントを1〜3社程度紹介する無料のサービスです。面談までの流れ、提携先への個人情報の共有、公式サイトの体験談の内容を、公式サイトと利用規約で確認してご説明します。",
  alternates: { canonical: "/review/caricon/" },
};

const faqData = [
  {
    "q": "キャリコンは国家資格の「キャリアコンサルタント」と関係がありますか？",
    "a": "名称は似ていますが、別のものです。このページの「キャリコン」は、Crown Cat株式会社が運営する20代向けの転職エージェント紹介サービスです。資格の略称としての「キャリコン」は、職業能力開発促進法にもとづく登録制の名称独占資格「キャリアコンサルタント」を指します。公式サイトの案内では、面談の担当者がこの資格を持っているかどうかは確認できませんでした(2026年12月26日確認)。"
  },
  {
    "q": "キャリコンの利用に費用はかかりますか？",
    "a": "無料で利用できます。紹介先の転職エージェントの利用も求職者は無料です。"
  },
  {
    "q": "キャリコン自体が求人を紹介してくれるのですか？",
    "a": "キャリコンは求人ではなく、利用者に合った転職エージェントを1〜3社程度紹介するサービスです(2026年12月15日確認)。実際の求人紹介・選考支援は紹介されたエージェントが行います。"
  },
  {
    "q": "紹介されたエージェントは断ってもいいですか？",
    "a": "紹介後にどのエージェントを使うかは自由です。面談してみて相性が合わなければ、他の紹介先や自分で選んだエージェントを使って問題ありません。"
  },
  {
    "q": "地方に住んでいても利用できますか？",
    "a": "利用できます。公式サイトでは、オンラインのカウンセリングに対応しており、全国どこからでも利用できると案内されています(2026年12月15日確認)。"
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
          { name: "キャリコンの特徴・公式データ" },
        ]}
      />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            キャリコンとは？紹介される社数・面談・個人情報の扱いを公式情報で確認【2026年】
          </h1>
          <p className="text-text-secondary leading-relaxed">キャリコンは、Crown Cat株式会社が運営する20代専門の「転職エージェント紹介サービス」です。求人を直接紹介するのではなく、20代の転職者一人ひとりに合った転職エージェントを無料で複数紹介するという、エージェント選びを支援する形態のサービスです。公式情報をもとに仕組みを整理します。</p>
        </div>

        <AgentHero slug="caricon" />


        <div className="bg-teal/5 rounded-2xl p-5 sm:p-6 mb-10 border border-teal/15">
          <p className="font-bold text-teal mb-2 text-lg">この記事の要点</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li className="flex items-start gap-2"><span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span><span><strong>20代専門の「転職エージェント紹介」サービスです</strong>。求人ではなく、利用者に合う転職エージェントを複数紹介する形態です。</span></li>
            <li className="flex items-start gap-2"><span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span><span><strong>無料で最適な転職エージェントを紹介</strong>と公式に掲げています。エージェント選びで迷う20代の入口になります。</span></li>
            <li className="flex items-start gap-2"><span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span><span><strong>紹介後は各エージェントの無料サポートを利用</strong>する流れです。</span></li>
          </ul>
        </div>

        <h2>「キャリコン」の口コミを調べるときの見分け方</h2>
        <p>「キャリコン」で検索すると、資格の情報や、名称の似た別の会社の評判も表示されます。口コミを読む前に、どの「キャリコン」についての投稿かを確認してください。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead><tr><th className="bg-gray-50 text-left px-3 py-2 border-b">名称</th><th className="bg-gray-50 text-left px-3 py-2 border-b">内容</th><th className="bg-gray-50 text-left px-3 py-2 border-b">見分け方</th></tr></thead>
            <tbody>
              <tr><td className="px-3 py-2 border-b">キャリコン（このページ）</td><td className="px-3 py-2 border-b">20代向けの転職エージェント紹介サービス</td><td className="px-3 py-2 border-b">運営会社がCrown Cat株式会社、公式サイトがcareecon.online</td></tr>
              <tr><td className="px-3 py-2 border-b">キャリコン（資格の略称）</td><td className="px-3 py-2 border-b">登録制の名称独占資格「キャリアコンサルタント」。登録は5年ごとの更新制</td><td className="px-3 py-2 border-b">試験・講座・実務経験の話題が中心</td></tr>
              <tr><td className="px-3 py-2 border-b">株式会社キャリコン</td><td className="px-3 py-2 border-b">名称が同じ別の会社</td><td className="px-3 py-2 border-b">働いた人による、勤務先としての評判が中心</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">出典：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/jinzaikaihatsu/career_consulting.html" target="_blank" rel="nofollow noopener noreferrer" className="text-teal underline">厚生労働省「キャリアコンサルティング・キャリアコンサルタント」</a>、キャリコン公式サイト（2026年12月26日確認）。同名の会社は、2026年12月16日の検索結果で確認しました。</p>

        <h2>キャリコンの基本データ【2026年12月15日確認】</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">サービス名</th><td className="px-3 py-2 border-b">キャリコン(20代専門の転職エージェント紹介サービス)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">運営会社</th><td className="px-3 py-2 border-b">Crown Cat株式会社（代表 井川達也・2015年7月22日設立・東京都渋谷区恵比寿4-11-2）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">対象</th><td className="px-3 py-2 border-b">20代の転職希望者</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">形態</th><td className="px-3 py-2 border-b">転職エージェント紹介(求人紹介ではなく、合うエージェントを複数マッチング)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">料金</th><td className="px-3 py-2 border-b">無料</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">公式サイト</th><td className="px-3 py-2 border-b">careecon.online</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">出典：キャリコン公式サイト(careecon.online)、2026年12月15日確認。</p>

        <h2>申し込む前に確認したい公式情報</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead><tr><th className="bg-gray-50 text-left px-3 py-2 border-b">項目</th><th className="bg-gray-50 text-left px-3 py-2 border-b">公式サイトの記載</th></tr></thead>
            <tbody>
              <tr><td className="px-3 py-2 border-b">紹介される社数</td><td className="px-3 py-2 border-b">1〜3社程度（提携先は20社以上）</td></tr>
              <tr><td className="px-3 py-2 border-b">面談までの期間</td><td className="px-3 py-2 border-b">申し込み後24時間以内に連絡があり、日程を調整</td></tr>
              <tr><td className="px-3 py-2 border-b">面談の方法</td><td className="px-3 py-2 border-b">オンラインに対応し、全国から利用可能。平日夜間や週末も対応</td></tr>
              <tr><td className="px-3 py-2 border-b">対象年齢</td><td className="px-3 py-2 border-b">20代専門。申し込みフォームで選べる年齢は20〜30歳</td></tr>
              <tr><td className="px-3 py-2 border-b">実績の表記</td><td className="px-3 py-2 border-b">転職支援実績1,500名以上、平均満足度4.8／5.0（調査方法と回答数の記載は確認できませんでした）</td></tr>
              <tr><td className="px-3 py-2 border-b">費用</td><td className="px-3 py-2 border-b">カウンセリングからエージェントの紹介まで無料。利用規約には、一部の特別なサービスは有料となる場合があると記載</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">出典：<a href="https://careecon.online/" target="_blank" rel="nofollow noopener noreferrer" className="text-teal underline">キャリコン公式サイト</a>・<a href="https://careecon.online/user-terms-of-service" target="_blank" rel="nofollow noopener noreferrer" className="text-teal underline">利用規約</a>（2026年12月15日確認）。</p>

        <h2>個人情報はどこまで共有されるか</h2>
        <p>キャリコンは、利用者を転職エージェントへ紹介する仕組みのため、情報の共有先を先に確認しておくと安心です。利用規約では、利用者が同意した場合に、履歴書・職務経歴書・面談情報・面談の録画情報を提携先と共有することがあると定めています。</p>
        <ul className="list-disc pl-5 space-y-2 text-sm text-text-secondary mb-8">
          <li>面談を録画するか、録画を提携先に渡すかを、初回の面談で確認してください。</li>
          <li>すでに登録している転職エージェントがある場合は、重複を避けるため社名を伝えてください。</li>
          <li>紹介先の社名を聞いてから、書類を渡すかどうかを決める方法もあります。</li>
        </ul>

        <h2>公式サイトに掲載されている体験談</h2>
        <p>公式サイトには、24〜29歳の4名の体験談と、3名のインタビューが掲載されています。インタビューの内容は次のとおりです。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead><tr><th className="bg-gray-50 text-left px-3 py-2 border-b">転職前</th><th className="bg-gray-50 text-left px-3 py-2 border-b">転職後</th><th className="bg-gray-50 text-left px-3 py-2 border-b">公式サイトに記載の年収</th></tr></thead>
            <tbody>
              <tr><td className="px-3 py-2 border-b">アパレル販売職</td><td className="px-3 py-2 border-b">Webマーケター（26歳）</td><td className="px-3 py-2 border-b">600万円</td></tr>
              <tr><td className="px-3 py-2 border-b">中小企業の営業職</td><td className="px-3 py-2 border-b">コンサルタント（28歳）</td><td className="px-3 py-2 border-b">550万円（200万円アップ）</td></tr>
              <tr><td className="px-3 py-2 border-b">文系事務職</td><td className="px-3 py-2 border-b">ITエンジニア（25歳）</td><td className="px-3 py-2 border-b">500万円</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">公式サイトが選んで掲載した事例です。当サイトが確認した範囲では、キャリコンの利用者による第三者サイトへの投稿は見つかりませんでした（2026年12月15日時点）。名称の似た「キャリカミ」は別の会社のサービスです。</p>

        <h2>キャリコンの特徴</h2>
        <div className="space-y-4 mb-8">
          <div className="card-hover p-5"><h3 className="font-bold text-navy mb-1 text-sm">「エージェント選び」を支援する珍しい形態</h3><p className="text-sm text-text-secondary leading-relaxed">転職エージェントは数が多く相性の差も大きいため、選ぶ段階から支援するという切り口のサービスです。20代の状況(経歴・希望)に合わせて複数のエージェントを紹介します。</p></div>
          <div className="card-hover p-5"><h3 className="font-bold text-navy mb-1 text-sm">20代に絞った専門対応</h3><p className="text-sm text-text-secondary leading-relaxed">対象を20代に絞ることで、第二新卒・未経験・キャリアアップなど20代特有の転職パターンに沿った紹介が期待できる設計です。</p></div>
          <div className="card-hover p-5"><h3 className="font-bold text-navy mb-1 text-sm">複数紹介による比較のしやすさ</h3><p className="text-sm text-text-secondary leading-relaxed">1社に絞らず複数のエージェントを紹介する形態のため、担当者との相性を比較して選べます。</p></div>
        </div>

        <A8Cta slug="caricon" heading="キャリコン公式サイトで自分に合う転職エージェントを紹介してもらう" note="20代向けの転職エージェント紹介サービスです。利用は無料です。" />

        <h2>キャリコンが向いている人・向いていない人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">向いている人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>どの転職エージェントに登録すべきか迷っている20代</li>
              <li>自分の経歴に合う支援サービスを客観的に知りたい人</li>
              <li>複数エージェントを効率よく比較したい人</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">他サービスの方が合う人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>自分でエージェントを選びたい人 →当サイトの<a href="/knowledge/how-to-choose/" className="text-teal underline">選び方ガイド</a>で直接比較することをおすすめします</li>
              <li>30代以上の人 →総合型エージェントの利用をおすすめします</li>
            </ul>
          </div>
        </div>

        <h2>キャリコン よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <h2>まとめ</h2>
        <p>キャリコンは、20代向けに「合う転職エージェント」を複数紹介するマッチング型サービスです。エージェント選びの入口として使え、無料です。並行して当サイトの選び方ガイドやランキングで直接比較すると、より納得感のある選択ができます。</p>

        <A8Cta slug="caricon" heading="キャリコン公式サイトで自分に合う転職エージェントを紹介してもらう" note="20代向けの転職エージェント紹介サービスです。利用は無料です。" />

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <Link href="/knowledge/how-to-choose/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              エージェントの選び方
            </Link>
            <Link href="/type/second-new-grad/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              第二新卒向けエージェントまとめ
            </Link>
            <Link href="/review/mynavi-job20s/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              マイナビジョブ20'sの詳細
            </Link>
            <Link href="/review/deaeru-agent/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              出会えるエージェントの詳細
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
