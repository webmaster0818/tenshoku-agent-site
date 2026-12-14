import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

const TITLE = "キッカケエージェントの評判・特徴は？エンジニア経験者向けIT転職エージェントの実績と利用の流れを公式情報で確認【2026年12月】";
const OFFICIAL = "https://kikkakeagent.co.jp/";
const CHECKED = "2026年12月14日";

export const metadata: Metadata = {
  alternates: { canonical: "/review/kikkake-agent/" },
  title: TITLE,
  description:
    "キッカケエージェントの特徴を、公式サイトの公表内容(許可番号13-ユ-312698、入社後定着率98.49%、一人当たり書類応募数12.14件など)をもとに、集計期間・対象とあわせて整理しています。公式の比較表では未経験対応が「×」のITエンジニア経験者向けのサービスです。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "キッカケエージェントの評判・特徴は？エンジニア経験者向けIT転職エージェントを公式情報で確認【2026年12月】",
    description: "キッカケエージェントの運営会社・許可番号・公表実績(集計期間つき)・利用の流れを、公式サイトの情報で整理しています。利用は無料です。",
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  dateModified: "2026-12-14",
  author: { "@type": "Organization", name: "転職エージェント比較ラボ編集部", url: "https://tenshoku-agent-lab.com" },
  publisher: { "@type": "Organization", name: "転職エージェント比較ラボ", url: "https://tenshoku-agent-lab.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://tenshoku-agent-lab.com/review/kikkake-agent/" },
  inLanguage: "ja",
};

const faqData = [
  {
    q: "キッカケエージェントはIT未経験でも利用できますか？",
    a: "公式サイトの比較表では、キッカケエージェントの「未経験対応」は「×」と表示されています(2026年12月14日確認)。ITエンジニアとしての経験がある方向けのサービスです。未経験からエンジニアを目指す場合は、未経験者向けの窓口があるエージェントやプログラミングスクールもあわせてご検討ください。",
  },
  {
    q: "キッカケエージェントの運営会社はどこですか？",
    a: "Kikkake Creation Inc.(株式会社キッカケクリエイション)です。公式サイトのフッターに「© 2024-2026 Kikkake Creation Inc.」と記載され、有料職業紹介事業の許可番号13-ユ-312698が掲載されています(2026年12月14日確認)。",
  },
  {
    q: "キッカケエージェントの利用に費用はかかりますか？",
    a: "求職者の利用は無料です。公式サイトに「登録は完全無料」と記載されています(2026年12月14日確認)。",
  },
  {
    q: "たくさんの企業に一斉に応募させられることはありますか？",
    a: "公式サイトでは、30〜40社への同時応募はしない方針を掲げ、一人当たりの書類応募数は12.14件(2025年4月〜2026年4月の実績)と公表しています。公式の自社集計による数値です(2026年12月14日確認)。",
  },
  {
    q: "「入社後定着率98.49%」はどのような数値ですか？",
    a: "公式サイトの注記では、2025年1月1日〜2025年12月31日の入社者465人のうち、半年以内に退職した人が7人だったことをもとにした数値です。公式の自社集計で、半年以内の定着を示すものです(2026年12月14日確認)。",
  },
  {
    q: "「年収アップ平均約72万円」は誰が対象の数値ですか？",
    a: "公式サイトの注記では、2025年の20〜30歳の内定承諾者が対象で、年収が減少・維持した方を含む全データの平均です。31歳以上の方は集計の対象に含まれていない点にご留意ください(公式の自社集計、2026年12月14日確認)。",
  },
  {
    q: "今の会社に残ったほうがよい場合はどうなりますか？",
    a: "公式サイトでは、現職に残るのがベストな場合は正直に伝える方針を掲げています(2026年12月14日確認)。転職するかどうか迷っている段階での相談先としても位置づけられています。",
  },
  {
    q: "リモートワークの求人は紹介してもらえますか？",
    a: "公式サイトの比較表では、リモート求人は「△」と表示されています(2026年12月14日確認)。リモート勤務を希望する場合は、カウンセリングで希望を伝え、紹介された求人ごとに勤務形態を確認することをおすすめします。",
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

const th = "bg-gray-50 text-left px-3 py-2 border-b w-36 whitespace-nowrap";
const td = "px-3 py-2 border-b";

function OfficialCta({ heading, note }: { heading: string; note: string }) {
  return (
    <div className="bg-teal/5 rounded-2xl p-5 sm:p-6 mb-10 border border-teal/15 text-center">
      <p className="font-bold text-navy mb-2">{heading}</p>
      <p className="text-xs text-text-muted mb-4">{note}</p>
      <a
        href={OFFICIAL}
        target="_blank"
        rel="nofollow noopener"
        className="inline-flex items-center rounded-lg bg-navy px-6 py-3 text-sm font-bold text-white hover:opacity-90"
      >
        キッカケエージェントの公式サイトを見る
      </a>
    </div>
  );
}

export default function KikkakeAgentReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }} />

      <Breadcrumb
        items={[
          { name: "エージェント一覧", href: "/review/" },
          { name: "キッカケエージェントの評判・特徴" },
        ]}
      />

      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">{TITLE}</h1>
          <p className="text-xs text-text-muted mb-3">最終更新: {CHECKED}（公式サイトの掲載内容を確認して新規作成）</p>
          <p className="text-text-secondary leading-relaxed">
            キッカケエージェントは、Kikkake Creation Inc.(株式会社キッカケクリエイション)が運営する、エンジニア特化のIT転職エージェントです。
            「“量より質”の厳選マッチング」を掲げ、30〜40社への同時応募はしない方針を公表しています。
            公式サイトの比較表では「未経験対応」が「×」となっており、<strong>ITエンジニアとしての経験がある方向けのサービス</strong>です。
            この記事では、公式サイトで確認できる情報を、公表数値の集計期間・対象とあわせて整理します。
          </p>
          <p className="text-xs text-text-muted mt-3">
            {CHECKED}に公式サイト(<a href={OFFICIAL} target="_blank" rel="nofollow noopener" className="underline">kikkakeagent.co.jp</a>)で確認した内容です。当サイトでは口コミ・評点・数値の創作は行っていません。
          </p>
        </div>

        <div className="bg-teal/5 rounded-2xl p-5 sm:p-6 mb-10 border border-teal/15">
          <p className="font-bold text-teal mb-2 text-lg">この記事の要点</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>エンジニア特化のIT転職エージェント</strong>です。公式の比較表では未経験対応が「×」で、ITエンジニア経験者が対象です。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>大量応募をしない方針</strong>で、一人当たりの書類応募数は12.14件(2025年4月〜2026年4月の実績・公式の自社集計)と公表しています。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>入社後定着率98.49%</strong>(2025年の入社者465人中、半年以内の退職7人)、<strong>年収アップ平均約72万円</strong>(2025年の20〜30歳の内定承諾者が対象)を公表しています。いずれも公式の自社集計です。</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span>
              <span><strong>求職者の利用は無料</strong>です。書類作成の代行、企業ごとの面接対策、年収・入社日などの条件交渉の代行を案内しています。</span>
            </li>
          </ul>
        </div>

        <OfficialCta heading="キッカケエージェントの無料相談(ITエンジニア経験者向け)" note="公式サイトに移動します。登録は無料です(公式表記)。" />

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          {[
            { label: "対象", value: "IT経験者" },
            { label: "入社後定着率（公式・半年以内）", value: "98.49%" },
            { label: "一人当たり書類応募数（公式）", value: "12.14件" },
            { label: "料金", value: "無料" },
          ].map((s) => (
            <div key={s.label} className="glass-card p-4 text-center">
              <p className="text-xl font-extrabold text-teal">{s.value}</p>
              <p className="text-xs text-text-muted mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <h2>キッカケエージェントの基本データ【{CHECKED}確認】</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className={th}>サービス名</th><td className={td}>キッカケエージェント(エンジニア特化のIT転職エージェント)</td></tr>
              <tr><th className={th}>運営会社</th><td className={td}>Kikkake Creation Inc.(株式会社キッカケクリエイション)。運営会社サイト <a href="https://kikkakecreation.com" target="_blank" rel="nofollow noopener" className="underline">kikkakecreation.com</a></td></tr>
              <tr><th className={th}>有料職業紹介事業許可番号</th><td className={td}>13-ユ-312698(公式サイトのフッター)</td></tr>
              <tr><th className={th}>対象</th><td className={td}>ITエンジニア経験者(公式の比較表で「未経験対応 ×」)</td></tr>
              <tr><th className={th}>求人数</th><td className={td}>稼働求人数 約15,000件(2026年8月時点・公式の比較表)。公式トップの求人検索には「IT・Web求人 20,502件 公開中」と表示されていました({CHECKED}の表示)</td></tr>
              <tr><th className={th}>リモート求人</th><td className={td}>公式の比較表では「△」</td></tr>
              <tr><th className={th}>担当者</th><td className={td}>エンジニア経験のあるキャリアアドバイザーが多数在籍(公式)</td></tr>
              <tr><th className={th}>サポート内容</th><td className={td}>24項目のヒアリングによるスキル・市場価値の把握と求人提案／エンジニア領域に特化したプロによる書類作成の代行(0から作成)／企業ごとの面接対策(「実際の質問」「評価されるポイント」のリストを共有)／年収・入社日などの条件交渉の代行</td></tr>
              <tr><th className={th}>料金</th><td className={td}>求職者は無料(公式「登録は完全無料」)</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-10">
          出典：キッカケエージェント公式サイト(<a href={OFFICIAL} target="_blank" rel="nofollow noopener" className="underline">kikkakeagent.co.jp</a>)、{CHECKED}確認。公式トップには求人例として大塚商会・CTC・ベイカレント・テクノロジーの求人が掲載されていました(公式トップの求人例であり、常時紹介されることを示すものではありません)。
        </p>

        <h2>公式サイトが公表している実績（集計期間・対象つき）</h2>
        <p className="text-sm text-text-secondary mb-3">
          いずれもキッカケエージェントの公式の自社集計で、第三者による調査ではありません。数値だけでなく、集計期間と対象を確認したうえで参考にしてください。
        </p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className="p-3 text-left">公表値</th>
                <th className="p-3 text-left rounded-tr-lg">集計期間・対象(公式の注記)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">入社後定着率</td><td className="p-3">98.49%</td><td className="p-3">2025年1月1日〜12月31日の入社者465人のうち、半年以内に退職した人が7人</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">年収アップ</td><td className="p-3">平均約72万円</td><td className="p-3">2025年の20〜30歳の内定承諾者が対象。年収の減少・維持を含む全データの平均</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">一人当たり書類応募数</td><td className="p-3">12.14件</td><td className="p-3">2025年4月〜2026年4月の実績</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">転職支援人数</td><td className="p-3">年間2,688名</td><td className="p-3">2024年3月1日〜2025年3月1日に初回面談を実施した求職者数</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">稼働求人数</td><td className="p-3">約15,000件</td><td className="p-3">2026年8月時点(公式の比較表)</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-text-secondary mb-3">
          <strong>当サイトの見方：</strong>入社後定着率は「半年以内」の退職者数をもとにした数値で、1年以上の長期の定着を示すものではありません。
          年収アップ平均約72万円は20〜30歳の内定承諾者が対象のため、31歳以上の方は自分の年代の見込みを面談で確認することをおすすめします。
          一方で、年収が下がった方・変わらなかった方も含めた平均であることが注記されている点は、数値の読み方として参考になります。
        </p>
        <p className="text-xs text-text-muted mb-10">出典：キッカケエージェント公式サイト、{CHECKED}確認。</p>

        <h2>キッカケエージェントの特徴（公式公表ベース）</h2>
        <div className="space-y-4 mb-8">
          {[
            {
              title: "30〜40社の同時応募をしない厳選マッチング",
              desc: "「“量より質”の厳選マッチング」を掲げ、30〜40社への同時応募はしない方針を公表しています。一人当たりの書類応募数は12.14件(2025年4月〜2026年4月の実績)です。",
            },
            {
              title: "24項目のヒアリングで市場価値を把握",
              desc: "公式の比較表では、24項目でスキル・市場価値をヒアリングし、希望に合う求人を提案すると案内しています。",
            },
            {
              title: "現職に残るのがベストなら正直に伝える",
              desc: "転職ありきではなく、現職に残るのがベストな場合は正直に伝える方針を公式に掲げています。",
            },
            {
              title: "書類作成・面接対策・条件交渉の代行",
              desc: "書類はエンジニア領域に特化したプロが0から作成を代行し、面接対策では企業ごとの「実際の質問」「評価されるポイント」のリストを共有するとしています。年収・入社日などの条件交渉も代行します。",
            },
            {
              title: "エンジニア経験のあるアドバイザー",
              desc: "エンジニア経験のあるキャリアアドバイザーが多数在籍していると案内しています。技術スタックや担当工程を前提にした相談をしたい方に向く体制です。",
            },
          ].map((item, i) => (
            <div key={i} className="card-hover p-5">
              <h3 className="font-bold text-navy mb-1 text-sm">{item.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <h2>キッカケエージェントの利用の流れ</h2>
        <ol className="list-decimal pl-5 space-y-1 text-sm text-text-secondary mb-3">
          <li>登録(無料・1分)</li>
          <li>カウンセリング</li>
          <li>求人紹介</li>
          <li>応募・面接</li>
          <li>内定・各種交渉</li>
        </ol>
        <p className="text-xs text-text-muted mb-10">出典：キッカケエージェント公式サイトの利用の流れ(5ステップ)、{CHECKED}確認。</p>

        <h2>キッカケエージェントが向いている人・他サービスが合う人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">向いている人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>ITエンジニアとしての実務経験がある方</li>
              <li>多数の企業への一斉応募ではなく、応募先を絞って進めたい方</li>
              <li>転職するかどうかを含めて、エンジニア経験のある担当者に相談したい方</li>
              <li>書類作成や面接対策、条件交渉の支援を受けたい方</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">他サービスが合う人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>IT未経験からエンジニアを目指す方 →<Link href="/review/unison-career/" className="text-teal underline">ユニゾンキャリア</Link>(未経験者向けの窓口あり)や<Link href="/type/inexperienced/" className="text-teal underline">未経験向けの転職エージェント</Link>が候補です</li>
              <li>学習から始めたい方 →<Link href="/review/samurai-engineer/" className="text-teal underline">侍エンジニア</Link>や<Link href="/review/techcamp/" className="text-teal underline">テックキャンプ</Link>などのプログラミングスクールを確認できます</li>
              <li>IT特化の大手と比べたい方 →<Link href="/review/levtech/" className="text-teal underline">レバテックキャリア</Link>・<Link href="/review/geekly/" className="text-teal underline">ギークリー</Link></li>
              <li>リモート勤務を最優先したい方は、公式の比較表でリモート求人が「△」のため、面談で求人の勤務形態をご確認ください</li>
            </ul>
          </div>
        </div>
        <p className="text-sm text-text-secondary mb-10">
          転職エージェントは2〜3社の併用が一般的です。IT特化のエージェント同士を比べ、求人の幅を確認したいときは<Link href="/review/recruit-agent/" className="text-teal underline">リクルートエージェント</Link>などの総合型を加える組み合わせをおすすめします。
        </p>

        <h2>キッカケエージェント よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <h2>まとめ：応募先を絞って進めたいITエンジニア経験者向け</h2>
        <p>
          キッカケエージェントは、Kikkake Creation Inc.が運営するエンジニア特化のIT転職エージェントです。
          30〜40社の同時応募をしない方針を掲げ、入社後定着率98.49%(半年以内)や年収アップ平均約72万円(20〜30歳の内定承諾者)を公式の自社集計として公表しています。
          対象はITエンジニア経験者で、利用は無料です。条件の詳細は公式サイトでご確認ください。
        </p>

        <OfficialCta heading="キッカケエージェントの公式サイトで詳細を確認する" note="公式サイトに移動します。" />

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">キッカケエージェントを他社と比較・併用する</h3>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <Link href="/review/levtech/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              レバテックキャリアの詳細
            </Link>
            <Link href="/review/unison-career/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              ユニゾンキャリアの詳細
            </Link>
            <Link href="/type/it-engineer/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              ITエンジニア向けエージェント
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
