import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

const TITLE = "ウェブフリの評判・口コミは？スクール料金と返金条件【2026年11月】";
const H1 = "ウェブフリの評判・口コミは？フリーランス育成スクールの料金・返金条件を解説【2026年11月】";
const OFFICIAL = "https://webfree-official.com/";
const LAW = "https://hatch-inc.jp/law_webfree.html";

export const metadata: Metadata = {
  alternates: { canonical: "/review/webfree/" },
  title: TITLE,
  description:
    "ウェブフリ（株式会社HATCH運営）は転職エージェントではなく、有料のフリーランス育成スクールです。受講料49.5万〜154万円（税込）の全プラン、コース、サポート内容、クーリングオフ・解約条件、運営会社、口コミの出典を公式情報で整理しています（2026年11月30日確認）。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: TITLE,
    description:
      "ウェブフリは有料のフリーランス育成スクールです。料金・コース・サポート・返金条件・運営会社・口コミの出典を公式情報にもとづいて解説します（2026年11月30日確認）。",
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  datePublished: "2026-11-30",
  dateModified: "2026-11-30",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/review/webfree/" },
  inLanguage: "ja",
};

const plans = [
  { group: "スピードプラン", name: "3ヶ月スピードプラン", price: "495,000円", period: "契約締結時より90日間", course: "SNS運用代行／SEOライティング" },
  { group: "スピードプラン", name: "5ヶ月スピードプラン", price: "990,000円", period: "契約締結時より150日間", course: "WEBデザイン（集中）／SNSマーケティング／映像制作" },
  { group: "スピードプラン", name: "9ヶ月スピードプラン", price: "1,430,000円", period: "契約締結時より270日間", course: "WEBデザイン制作" },
  { group: "ベーシックプラン", name: "4ヶ月プラン", price: "660,000円", period: "契約締結時より120日間", course: "SNS運用代行／SEOライティング" },
  { group: "ベーシックプラン", name: "6ヶ月プラン", price: "1,100,000円", period: "契約締結時より180日間", course: "WEBデザイン（集中）／SNSマーケティング／映像制作" },
  { group: "ベーシックプラン", name: "10ヶ月プラン", price: "1,540,000円", period: "契約締結時より300日間", course: "WEBデザイン制作" },
  { group: "AIプラン", name: "3ヶ月スピードAIプラン", price: "715,000円", period: "契約締結時より90日間", course: "公式のプラン紹介・カリキュラムページに記載なし" },
  { group: "AIプラン", name: "4ヶ月AIプラン", price: "880,000円", period: "契約締結時より120日間", course: "同上" },
  { group: "AIプラン", name: "5ヶ月AIプラン", price: "1,200,000円", period: "契約締結時より150日間", course: "同上" },
  { group: "AIプラン", name: "6ヶ月AIプラン", price: "1,320,000円", period: "契約締結時より180日間", course: "同上" },
];

const faqData = [
  {
    q: "ウェブフリは転職エージェントですか？",
    a: "いいえ。ウェブフリは、株式会社HATCHが運営する有料のオンラインスクールで、公式サイトでは「WEB未経験者がWEB業界でフリーランスとして稼ぐスキルを教えるオンラインスクール」と案内されています。求人を紹介して企業への転職を支援する転職エージェント（求職者は無料）とは仕組みが異なり、受講者が受講料を支払ってスキルを学ぶサービスです（2026年11月30日確認）。",
  },
  {
    q: "ウェブフリの料金はいくらですか？",
    a: "特定商取引法に基づく表記では、3ヶ月スピードプラン495,000円から10ヶ月プラン1,540,000円まで、10種類のプランの販売価格（いずれも税込）が掲載されています。プラン紹介ページでは月額23,600円〜の分割払いの例が示され、よくある質問では48回払いまで対応と案内されています。受講コースによってはAdobeソフトの契約料金が別途必要です（2026年11月30日確認）。",
  },
  {
    q: "契約後に解約・返金はできますか？",
    a: "特定商取引法に基づく表記では、契約締結時より8日間はクーリングオフが可能で、9日目以降のお客様都合によるキャンセルや返金は「やむを得ない事情がある場合に限り」解約できると記載されています。公式コラムでも、8日以降の解約は原則受け付けておらず、やむを得ない事情がある場合は個別に相談可能と説明されています。契約前に契約書面で条件を確認することをおすすめします（2026年11月30日確認）。",
  },
  {
    q: "卒業すれば収入や案件獲得は保証されますか？",
    a: "保証はありません。特定商取引法に基づく表記に「本商品に示された表現や再現性には個人差があり、必ずしも利益や効果を保証したものではございません」と明記されており、卒業生のビフォーアフターにも「効果には個人差があり、結果を保証するものではありません」と注記されています（2026年11月30日確認）。",
  },
  {
    q: "仕事をしながら受講できますか？",
    a: "公式のよくある質問では、ほとんどの方が本業の仕事をしながら始めると案内されています。ただし最低週14時間の学習が必要とされており、学習計画は無料カウンセリングで状況を聞いたうえで決めると説明されています。受講は完全オンラインで、主にChatWorkとZoomを使います（2026年11月30日確認）。",
  },
  {
    q: "経済産業省のリスキリング事業の対象になりますか？",
    a: "公式サイトのトップページには、ウェブフリが経済産業省「リスキリングを通じたキャリアアップ支援事業」に採択され、諸条件を満たすことで最大70%キャッシュバックと掲載されています。ただし2026年11月30日時点では、トップページからリンクされた詳細ページが「ページが見つかりません」と表示され、条件を確認できませんでした。対象プランや条件は無料カウンセリングで確認することをおすすめします。",
  },
  {
    q: "講師との相性が合わない場合は変更できますか？",
    a: "公式のよくある質問では、担当講師の変更は可能と案内されています。講師は、Web制作領域で活躍している現役フリーランスとされています（2026年11月30日確認）。",
  },
  {
    q: "申し込みはどのように進みますか？",
    a: "公式サイトでは、LINEで友だち登録→簡単なアンケート→日程調整→オンラインでの無料カウンセリング、の流れが案内されています。受講に必要なものはパソコン（Windows・Macどちらでも可）とZoomの使用環境です（2026年11月30日確認）。",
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

function OfficialCta() {
  return (
    <div className="my-8 rounded-2xl border border-teal/20 bg-teal/5 p-5 sm:p-6 text-center">
      <p className="font-bold text-navy mb-3">ウェブフリの公式サイトで無料カウンセリングの内容を確認する</p>
      <a href={OFFICIAL} target="_blank" rel="nofollow noopener" className="btn-primary text-sm px-6 py-3 inline-block">
        ウェブフリ公式サイト（webfree-official.com）
      </a>
      <p className="text-xs text-text-muted mt-3">無料カウンセリングはオンラインで行われます。受講は有料です（税込49.5万円〜）。</p>
    </div>
  );
}

const th = "bg-gray-50 text-left px-3 py-2 border-b";
const td = "px-3 py-2 border-b";

export default function WebfreeReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <Breadcrumb
        items={[
          { name: "エージェント一覧", href: "/review/" },
          { name: "ウェブフリの評判・口コミ" },
        ]}
      />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">{H1}</h1>
          <p className="text-xs text-text-muted mb-3">
            公開日・最終更新: 2026年11月30日（公式サイト・特定商取引法に基づく表記・運営会社サイト・国税庁法人番号公表サイトを同日に確認）
          </p>
          <p className="text-text-secondary leading-relaxed">
            ウェブフリは、株式会社HATCHが運営する、Web未経験者向けのフリーランス育成スクールです。
            SNS運用・SEOライティング・Webデザイン・映像制作などのスキルを学び、受講中に講師の監修のもとで案件の獲得から納品までを体験できる点を特徴としています。
            当サイトでは、ウェブフリの料金・コース・サポート内容・返金条件・運営会社と、口コミ・評判の出典を、公式に公開されている情報をもとに整理しています。
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 sm:p-6 mb-8 border-2 border-amber-300">
          <p className="font-bold text-navy text-lg mb-2">ウェブフリは転職エージェントではなく、有料のスクールです</p>
          <p className="text-sm text-text-secondary leading-relaxed">
            当サイトは転職エージェントの比較サイトですが、ウェブフリは<strong>転職エージェントではありません</strong>。
            転職エージェントは企業からの成功報酬で運営され、求職者は無料で求人紹介を受けられますが、
            ウェブフリは<strong>受講者が受講料（税込49.5万〜154万円）を支払ってスキルを学ぶ有料のスクール</strong>です。
            会社員としての転職先を紹介してもらうサービスではない点を踏まえてお読みください。
            会社員への転職をお考えの方は<Link href="/review/" className="text-teal underline">転職エージェント・転職サービスの一覧</Link>をご覧ください。
          </p>
        </div>

        <div className="bg-teal/5 rounded-2xl p-5 sm:p-6 mb-10 border border-teal/15">
          <p className="font-bold text-teal mb-2 text-lg">この記事の要点（2026年11月30日確認）</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            {[
              <><strong>フリーランスとして稼ぐことを目標にした実践型のスクールです</strong>。スキルの学習に加えて、協力企業の実案件やクラウドソーシングでの受注〜納品を講師のサポートのもとで体験するカリキュラムが公表されています。</>,
              <><strong>受講料は税込49.5万円〜154万円</strong>（特定商取引法に基づく表記に10プランを掲載）。分割払いは48回まで対応と案内されています。</>,
              <><strong>オンライン完結で、本業と並行して学べる設計です</strong>。チャットでの質問、隔週のコーチング、オンラインセミナー、作業会が用意されています。ただし最低週14時間の学習が必要とされています。</>,
              <><strong>クーリングオフは契約から8日間</strong>。9日目以降の自己都合による解約・返金は「やむを得ない事情がある場合に限り」とされています。収入や成果の保証はありません。</>,
            ].map((t, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>

        <h2>ウェブフリの基本データ・運営会社【2026年11月30日確認】</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className={`${th} w-32 whitespace-nowrap`}>サービス名</th><td className={td}>ウェブフリ（webfree）／実践型フリーランス育成スクール（オンライン）</td></tr>
              <tr><th className={th}>サービスの種類</th><td className={td}>有料のオンラインスクール（転職エージェント・求人紹介サービスではありません）</td></tr>
              <tr><th className={th}>運営会社</th><td className={td}>株式会社HATCH（法人番号 7120001242283）</td></tr>
              <tr><th className={th}>所在地</th><td className={td}>東京都渋谷区道玄坂1丁目10-5 10F</td></tr>
              <tr><th className={th}>代表者</th><td className={td}>代表取締役 川元 理代（特定商取引法に基づく表記では運営統括責任者）</td></tr>
              <tr><th className={th}>設立・資本金</th><td className={td}>2021年12月設立・資本金900万円</td></tr>
              <tr><th className={th}>事業内容</th><td className={td}>オンラインコーチング事業／コミュニティ運営事業／SNS支援事業／メディア事業</td></tr>
              <tr><th className={th}>連絡先</th><td className={td}>電話 03-4503-8001（公式はできる限りEメールでの問い合わせを依頼）・お問い合わせフォーム</td></tr>
              <tr><th className={th}>受講料</th><td className={td}>税込495,000円〜1,540,000円（10プラン）</td></tr>
              <tr><th className={th}>支払い方法</th><td className={td}>現金振込・クレジットカード・ショッピングクレジット（分割は48回払いまで）</td></tr>
              <tr><th className={th}>受講形式</th><td className={td}>完全オンライン（ChatWork・Zoom）</td></tr>
              <tr><th className={th}>必要なもの</th><td className={td}>パソコン（Windows・Mac可）とZoomの使用環境。コースによりAdobeソフトの契約料金が別途必要</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">
          出典：ウェブフリ公式サイト（<a href={OFFICIAL} rel="nofollow noopener" target="_blank" className="underline">webfree-official.com</a>：トップ・プラン紹介・よくあるご質問・学習カリキュラム）、
          特定商取引法に基づく表記（<a href={LAW} rel="nofollow noopener" target="_blank" className="underline">hatch-inc.jp/law_webfree.html</a>）、
          株式会社HATCH 会社概要（<a href="https://hatch-inc.jp/company/" rel="nofollow noopener" target="_blank" className="underline">hatch-inc.jp/company/</a>）、
          国税庁 法人番号公表サイト（商号「株式会社ＨＡＴＣＨ」・所在地「東京都渋谷区道玄坂１丁目１０－５渋谷プレイス１０Ｆ」で掲載）。いずれも2026年11月30日に確認しました。
        </p>

        <h2>ウェブフリの料金（全10プラン・税込）</h2>
        <p>
          特定商取引法に基づく表記に掲載されている販売価格と提供期間は次のとおりです。
          受講できるコースは、公式の学習カリキュラムページでプランごとに案内されている内容を当サイトで対応させています。
        </p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th className={`${th} whitespace-nowrap`}>プラン</th>
                <th className={`${th} whitespace-nowrap`}>販売価格（税込）</th>
                <th className={`${th} whitespace-nowrap`}>提供期間</th>
                <th className={th}>受講可能コース</th>
              </tr>
            </thead>
            <tbody>
              {plans.map((p) => (
                <tr key={p.name}>
                  <td className={`${td} whitespace-nowrap`}>{p.name}</td>
                  <td className={`${td} whitespace-nowrap font-bold`}>{p.price}</td>
                  <td className={`${td} whitespace-nowrap`}>{p.period}</td>
                  <td className={td}>{p.course}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="text-sm text-text-secondary list-disc pl-5 mb-3 space-y-1">
          <li>同じ表記には、入会金110,000円（税込）＋月額制の「スタンダードプラン」（月額19,800円／年間一括198,000円）・「ブースタープラン」（月額30,800円／年間一括308,000円）も掲載されています。どのサービスの料金かは表記上に明記されていないため、詳細は公式にご確認ください。</li>
          <li>プラン紹介ページでは「月額23,600円〜」の支払い例と、分割払い・支払い相談の制度があることが案内されています。</li>
          <li>代金の支払い時期は「契約締結日より8日以内」と記載されています。</li>
          <li>AIプランの内容は、2026年11月30日時点でプラン紹介・学習カリキュラムページには掲載がありませんでした。</li>
        </ul>
        <p className="text-xs text-text-muted mb-8">出典：特定商取引法に基づく表記（販売価格・サービスの提供時期・支払い方法・支払い時期）、ウェブフリ公式サイトのプラン紹介・学習カリキュラム・よくあるご質問（2026年11月30日確認）。</p>

        <h2>コース・プランとサポート内容</h2>
        <p>
          公式サイトのトップページでは、SEOライティング・SNS運用代行・動画編集・WEBデザイン集中・映像制作・SNSマーケティング・WEBデザイン制作の7コースが紹介されています
          （動画編集コースは、学習カリキュラムページのプラン別の受講可能コースには掲載がありません）。
          プランは、サポート期間の長い「ベーシックプラン」と、期間を短くした「スピードプラン」に分かれています。
        </p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th className={th}>プラン</th>
                <th className={th}>サポート・チャット期間</th>
                <th className={th}>会員サイト視聴期間</th>
                <th className={th}>達成目標（公式）</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className={td}>3ヶ月／4ヶ月</td><td className={td}>3ヶ月／4ヶ月</td><td className={td}>6ヶ月／8ヶ月</td><td className={td}>SNS・SEOについての基礎知識を身につける</td></tr>
              <tr><td className={td}>5ヶ月／6ヶ月</td><td className={td}>5ヶ月／6ヶ月</td><td className={td}>10ヶ月／12ヶ月</td><td className={td}>WEBデザインを作れるようになること（UI/UX設計・LP作成などの基礎）</td></tr>
              <tr><td className={td}>9ヶ月／10ヶ月</td><td className={td}>9ヶ月／10ヶ月</td><td className={td}>1年6ヶ月／1年8ヶ月</td><td className={td}>簡易Webサイトを作れるようになること（バナー・HP・LP・ロゴ制作の基礎）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">左がスピードプラン、右がベーシックプランです。</p>
        <div className="space-y-4 mb-4">
          {[
            { title: "スタートミーティングで目標とキャリア像を明確化", desc: "受講開始時にオンラインのスタートミーティングを行い、目標収益や理想のキャリア像を明確にしてから学習を始める流れです。興味・適性をコーチングで確認し、オーダーメイドのカリキュラムを作ると案内されています。" },
            { title: "質問し放題のチャットと隔週のコーチング", desc: "学習中の疑問はChatWorkで講師に質問でき、隔週の進捗会議（コーチングセッション・Zoom）で学習コーチが進捗を確認します。各プランにライフコーチングセッションが含まれます。" },
            { title: "受講中に案件の獲得〜納品を体験", desc: "基礎学習のあと、ウェブフリの協力企業の実際の案件や、クラウドソーシングで受注した案件の納品までを講師のサポートのもとで体験すると公式のよくある質問で説明されています。オンライン営業トレーニング、ポートフォリオ制作、事業パートナー開拓も学習内容に挙げられています。" },
            { title: "セミナー・作業会・受講生交流会", desc: "オンラインセミナー（隔週日曜日）、オンライン・オフラインの作業会、受講生限定の交流会が用意されています。講師は、Web制作領域で活動する現役フリーランスで、相性が合わない場合は変更も可能です。" },
          ].map((item, i) => (
            <div key={i} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-1 text-sm">{item.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-text-muted mb-8">出典：ウェブフリ公式サイトのトップ・ウェブフリについて・学習カリキュラム・プラン紹介・よくあるご質問（2026年11月30日確認）。</p>

        <OfficialCta />

        <h2 id="refund">解約・返金・保証の条件【特定商取引法に基づく表記より】</h2>
        <p>
          高額な受講料を支払うサービスのため、契約前に確認しておきたい条件を、特定商取引法に基づく表記の記載どおりに整理します（2026年11月30日確認）。
        </p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className={`${th} w-40`}>クーリングオフ</th><td className={td}>契約締結時より8日間は可能</td></tr>
              <tr><th className={th}>9日目以降の解約・返金</th><td className={td}>お客様都合によるキャンセル・返金は、やむを得ない事情がある場合に限り解約できる</td></tr>
              <tr><th className={th}>成果の保証</th><td className={td}>「表現や再現性には個人差があり、必ずしも利益や効果を保証したものではございません」と記載</td></tr>
              <tr><th className={th}>商品以外の代金</th><td className={td}>なし（ただし公式のプラン紹介ページに、コースによりAdobeソフトの契約料金が別途必要と記載）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-text-secondary mb-3">
          運営会社による公式コラム「ウェブフリってやばい？」（2026年6月18日更新）でも、申し込みから8日以内はクーリングオフが適用され、それ以降の解約は原則受け付けておらず、やむを得ない事情がある場合は個別に相談可能と説明されています。
        </p>
        <p className="text-sm text-text-secondary mb-8">
          当サイトでは、無料カウンセリングの段階で「受講するコースの総額（分割手数料を含む）」「Adobeソフトなど別途かかる費用」「中途解約時の扱い」を確認し、契約書面の内容と照らし合わせてから申し込むことをおすすめします。
          トラブルが生じた場合は、消費者ホットライン（188）で最寄りの消費生活センターに相談できます。
        </p>

        <h2>経済産業省「リスキリングを通じたキャリアアップ支援事業」について</h2>
        <p className="mb-8">
          公式サイトのトップページには、ウェブフリが経済産業省「リスキリングを通じたキャリアアップ支援事業」に採択され、諸条件を満たすことで最大70%キャッシュバックと掲載されています（2026年11月30日確認）。
          ただし同日時点で、トップページからリンクされた詳細ページ（webfree-official.com/careerup）は「ページが見つかりません」と表示され、対象プランや条件を確認できませんでした。
          また、経済産業省の採択事業者一覧（PDF）はアクセスが拒否されたため、当サイトでは採択の記載を照合できていません。
          補助の対象になるかどうかは、無料カウンセリングで条件を確認されることをおすすめします。
        </p>

        <h2 id="reviews">ウェブフリの口コミ・評判の傾向（出典あり・2026年11月30日調査）</h2>
        <p>
          「ウェブフリ 評判」「ウェブフリ 口コミ」の検索結果（Yahoo!検索・2026年11月30日）の上位には、運営会社による公式コラムと、スクール比較・解説記事が並んでいました。
          当サイトでは、実際に閲覧できた一次的な声のみを出典を明記して整理しています。架空の体験談や独自の点数は掲載していません。
        </p>

        <h3 className="font-bold text-navy mb-2">運営会社が公表している受講者アンケートの声</h3>
        <p className="text-sm text-text-secondary mb-3">
          公式コラム「ウェブフリってやばい？そう言われる理由と実態を運営会社が徹底解説」（2026年6月17日公開・6月18日更新）には、ウェブフリが独自に収集した受講者アンケートとして、良い声とネガティブな声の両方が掲載されています。
          運営会社の掲載であり、第三者の口コミではない点にご注意ください。内容は当サイトで要約しています。
        </p>
        <div className="grid sm:grid-cols-2 gap-4 mb-3">
          <div className="card-hover p-5">
            <p className="font-bold text-navy mb-2 text-sm">良い声として掲載されている内容</p>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>小さな質問にもコーチから丁寧な返答がある</li>
              <li>受講中に案件を獲得し、収益化まで経験できた</li>
              <li>パソコンが苦手でも一から教えてもらえた</li>
              <li>毎日の日報提出があり、学習を続けやすかった</li>
              <li>面談で受講内容以外の相談にも応じてもらえた</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <p className="font-bold text-navy mb-2 text-sm">ネガティブな声として掲載されている内容</p>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>受講料が高額で、申し込み前に金額面の不安があった</li>
              <li>コーチとのやり取りの時間帯が合わないことがあった</li>
              <li>卒業後にサポートがなくなり、その後の活動に不安を感じた</li>
              <li>本業と並行しての学習時間の確保が難しい時期があった</li>
              <li>入会前のカウンセリングが複数回あり、始めるまでに時間がかかった</li>
            </ul>
          </div>
        </div>
        <p className="text-sm text-text-secondary mb-6">
          公式サイトの「卒業後について」には、営業職から転身した卒業生2名のビフォーアフター（月収25万円→61万円のWebデザイナー、月収20万円→40万円のプログラマー）も掲載されていますが、いずれも「効果には個人差があり、結果を保証するものではありません」と注記されています。
        </p>

        <h3 className="font-bold text-navy mb-2">受講者本人による公開の体験談</h3>
        <p className="text-sm text-text-secondary mb-3">
          noteに公開されている受講者本人の体験談「【ウェブフリ】リアル体験談 | 話題のフリーランス育成スクールに通ってみた！」（投稿者：Fumiさん、2022年1月11日投稿）を確認しました（2026年11月30日閲覧）。
          半年間受講した方の記事で、要旨は次のとおりです（当サイト要約）。2022年当時の内容のため、現在のコース・料金・サポート体制とは異なる可能性があります。
        </p>
        <ul className="text-sm text-text-secondary list-disc pl-5 mb-3 space-y-1">
          <li><strong>良かった点</strong>：座学中心だった以前のスクールと比べて実践型のカリキュラムだったこと、マンツーマンのコーチングやChatWorkでの質問・フィードバック、進捗シートで学習ペースが見えたこと、受講中にクラウドソーシングなどで実務経験を積めたこと。</li>
          <li><strong>物足りなかった点</strong>：他の受講生と交流できる勉強会の回数がもう少し多いとよかったこと。</li>
        </ul>
        <p className="text-sm text-text-secondary mb-6">
          口コミサイト「みん評」のウェブフリのページ（検索結果の表示では2件）は、2026年11月30日に閲覧を試みましたがアクセスが拒否されたため、内容を確認できていません。
        </p>

        <div className="bg-teal/5 rounded-2xl p-5 mb-3 border border-teal/15">
          <p className="font-bold text-teal mb-1">当サイトの見方</p>
          <p className="text-sm text-text-secondary leading-relaxed">
            公開されている声からは、「一人では続けにくい学習を、コーチングとチャットで伴走してもらえる」「受講中に実際の案件を経験できる」点が評価されている一方、
            「受講料の高さ」「学習時間の確保」「卒業後の自走」が注意点として挙がっていることが読み取れます。
            運営会社・代表者・特定商取引法に基づく表記は公開されており、法人番号公表サイトでも法人の登記を確認できます。
            伴走型のサポートに価値を感じる方は、まず無料カウンセリングで学習時間の目安と総額を確認し、納得したうえで申し込むのがおすすめです。
          </p>
        </div>
        <p className="text-xs text-text-muted mb-8">
          出典：ウェブフリ公式コラム「ウェブフリってやばい？」（webfree-official.com/column/webfree-yabai/）、公式サイト「卒業後について」（webfree-official.com/support/）、
          note「【ウェブフリ】リアル体験談」（note.com/fr_fumin/n/n77e6cf29cd2b）。いずれも2026年11月30日に確認しました。他社の比較・解説記事は口コミの出典にしていません。
        </p>

        <h2>ウェブフリが向いている人・ほかの選択肢が合う人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">ウェブフリが向いている人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>Web未経験から、副業・フリーランスとして稼ぐスキルを身につけたい人</li>
              <li>一人での独学が続かず、コーチの伴走や進捗管理がほしい人</li>
              <li>スキル学習だけでなく、案件獲得・営業の方法まで学びたい人</li>
              <li>本業を続けながら、週14時間以上の学習時間を確保できる人</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">ほかの選択肢が合う人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>会社員として転職先を探したい人 →無料で使える<Link href="/review/" className="text-teal underline">転職エージェント</Link>が向いています。未経験の職種に挑戦する場合は<Link href="/type/inexperienced/" className="text-teal underline">未経験からの転職</Link>もご覧ください</li>
              <li>すでにITスキルがあり、フリーランスの案件を紹介してほしい人 →<Link href="/knowledge/freelance-agent/" className="text-teal underline">ITフリーランスエージェントの比較</Link>をご覧ください</li>
              <li>フリーランスになるリスク（収入・社会保険・取引トラブル）を先に確認したい人 →<Link href="/knowledge/freelance-engineer-yametoke/" className="text-teal underline">フリーランスエンジニアはやめとけと言われる理由</Link>で公的データを整理しています</li>
            </ul>
          </div>
        </div>
        <p className="text-sm text-text-secondary mb-8">
          ウェブフリは「スキルを学んで自分で仕事を獲得する」ためのスクールで、転職エージェントは「企業への就職先を紹介してもらう」サービスです。
          目的が会社員としての転職であれば、まず無料の転職エージェントで求人を確認し、フリーランスとして独立したい場合にスクールを検討する、という順番が費用面でも無理のない進め方です。
        </p>

        <h2>ウェブフリ よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <h2>まとめ：伴走型でフリーランスを目指したい人の有料スクール</h2>
        <p>
          ウェブフリは、株式会社HATCHが運営する有料のフリーランス育成スクールです。
          受講料は税込49.5万〜154万円で、チャット・隔週のコーチング・セミナー・作業会による伴走と、受講中に案件の獲得〜納品を体験できるカリキュラムが特徴です。
          クーリングオフは契約から8日間で、それ以降の自己都合の解約はやむを得ない事情がある場合に限られ、成果の保証もありません。
          受講を検討される方は、無料カウンセリングで総額・学習時間・解約条件を確認したうえで、ご自身の目標に合うかを判断されることをおすすめします。
        </p>

        <OfficialCta />

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">あわせて読みたい</h3>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <Link href="/knowledge/freelance-agent/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ITフリーランスエージェントの比較</Link>
            <Link href="/knowledge/freelance-engineer-yametoke/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">フリーランスはやめとけと言われる理由</Link>
            <Link href="/type/inexperienced/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">未経験からの転職</Link>
            <Link href="/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">ランキングTOPへ</Link>
          </div>
        </div>
      </article>
    </>
  );
}
