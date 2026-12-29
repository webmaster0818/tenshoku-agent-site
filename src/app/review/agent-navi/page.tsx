import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FelmatCta, { FelmatTextLink } from "@/components/FelmatCta";
import AgentHero from "@/components/AgentHero";

export const metadata: Metadata = {
  alternates: { canonical: "/review/agent-navi/" },
  title: "転職エージェントナビ（転職AGENT Navi）の評判・口コミ｜悪い評判・仕組み・比較記事の読み方【2026年11月】",
  description:
    "転職エージェントナビ（転職AGENT Navi）の評判・口コミを出典つきで整理します。circus株式会社が2024年4月に始めた無料のマッチングサービスで、運営会社が公表するエージェントデータベース3,000名超・紹介履歴データの使い方、同名の別サービスとの見分け方、注意点を解説します。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "転職エージェントナビ（転職AGENT Navi）の評判・口コミ｜悪い評判・仕組み・比較記事の読み方【2026年11月】",
    description:
      "転職エージェントナビ（転職AGENT Navi）の評判・口コミの傾向と、仕組み・注意点を公式情報ベースで解説します。利用は無料です。",
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "転職エージェントナビ（転職AGENT Navi）の評判・口コミ｜悪い評判・仕組み・比較記事の読み方【2026年11月】",
  dateModified: "2026-12-29",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/review/agent-navi/" },
  inLanguage: "ja",
};

const faqData = [
  {
    q: "転職エージェントナビは「やばい」「怪しい」と言われることがありますが、信頼できるサービスですか？",
    a: "運営会社のcircus株式会社(2017年7月設立、東京都中央区京橋)は、厚生労働大臣の有料職業紹介事業許可(許可番号13-ユ-317371)を会社概要で公表しています。求職者の利用は無料で、費用は紹介先企業によってまかなわれる仕組みと公式に案内されています。ただし転職AGENT Navi自体は求人を直接紹介するのではなく、提携する転職エージェントの担当者を紹介するサービスである点にご留意ください。",
  },
  {
    q: "ほかの転職サービスと併用しても問題ありませんか？",
    a: "公式FAQでは「問題ございません」とし、効率的に活動を進めるために複数のサービスを利用することをすすめています。紹介された転職エージェントと合わないと感じた場合は、別の転職エージェントの紹介も可能と案内されています。",
  },
  {
    q: "最初の面談の所要時間と予約方法を教えてください。",
    a: "公式の利用の流れでは、LINE上のカレンダーから都合の良い時間を予約し、転職エージェントナビのカウンセラーが20〜30分ほどの電話で現在の仕事や希望を聞き取るとされています（2026年12月29日確認。12月15日の確認時は15分程度の表記でした）。その後、紹介された転職エージェントと改めて面談する流れです。",
  },
  {
    q: "転職AGENT Naviの利用に費用はかかりますか？",
    a: "求職者の利用は無料と公式に案内されています。人材紹介の標準的なビジネスモデルとして企業側が費用を負担する仕組みのため、面談・エージェント紹介・転職支援に費用はかかりません。",
  },
  {
    q: "普通の転職エージェントと何が違うのですか？",
    a: "転職AGENT Navi自体は「求人を紹介するエージェント」ではなく、「自分に合う転職エージェントの担当者を紹介するマッチングサービス」です。ナビ担当との面談で希望・相性を確認した上で、300名以上のアドバイザーの中から合う担当者を紹介し、その後の転職支援は紹介されたエージェントと進める流れです。",
  },
  {
    q: "どんな人が対象ですか？",
    a: "公式LPでは20代の既卒・第二新卒・フリーター・ニートを主な対象として案内しています。同時に「職歴の有無、年齢、学歴などで判断することは一切ございません」とも記載されています（2026年10月14日確認）。経歴に自信がない段階で「どのエージェントに登録すべきか」から相談したい人に向く設計です。30代以上やハイクラス志向で希望が明確な場合は、総合型・特化型エージェントへの直接登録のほうが効率的な場合があります。",
  },
  {
    q: "転職AGENT Naviの口コミが少ないのはなぜですか？",
    a: "運営会社のプレスリリースによると、転職AGENT Naviのサービス開始は2024年4月1日で、比較的新しいサービスです。2026年10月14日時点で、コエテコキャリアの同サービスページには利用者投稿の口コミが掲載されておらず、OpenWork等の社員口コミサイトはサービス利用者の評価ではありません。口コミを参考にする際は、投稿日と「紹介された先のエージェント名」が書かれているかを確認すると判断しやすくなります。",
  },
  {
    q: "紹介されたエージェントが合わなかったらどうすればいいですか？",
    a: "合わないと感じたらナビ側に再相談し、別の担当者・エージェントを紹介してもらう使い方が想定されています(「相性」を前面に出したサービス設計のため)。合わない担当者と我慢して進める必要はありません。",
  },
  {
    q: "登録した情報はどこに渡りますか？連絡を止めたいときはどうすればいいですか？",
    a: "公式LPの「個人情報の取扱いについて」では、利用目的として「本人の承諾・申込みに基づく、本サービスを利用する他の契約者等への個人情報の提供」と、サービスに伴う連絡・お知らせの配信を挙げています。転職エージェントへの提供は、求職者から個別に同意を得たうえで行うとも定めています。紹介を受けた転職エージェントにも情報が渡る仕組みのため、連絡元が複数になる場合があります。同じ定めでは、本人が個人情報の利用停止・削除・第三者提供の停止を求めることができるとしています。公式LPに退会手続きの案内は見当たらないため、連絡を止めたい場合はLINEの担当者か運営会社（circus株式会社 03-4405-4931）に利用停止を依頼してください（2026年12月29日確認）。",
  },
  {
    q: "転職AGENT Naviにアプリはありますか？",
    a: "公式LPと「担当者の選び方」ページに、アプリの案内は見当たりませんでした（2026年12月29日確認）。申し込みはWebのフォームから行い、面談の日時は公式LINEのカレンダーで予約する流れです。最初の面談は電話で行われます。",
  },
  {
    q: "最初に電話で話したカウンセラーが、そのまま転職を支援してくれますか？",
    a: "求人の提案や応募のサポートは、紹介先の転職エージェントのアドバイザーが担当します。公式の「担当者の選び方」ページでも、最初の電話の後もナビが引き続き相談に乗ってくれると思っていた利用者がいたと紹介したうえで、最初に話す人と求人を紹介する人は違うと説明しています。紹介後に困ったことがあれば、ナビに相談でき、担当者の変更も依頼できます（2026年12月29日確認）。",
  },
  {
    q: "地方在住でも利用できますか？",
    a: "公式FAQでは、10万件以上の求人から「ご希望の職種・地域でご紹介が可能」と案内しています。エントリーフォームの希望勤務地は、東京23区・首都圏・大阪・名古屋・札幌・福岡・広島・仙台・静岡・その他から選べます（2026年10月22日確認）。最初の面談は電話のため、居住地にかかわらず相談できます。地方の求人数は紹介先のエージェントによって差があるため、面談で希望地域の求人の有無を確認することをおすすめします。",
  },
  {
    q: "面談は何回ありますか？",
    a: "公式FAQ（2026年12月29日確認）では、面談は2回と案内されています。1回目は転職エージェントナビのカウンセラーが20〜30分ほどの電話で仕事や希望を確認し、2回目に紹介先の担当者と具体的な求人や応募について相談します。求人の紹介は2回目の面談以降になるため、すぐに求人を見たい方は総合型の転職エージェントとの併用をご検討ください。",
  },
  {
    q: "利用の流れを教えてください。",
    a: "公式案内では、①エントリー・LINEで面談予約②ナビのカウンセラーと電話面談(20〜30分ほど)③紹介されたエージェントと面談④転職支援スタート(職務経歴書・面接対策・応募)⑤内定、という流れです。困りごとがあれば転職エージェントナビが間に入ってサポートすると案内されています。",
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

export default function AgentNaviReview() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <Breadcrumb
        items={[
          { name: "エージェント一覧", href: "/review/" },
          { name: "転職エージェントナビ（転職AGENT Navi）の評判・口コミ" },
        ]}
      />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            転職エージェントナビ（転職AGENT Navi）の評判・口コミ｜悪い評判・仕組み・比較記事の読み方【2026年11月】
          </h1>
          <p className="text-xs text-text-muted mb-2">最終更新: 2026年12月29日（公式が公開した担当者の選定基準・利用者の面談記録の集計と、厚生労働省の登録情報を追加し、最初の面談の時間と従業員数を現在の公式表記に更新）／2026年12月15日（公式LPに掲載された年収の変化・Googleマップ口コミ5件の内容・紹介される担当者のタイプ例・面談の回数を追加し、No.1表記の調査期間を現在の公式表記に更新）／2026年11月28日（公式の掲載メディア一覧と比較記事の関係・No.1表記の調査期間の記載・公式LPの数値を再確認）／2026年11月11日（運営会社が公表するマッチングの仕組み・同名の別サービスとの見分け方・従業員数を追加）</p>
          <p className="text-text-secondary leading-relaxed">
            転職AGENT Navi（転職エージェントナビ）は、circus株式会社が運営する「求職者と転職エージェントのマッチングサービス」です。
            自分で複数のエージェントに登録して比較する代わりに、面談を通じて300名以上のアドバイザーから相性の良い担当者を紹介してもらう仕組みで、
            20代の既卒・第二新卒・フリーターを主な対象としています。
            この記事では、仕組み・特徴・向いている人を、公式サイトで確認できる情報をもとに整理します。
          </p>
        </div>

        <AgentHero slug="agent-navi" />


        <div className="bg-teal/5 rounded-2xl p-5 sm:p-6 mb-10 border border-teal/15">
          <p className="font-bold text-teal mb-2 text-lg">この記事の要点</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>エージェント自体ではなく「エージェントを紹介する」サービス</strong>です。300名以上のアドバイザーから相性で担当者をマッチングします。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>主対象は20代の既卒・第二新卒・フリーター</strong>です。「どのエージェントに登録すべきかわからない」段階から相談できます。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>10万件以上の求人(公称・公式LPに時点の記載なし、2026年12月29日確認)</strong>を母数に、紹介されたエージェント経由で提案を受けられます。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>利用は無料</strong>です。担当者が合わなければ再マッチングを相談できる設計です。</span>
            </li>
          </ul>
        </div>

        <FelmatCta slug="agent-navi" heading="転職AGENT Navi公式サイトで無料エントリーする" note="面談・エージェント紹介は無料です。" />

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          {[
            { label: "サービス形態", value: "マッチング" },
            { label: "アドバイザー（公称）", value: "300名+" },
            { label: "求人数（公称）", value: "10万件+" },
            { label: "料金", value: "無料" },
          ].map((s) => (
            <div key={s.label} className="glass-card p-4 text-center">
              <p className="text-xl font-extrabold text-teal">{s.value}</p>
              <p className="text-xs text-text-muted mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <h2>転職AGENT Navi（転職エージェントナビ）の基本データ【公式LP・会社概要は2026年12月29日確認】</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">サービス名</th><td className="px-3 py-2 border-b">転職AGENT Navi(転職エージェントナビ)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">運営会社</th><td className="px-3 py-2 border-b">circus株式会社</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">所在地</th><td className="px-3 py-2 border-b">東京都中央区京橋1-13-1 WORK VILLA KYOBASHI 9F</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">代表者</th><td className="px-3 py-2 border-b">代表取締役 矢部 貴志</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">設立</th><td className="px-3 py-2 border-b">2017年7月（従業員214名、うち正社員144名・2026年10月時点、運営会社の会社概要）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">資本金</th><td className="px-3 py-2 border-b">29,560,000円（資本準備金含む）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">有料職業紹介許可番号</th><td className="px-3 py-2 border-b">13-ユ-317371（公式LPのFAQと運営会社の会社概要に記載。厚生労働省の登録では許可年月日は令和6年11月1日）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">サービス開始</th><td className="px-3 py-2 border-b">2024年4月1日（運営会社のプレスリリースより）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">LINE友だち数</th><td className="px-3 py-2 border-b">サービス開始から1年で1万人突破、2026年7月に2万人突破と発表（いずれも運営会社発表）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">サービス形態</th><td className="px-3 py-2 border-b">求職者と転職エージェント(担当アドバイザー)のマッチングプラットフォーム</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">規模(公称)</th><td className="px-3 py-2 border-b">東京・大阪・名古屋・福岡など全国の、様々な会社に所属する転職アドバイザー300名以上／求人10万件以上（2026年12月29日時点の公式表記）。担当変更可能で「見つかるまで無料でマッチング」と記載</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">最初の面談</th><td className="px-3 py-2 border-b">カウンセラーと電話（公式LPは20〜30分ほどと記載。2026年12月29日確認）。予約は公式LINEのカレンダーから行う</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">主な対象</th><td className="px-3 py-2 border-b">20代の既卒・第二新卒・フリーター・ニート</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">利用の流れ</th><td className="px-3 py-2 border-b">エントリー・LINEで面談予約→ナビのカウンセラーと電話面談(20〜30分ほど)→紹介エージェントと面談→転職支援スタート→内定</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">希望勤務地の選択肢</th><td className="px-3 py-2 border-b">東京23区／首都圏(東京・神奈川・千葉・埼玉)／大阪／名古屋／札幌／福岡／広島／仙台／静岡／その他（公式エントリーフォームの選択肢）</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">料金</th><td className="px-3 py-2 border-b">求職者は無料（費用は紹介先企業がまかなう仕組みと公式FAQで案内）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">
          出典：
          <a href="https://service.circus-group.jp/circus/agentnavi/" rel="nofollow noopener" target="_blank" className="underline">転職AGENT Navi公式LP</a>
          ・
          <a href="https://www.circus-group.jp/company" rel="nofollow noopener" target="_blank" className="underline">circus株式会社 会社概要</a>
          ・運営会社プレスリリース（LINE友だち1万人突破／2万人突破の発表、VOIX掲載）（公式LPと会社概要は2026年12月29日、プレスリリースは2026年10月14日に確認）。許可年月日は厚生労働省「人材サービス総合サイト」の掲載情報です。当サイトでは口コミ・数値の創作は行っていません。
        </p>

        <h2>転職AGENT Navi（転職エージェントナビ）の口コミ・評判（出典を明記した傾向）</h2>
        <p className="text-sm text-text-secondary mb-4">
          2026年10月14日時点で、転職AGENT Naviについて<strong>利用者本人が投稿した公開口コミとして確認できたものは少数</strong>でした（転職サービスの口コミ掲載サイト「コエテコキャリア」の同サービスページにもユーザー投稿の口コミは掲載されていませんでした）。
          そのため当サイトでは体験談や点数を作らず、公式が公表している評価と、公式仕様から読み取れるポイントを分けて整理します。
        </p>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">良い評判につながりやすい点（公式公表ベース）</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>公式LPでは、日本マーケティングリサーチ機構による「2025年1月期_ブランドのイメージ調査」（Webアンケート、n=100）で No.1 を獲得したと掲載しています（2025年2月27日のプレスリリースでは「転職する際につかってみたいと思う」「初めての転職でも安心して利用できそうな」「採用面接官がお勧めしたいと思う」転職エージェント紹介サービスの3部門）。ただし公式注記のとおり<strong>ブランドのイメージに関する調査で、利用有無は聴取しておらず、効果効能や優位性を保証するものではありません</strong>。</li>
              <li>担当者が合わないと感じたら別の転職エージェントを紹介してもらえます（公式FAQ）。</li>
              <li>困りごとや相談は転職エージェントナビが間に入ってサポートすると案内されています（公式の利用の流れ）。</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">悪い評判・注意点になりやすい点（公式仕様から）</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>ナビ担当との面談後、<strong>紹介された転職エージェントと改めて面談する必要があります</strong>。求人紹介はその後になるため、すぐ求人を見たい人には手間に感じられる可能性があります。</li>
              <li>紹介される担当者との相性は、実際に面談するまでわかりません（再紹介は可能）。</li>
              <li>主な利用者は20代の既卒・第二新卒・フリーター・ニートと公式に案内されています（年齢・職歴・学歴で判断しないとも記載）。30代以上や専門職・ハイクラスの人は、紹介先エージェントの得意分野を面談で確認することをおすすめします。</li>
              <li>予約はLINE上で行う設計のため、LINEを使わない人には向きません。</li>
            </ul>
          </div>
        </div>
        <div className="glass-card p-5 mb-4">
          <h3 className="font-bold text-navy mb-2 text-sm">比較記事の口コミを読むときの注意（2026年11月28日確認）</h3>
          <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
            <li>転職エージェントナビの公式サイトには「メディア掲載情報」のページがあり、外部サイトへのリンクが38件（24ドメイン）並んでいます。掲載先には、転職エージェントの比較・口コミ記事を載せているサイトも含まれます。比較記事の評価を読む際は、公式の掲載一覧に載っている媒体かどうかも参考にしてください。</li>
            <li>公式LPの「No.1」表記は、2024年11月29日〜2025年1月7日に行われたWebアンケートの結果です（2026年12月15日確認）。注記には「n数：100」「本ブランドの利用有無は聴取しておりません」とあり、利用者の満足度ではなくブランドのイメージを聞いた調査です。</li>
          </ul>
          <p className="text-xs text-text-muted mt-2">出典：<a href="https://service.circus-group.jp/circus/agentnavi/media/" rel="nofollow noopener" target="_blank" className="text-teal underline">転職エージェントナビ「メディア掲載情報」</a>・<a href="https://service.circus-group.jp/circus/agentnavi/" rel="nofollow noopener" target="_blank" className="text-teal underline">公式LP</a>（2026年11月28日確認。No.1表記の注記は12月15日確認。リンク件数は当サイトがページ内の外部リンクを数えた値です）。</p>
        </div>
        <p className="text-sm text-text-secondary mb-2">
          <strong>当サイトの見方：</strong>
          転職AGENT Naviは「求人を紹介するエージェント」ではなく「エージェントの担当者を紹介する入口」です。評判を判断する際は、ナビ自体よりも<strong>紹介された先のエージェント・担当者の質</strong>が満足度を左右する点にご留意ください。合わない場合に再紹介を依頼することは、公式に案内されている使い方です。
        </p>
        <div className="glass-card p-5 mb-4">
          <h3 className="font-bold text-navy mb-2 text-sm">運営会社が公表している利用者の声（第三者口コミではありません）</h3>
          <p className="text-sm text-text-secondary leading-relaxed">
            運営会社のプレスリリース（LINE友だち1万人突破の発表）には、大手人材サービス会社のカスタマーサクセス職に内定した26歳女性、WEBマーケティング会社のコンサルティング営業に内定した29歳女性の声が掲載されています。
            内容はいずれも「面談で転職の軸が見つかった」「初回のLINE通話で的確なアドバイスを受けた」という趣旨です。運営会社が選んで掲載した声のため、良い面に偏る点を割り引いて読む必要があります。
          </p>
        </div>
        <div className="glass-card p-5 mb-4">
          <h3 className="font-bold text-navy mb-2 text-sm">公式LPに掲載されている利用者の声3件（当サイトで整理・2026年12月15日確認）</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">年齢</th><th className="bg-gray-50 text-left px-3 py-2 border-b">転職前</th><th className="bg-gray-50 text-left px-3 py-2 border-b">結果</th><th className="bg-gray-50 text-left px-3 py-2 border-b">ナビについて触れている点</th></tr>
              </thead>
              <tbody>
                <tr><td className="px-3 py-2 border-b">28歳</td><td className="px-3 py-2 border-b">保育士・年収320万円</td><td className="px-3 py-2 border-b">ソフトウェアエンジニア・年収380万円（+60万円）。3社内定</td><td className="px-3 py-2 border-b">最初に時間をかけて話を聞き、合う担当エージェントを選んでくれた</td></tr>
                <tr><td className="px-3 py-2 border-b">25歳</td><td className="px-3 py-2 border-b">客室乗務員・年収360万円</td><td className="px-3 py-2 border-b">人事・年収430万円（+70万円）。2社内定</td><td className="px-3 py-2 border-b">将来像が不明確と伝え、キャリアコーチング型のエージェントを紹介された</td></tr>
                <tr><td className="px-3 py-2 border-b">24歳</td><td className="px-3 py-2 border-b">地方銀行の個人営業・年収320万円</td><td className="px-3 py-2 border-b">大手人材会社のキャリアアドバイザー・年収420万円（+100万円）</td><td className="px-3 py-2 border-b">紹介されたエージェントとの面談で、志望の方向性を整理できた</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-text-muted mt-2">3件とも20代の異業種・異職種への転職で、年収の増加額は60万円・70万円・100万円です。内定の決め手は「紹介された先の担当者」の支援として書かれています。運営会社が選んで掲載した声のため、良い面に偏る点を割り引いてご覧ください。</p>
        </div>
        <div className="glass-card p-5 mb-4">
          <h3 className="font-bold text-navy mb-2 text-sm">公式LPが引用しているGoogleマップの口コミ5件の内容（2026年12月15日確認）</h3>
          <p className="text-sm text-text-secondary leading-relaxed mb-3">
            公式LPには、Googleマップの口コミ5件（★5が4件・★4が1件）が引用されています。「当社が選んで掲載（投稿者の同意済み）」と注記されており、口コミ全体の傾向を示すものではありません。当サイトで内容をテーマ別に数えると次のとおりです（重複あり、本文の転載ではなく要約です）。
          </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">触れられている点</th><th className="bg-gray-50 text-left px-3 py-2 border-b">件数</th></tr>
            </thead>
            <tbody>
              <tr><td className="px-3 py-2 border-b">自分に合うエージェントのタイプを整理してもらえた・サービスの存在を初めて知った</td><td className="px-3 py-2 border-b">3件</td></tr>
              <tr><td className="px-3 py-2 border-b">LINEで予約・やり取りができて使いやすい</td><td className="px-3 py-2 border-b">3件</td></tr>
              <tr><td className="px-3 py-2 border-b">求人を無理に勧められない・転職を急かされない</td><td className="px-3 py-2 border-b">2件</td></tr>
              <tr><td className="px-3 py-2 border-b">紹介された担当者の支援で転職先が決まった</td><td className="px-3 py-2 border-b">2件</td></tr>
            </tbody>
          </table>
        </div>
          <p className="text-xs text-text-muted">5件のうち3件は転職を検討している段階での感想で、転職の結果に触れているのは2件です。否定的な口コミは公式LPには掲載されていないため、良い面に偏る点を踏まえてご覧ください。</p>
        </div>
        <div className="rounded-xl border border-border p-4 mb-4 text-sm text-text-secondary">
          <strong>登録後の連絡について：</strong>比較記事（サクフリ）には「メールや電話が多い」という利用者の声が掲載されています。公式LPの「個人情報の取扱いについて」では、本人の承諾・申込みにもとづいて、サービスを利用する他の契約者（紹介先の転職エージェント等）へ個人情報を提供すると定めており、ナビと紹介先の双方から連絡が来る仕組みです。同じ定めで、本人は利用停止・削除・第三者提供の停止を求めることができるとしています（2026年10月22日確認）。
        </div>
        <div className="rounded-xl border border-border p-4 mb-4 text-sm text-text-secondary">
          <strong>口コミを探すときの注意：</strong>「転職エージェントナビ 口コミ」で検索すると、名前の似た「マイナビ転職AGENT」「マイナビ転職エージェントサーチ」の口コミが多く表示されます。いずれも別サービスです。
          また、比較サイトに載っている口コミの多くは、調査主体や回答者数の詳細が書かれていない自社アンケートです。当サイトでは、投稿元と件数を確認できない口コミは傾向の根拠にしていません。
        </div>
        <p className="text-xs text-text-muted mb-8">出典：転職AGENT Navi公式LP（No.1表記の注記・FAQ・利用の流れ）、コエテコキャリア「転職エージェントナビ」ページ（利用者口コミの掲載なし）、運営会社プレスリリース（2025年2月27日・No.1の3部門／LINE友だち1万人突破）（いずれも2026年10月14日確認）。他社の比較記事に掲載された口コミは一次情報でないため出典にしていません。</p>

        <h2>転職エージェントナビは何をもとに担当者を選ぶのか（運営会社の公表内容）</h2>
        <p className="text-sm text-text-secondary mb-4">
          検索上位の比較記事では「300名以上のアドバイザーから紹介」という説明が中心ですが、運営会社circus株式会社のサービス紹介ページには、紹介の根拠となるデータについてもう少し詳しい記載があります（2026年11月11日確認）。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">項目</th><th className="bg-gray-50 text-left px-3 py-2 border-b">運営会社の記載</th><th className="bg-gray-50 text-left px-3 py-2 border-b">当サイトの読み方</th></tr>
            </thead>
            <tbody>
              <tr><td className="px-3 py-2 border-b">運営会社の本業</td><td className="px-3 py-2 border-b">人事・人材業界向けSaaS／プラットフォームの開発・提供。主力の「circusAGENT」は、企業と人材紹介会社の取引をつなぐ人材紹介のBtoBプラットフォーム</td><td className="px-3 py-2 border-b">転職エージェントナビは、人材紹介会社向けの事業を持つ会社が、求職者向けに始めたサービスです。求人を自社で持たず、紹介先のエージェントが求人を提案する形になるのはこのためです。</td></tr>
              <tr><td className="px-3 py-2 border-b">エージェントのデータベース</td><td className="px-3 py-2 border-b">3,000名を超えるエージェントデータベースを保有</td><td className="px-3 py-2 border-b">公式LPの「300名以上」は、紹介対象として案内しているアドバイザー数です。データベース全体(3,000名超)とは数え方が異なります。</td></tr>
              <tr><td className="px-3 py-2 border-b">紹介の根拠</td><td className="px-3 py-2 border-b">「どのエージェントが、どのような求職者を、どの企業に紹介したか」という紹介履歴データが数十万件あり、紹介実績や評価データをもとにマッチングする</td><td className="px-3 py-2 border-b">担当者の選び方を、面談の印象だけでなく過去の紹介実績で行うと説明しています。確認する項目は、下の「担当者を選ぶときに確かめる3つのこと」で公開されています。</td></tr>
              <tr><td className="px-3 py-2 border-b">最初の面談</td><td className="px-3 py-2 border-b">コンシェルジュによる15分のオンライン面談のみ</td><td className="px-3 py-2 border-b">求職者向けの公式LPでは20〜30分ほどの電話と案内されています（2026年12月29日確認）。予約の際は30分を見込んでおくと安心です。</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">出典：circus株式会社 サービス紹介ページ（転職AGENT Navi／circusAGENT）・会社概要、2026年11月11日確認（転職AGENT Naviのページと会社概要は12月29日に再確認）。</p>

        <h3 className="font-bold text-navy mb-2">担当者を選ぶときに確かめる3つのこと（公式の説明）</h3>
        <p className="text-sm text-text-secondary mb-4">
          転職AGENT Naviは「担当者の選び方」ページ（2026年12月20日更新）で、カウンセラーが紹介する担当者を決める際の確認項目を公開しています。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">確認項目</th><th className="bg-gray-50 text-left px-3 py-2 border-b">公式の説明（要約）</th></tr>
            </thead>
            <tbody>
              <tr><td className="px-3 py-2 border-b">これまでに紹介した方の転職先</td><td className="px-3 py-2 border-b">ナビからその担当者を紹介した方の経歴と転職先を照らし合わせ、どのような転職を支援してきたかを確認する</td></tr>
              <tr><td className="px-3 py-2 border-b">似た経歴の方を支援した実績</td><td className="px-3 py-2 border-b">人材紹介会社向けデータベース「circusAGENT」で、転職が決まった件数や、似た経歴の方の転職先・職種・年収を担当者ごとに調べる</td></tr>
              <tr><td className="px-3 py-2 border-b">面談を受けた方の感想</td><td className="px-3 py-2 border-b">面談後のアンケートを読み、相談者の悩みに合う担当者かどうかを判断する</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-text-secondary mb-4">
          紹介の際は、その担当者を勧める理由も説明するとされています。紹介は1人とは限らず、今の職種を続けるか迷っている方には、タイプの異なる2人を紹介する場合もあると説明されています。理由の説明が簡単に終わった場合は、「自分と似た経歴の人を支援した実績があるか」を具体的に確認することをおすすめします。
        </p>

        <h2>利用者の面談記録の集計と、厚生労働省の登録情報</h2>
        <p className="text-sm text-text-secondary mb-4">
          口コミの件数が少ないため、運営会社が公開した利用記録の集計と、公的な登録情報を確認しました（いずれも2026年12月29日確認）。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">確認できた数値</th><th className="bg-gray-50 text-left px-3 py-2 border-b">内容</th><th className="bg-gray-50 text-left px-3 py-2 border-b">読むときの注意</th></tr>
            </thead>
            <tbody>
              <tr><td className="px-3 py-2 border-b">2,584名中1,466名（56.7%）</td><td className="px-3 py-2 border-b">紹介された担当者と面談した方のうち、別の紹介会社の担当者とも面談した方</td><td className="px-3 py-2 border-b">東京23区または大阪都心での勤務を希望する20〜29歳が対象。希望条件に回答した翌日から28日間の記録</td></tr>
              <tr><td className="px-3 py-2 border-b">1,466名中524名（35.7%）</td><td className="px-3 py-2 border-b">最初の面談と同じ日に、別の紹介会社とも面談した方。別の紹介会社との面談までの日数の中央値は1日</td><td className="px-3 py-2 border-b">28日以内の面談に限った集計のため、間隔が長い例は含まれにくい</td></tr>
              <tr><td className="px-3 py-2 border-b">411名中108名（26.3%）</td><td className="px-3 py-2 border-b">営業経験があり次も営業職を希望した方のうち、未経験の別職種も希望した方</td><td className="px-3 py-2 border-b">25〜29歳の希望職種の集計で、実際に転職した割合ではない</td></tr>
              <tr><td className="px-3 py-2 border-b">就職者数0人（令和6年度・令和7年度）</td><td className="px-3 py-2 border-b">厚生労働省「人材サービス総合サイト」に登録された、circus株式会社の職業紹介による就職者数</td><td className="px-3 py-2 border-b">令和5年度以前は登録なし。手数料と返戻金制度はいずれも「有」</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-text-secondary mb-4">
          <strong>当サイトの見方：</strong>面談した方の半数以上が複数の紹介会社と話しており、比較しながら進める使い方が一般的です。一方で、公式ページには、4〜5社と話して電話やメールが増えた方や、面談を断りづらくほぼ毎日面談していた方の振り返りも載っています。面談の予定は、届いた求人を読み比べる時間を残して入れることをおすすめします。
        </p>
        <p className="text-sm text-text-secondary mb-4">
          就職者数が0人と登録されているのは、求人の紹介と応募の支援を紹介先の会社が行い、就職の実績も紹介先の会社に計上されるためとみられます（当サイトの推測で、公式の説明はありません）。ナビの利用者のうち何人が転職したかは、公的な登録情報からは確認できません。実績を確かめたい場合は、紹介先の会社名を聞き、その会社の就職者数を同じサイトで調べる方法があります。
        </p>
        <p className="text-xs text-text-muted mb-8">
          出典：<a href="https://service.circus-group.jp/circus/agentnavi/agent-erabikata/" rel="nofollow noopener" target="_blank" className="underline">転職AGENT Navi「担当者の選び方」</a>（自社集計は2026年12月17日時点。利用記録にもとづく集計で、転職者全体を代表するものではないと注記されています）、<a href="https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/GICB101010.do?action=initDisp&amp;screenId=GICB101010" rel="nofollow noopener" target="_blank" className="underline">厚生労働省「人材サービス総合サイト」</a>の職業紹介事業詳細（許可番号13-ユ-317371、令和8年12月1日現在の掲載情報）。
        </p>

        <div className="rounded-xl border border-border p-4 mb-8 text-sm text-text-secondary">
          <strong>同じ名前の別サービスに注意：</strong>「転職エージェントナビ」で検索すると、複数の転職エージェントを比較して一括登録するサイトとして説明し、運営会社をcircus株式会社以外の会社としている比較記事も表示されます（2026年11月11日確認）。
          circus株式会社の転職AGENT Naviは、一括登録サイトではなく、LINEで予約した電話面談を経て、合う担当者を紹介する仕組みです。口コミや評判を読むときは、記事に書かれている運営会社名と仕組みが一致しているかを確認してください。
        </div>

        <h2>どんなタイプの担当者を紹介してもらえるか（公式LPの例）</h2>
        <p className="text-sm text-text-secondary mb-4">
          公式LPには、紹介できるエージェントの例と、転職が実現した企業の例が掲載されています（2026年12月29日確認）。面談で希望を伝えるときの参考になります。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b">分類</th><th className="bg-gray-50 text-left px-3 py-2 border-b">公式LPの記載</th></tr>
            </thead>
            <tbody>
              <tr><td className="px-3 py-2 border-b">経歴・専門で選ぶ</td><td className="px-3 py-2 border-b">体育会系出身／エンジニア出身／コンサル業界専門／営業職に特化／アニメが大好き（趣味が合う担当者の例）</td></tr>
              <tr><td className="px-3 py-2 border-b">支援の進め方で選ぶ</td><td className="px-3 py-2 border-b">キャリアコーチング式でやりたいことを見つける／キャリアプランから提案する</td></tr>
              <tr><td className="px-3 py-2 border-b">接し方で選ぶ</td><td className="px-3 py-2 border-b">とにかく優しく褒めてモチベーションを管理する／厳しくはっきり伝える</td></tr>
              <tr><td className="px-3 py-2 border-b">転職が実現した企業の例</td><td className="px-3 py-2 border-b">マネーフォワード・リクルート・ビズリーチ・SmartHR・識学・Schoo・エス・エム・エス・リブセンスなど10社のロゴ（件数・時期・職種の記載はありません）</td></tr>
              <tr><td className="px-3 py-2 border-b">紹介されているアドバイザーの経歴の例</td><td className="px-3 py-2 border-b">3名を掲載。マイナビの元キャリアアドバイザーで国家資格キャリアコンサルタントを持つ方／大手証券会社の営業から起業し、人材紹介事業を立ち上げた方／施工管理と人事を経て、キャリアコーチング事業と人材紹介事業を始めた方</td></tr>
              <tr><td className="px-3 py-2 border-b">支援の規模（公称）</td><td className="px-3 py-2 border-b">紹介可能エージェント300名以上・年間転職支援数4,000名以上</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">
          出典：転職AGENT Navi公式LP、2026年12月29日確認。例として挙げられたタイプの担当者を必ず紹介してもらえることを示すものではありません。
        </p>
        <h2>評判を踏まえた転職AGENT Naviの上手な使い方</h2>
        <ol className="list-decimal pl-6 space-y-2 text-sm text-text-secondary mb-3">
          <li><strong>最初の面談で「希望業界」と「担当者に求めること」を具体的に伝える</strong>：公式LPは、性格・考え方・希望業界に強いかどうかで相性を見極めてマッチングすると説明しています。伝えた内容がそのまま紹介の材料になります。</li>
          <li><strong>紹介先エージェントの社名と得意分野を確認する</strong>：アドバイザーは様々な会社に所属しています。実際の求人紹介や書類添削は紹介先の会社が行うので、どの会社の担当者なのかを把握しておくと比較しやすくなります。</li>
          <li><strong>合わなければ早めに担当変更を依頼する</strong>：公式FAQでは、合わないと感じたら別の転職エージェントを紹介できると案内しています（担当変更可能）。</li>
          <li><strong>求人をすぐ見たい人は総合型と併用する</strong>：紹介先との面談を経てから求人提案になるため、急ぐ場合は<Link href="/review/recruit-agent/" className="text-teal underline">リクルートエージェント</Link>などへの直接登録を並行すると時間を短縮できます。併用は公式FAQでもすすめられています。</li>
        </ol>
        <p className="text-xs text-text-muted mb-8">出典：転職AGENT Navi公式LP・FAQ（2026年10月14日確認）。</p>

        <h2>転職AGENT Naviの特徴（公式公表ベース）</h2>
        <div className="space-y-4 mb-8">
          {[
            {
              title: "「担当者の相性」からエージェントを選べる",
              desc: "転職エージェントの満足度は担当者との相性に大きく左右されます。転職AGENT Naviは希望・状況を面談で確認した上で、300名以上のアドバイザーから合う担当者を紹介する仕組みで、担当者の当たり外れという課題への対策を前面に出しています。",
            },
            {
              title: "20代・経歴に自信がない層が主対象",
              desc: "既卒・第二新卒・フリーター・ニートといった、大手エージェントで求人紹介を受けにくいことがある層を主対象として明示しています。",
            },
            {
              title: "10万件以上の求人母数(公称)",
              desc: "紹介先エージェント群の求人を合わせた業界最大級の求人母数から、面談内容に合わせた提案を受けられるとしています。",
            },
            {
              title: "内定までの伴走サポート",
              desc: "エージェント紹介後も、内定まで徹底したサポートを行うと公表しています。紹介して終わりではなく、進捗に応じた再マッチングの相談も可能な設計です。",
            },
          ].map((item, i) => (
            <div key={i} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-1 text-sm">{item.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <h2>転職AGENT Naviが向いている人・向いていない人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">向いている人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>20代で既卒・第二新卒・フリーターから正社員を目指す人</li>
              <li>どの転職エージェントに登録すべきか決められない人</li>
              <li>過去にエージェントの担当者と合わなかった経験がある人</li>
              <li>まず面談で状況を整理してから動きたい人</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">他サービスの方が合う人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>30代以上・キャリアの方向が明確な人 →<Link href="/review/recruit-agent/" className="text-teal underline">リクルートエージェント</Link>や<Link href="/review/doda/" className="text-teal underline">doda</Link>への直接登録が効率的です</li>
              <li>職種特化の深い支援を求める人 →ITなら<Link href="/review/levtech/" className="text-teal underline">レバテックキャリア</Link>や<FelmatTextLink slug="unison-ex" text="ユニゾンキャリア" />、コンサルなら<FelmatTextLink slug="newma" text="NewMA" />が候補です</li>
              <li>ハイクラス・スカウト型を使いたい人 →<Link href="/review/bizreach/" className="text-teal underline">ビズリーチ</Link>が選択肢になります</li>
            </ul>
          </div>
        </div>
        <p className="text-sm text-text-secondary mb-8">
          転職AGENT Naviは「エージェント選びの入口」に当たるサービスです。自分で比較検討できる人は各エージェントへの直接登録の方が早い一方、
          <strong>最初の一歩で迷っている20代には相談先として使いやすい</strong>設計になっています。
        </p>

        <h2>転職AGENT Navi よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <h2>まとめ：転職エージェント選びに迷う20代の相談先</h2>
        <p>
          転職AGENT Naviは、circus株式会社が運営する転職エージェントとのマッチングサービスです。
          300名以上のアドバイザーから相性で担当者を紹介する仕組みで、20代の既卒・第二新卒・フリーターを主な対象としています。利用は無料です。
          「どのエージェントがいいかわからない」段階の人は、
          <FelmatTextLink slug="agent-navi" text="転職AGENT Naviの無料エントリー" />(PR)から面談を受けることをおすすめします。
        </p>

        <FelmatCta slug="agent-navi" heading="転職AGENT Navi公式サイトで無料エントリーする" note="面談・エージェント紹介は無料です。" />

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">転職AGENT Naviを他社と比較・併用する</h3>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <Link href="/review/recruit-agent/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              リクルートエージェントの詳細
            </Link>
            <Link href="/review/mynavi/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              マイナビ転職エージェントの詳細
            </Link>
            <Link href="/age/20s/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              20代の転職ガイド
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
