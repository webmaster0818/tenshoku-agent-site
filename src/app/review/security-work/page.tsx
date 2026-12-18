import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import A8Cta from "@/components/A8Cta";

export const metadata: Metadata = {
  title: "セキュリティーワークの特徴と公式データ｜警備員専門の求人・転職サイトを解説【2026年】",
  description: "0120-753-053はセキュリティーワーク(株式会社ミライユ運営・警備員専門の求人サイト)の無料電話相談窓口です(平日9:30〜18:30)。施設警備・交通誘導・機械警備の求人を全国掲載し、60歳以上活躍中・日払い週払い可などの条件検索に対応しています。公式情報にもとづいて解説します。",
  alternates: { canonical: "/review/security-work/" },
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "セキュリティーワークの特徴と公式データ｜警備員専門の求人・転職サイトを解説【2026年】",
    description: "0120-753-053はセキュリティーワーク(株式会社ミライユ運営・警備員専門の求人サイト)の無料電話相談窓口です(平日9:30〜18:30)。施設警備・交通誘導・機械警備の求人を全国掲載し、60歳以上活躍中・日払い週払い可などの条件検索に対応しています。公式情報にもとづいて解説します。",
  },
};

const faqData = [
  {
    q: "0120-753-053はどこの電話番号ですか？",
    a: "警備員専門の求人・転職サイト「セキュリティーワーク」(株式会社ミライユ運営)の無料電話相談窓口です(受付は平日9:30〜18:30・公式サイト記載)。求人への応募や相談に関する連絡で、身に覚えがない場合は登録・応募の有無を確認のうえご対応ください。",
  },
  {
    "q": "セキュリティーワークの利用に費用はかかりますか？",
    "a": "求職者の利用は無料です。求人掲載側(警備会社)が費用を負担するモデルです。"
  },
  {
    "q": "60歳以上でも求人はありますか？",
    "a": "「60歳以上活躍中・シニア歓迎」の条件に当てはまる求人は428件で、掲載求人845件の約51%です(2026年12月16日に公式サイトの検索結果で確認)。"
  },
  {
    "q": "セキュリティーワークの口コミや評判はありますか？",
    "a": "2026年12月19日に当サイトで確認した範囲では、セキュリティーワークの口コミを掲載した第三者のページはありますが、いずれも回答者数や調査方法が示されておらず、件数と内容を確かめられる口コミは見つかりませんでした。そのため当ページでは口コミの評価を掲載せず、公式サイトの求人数と利用規約の内容をもとに整理しています。"
  },
  {
    "q": "未経験でも警備員になれますか？",
    "a": "警備業界は入職時の法定研修(新任教育)が義務付けられており、未経験歓迎の求人が多い業界です。「ブランクOK」等の条件検索で該当求人をご確認ください。"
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
          { name: "セキュリティーワークの特徴・公式データ" },
        ]}
      />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            セキュリティーワークの特徴と公式データ｜警備員専門の求人・転職サイトを解説【2026年】
          </h1>
          <p className="text-text-secondary leading-relaxed">セキュリティーワークは、株式会社ミライユが運営する警備員・警備スタッフ専門の求人・転職サイトです。施設警備・交通誘導警備・機械警備の業務内容別、「60歳以上活躍中」「日払い・週払い可」「正社員登用制度あり」などのこだわり条件別に全国の警備求人を検索できます。公式サイトで確認できる情報をもとに整理します。</p>
        </div>

        <div className="rounded-2xl border border-navy/15 bg-white p-5 sm:p-6 mb-8">
          <p className="font-bold text-navy mb-2 text-lg">0120-753-053はどこの電話番号か</p>
          <p className="text-sm text-text-secondary leading-relaxed">
            0120-753-053は、株式会社ミライユが運営する警備員専門の求人・転職サイト「セキュリティーワーク」の無料相談窓口です。公式サイトでは「お電話でも無料相談受付中！」として掲載され、受付時間は平日9:30〜18:30です。公式サイトでは、電話で求人の相談ができる窓口として案内されています。この番号からの着信に心当たりがない場合は、セキュリティーワークへの会員登録や求人応募の有無をご確認ください。
          </p>
          <p className="text-xs text-text-muted mt-2">出典：<a href="https://securityguard-work.com/" target="_blank" rel="noopener noreferrer" className="underline">セキュリティーワーク公式サイト</a>（ヘッダー・フッターの電話番号と受付時間、運営会社リンク先 <a href="https://miraiyu.co.jp/" target="_blank" rel="noopener noreferrer" className="underline">株式会社ミライユ</a>）。2026年12月16日に当サイトが確認しました。</p>
        </div>

        <div className="bg-teal/5 rounded-2xl p-5 sm:p-6 mb-10 border border-teal/15">
          <p className="font-bold text-teal mb-2 text-lg">この記事の要点</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li className="flex items-start gap-2"><span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span><span><strong>警備員専門の求人・転職サイト</strong>です。施設警備・交通誘導・機械警備の業務内容別に探せます。</span></li>
            <li className="flex items-start gap-2"><span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span><span><strong>60歳以上活躍中・ブランクOK・日払い週払い可</strong>などシニア・未経験にも開かれた条件検索が特徴です。</span></li>
            <li className="flex items-start gap-2"><span className="text-teal mt-0.5 flex-shrink-0">&#10003;</span><span><strong>電話での無料相談(0120-753-053・平日9:30〜18:30)</strong>に対応し、利用は無料です。</span></li>
          </ul>
        </div>

        <h2>セキュリティーワークの基本データ【2026年12月16日確認】</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">サービス名</th><td className="px-3 py-2 border-b">セキュリティーワーク(警備員・警備スタッフ専門の求人転職サイト)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">運営会社</th><td className="px-3 py-2 border-b">株式会社ミライユ</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">対象</th><td className="px-3 py-2 border-b">警備員・警備スタッフ(施設警備/交通誘導警備/機械警備)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">こだわり条件</th><td className="px-3 py-2 border-b">60歳以上活躍中/ブランクOK/土日祝休み/大手企業/日払い・週払い可/正社員登用制度あり</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">対応エリア</th><td className="px-3 py-2 border-b">全国(都道府県・市区別検索)。公式サイトは東京都・神奈川県・千葉県・埼玉県を中心とした全国各地の求人を掲載と案内しています。掲載求人は845件です(2026年12月16日時点)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">相談窓口</th><td className="px-3 py-2 border-b">電話無料相談 0120-753-053(平日9:30〜18:30)</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">料金</th><td className="px-3 py-2 border-b">求職者は無料</td></tr>
              <tr><th className="bg-gray-50 text-left px-3 py-2 border-b w-32 whitespace-nowrap">公式サイト</th><td className="px-3 py-2 border-b">securityguard-work.com</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-8">出典：セキュリティーワーク公式サイト(securityguard-work.com)、2026年12月16日確認。当サイトでは口コミ・数値の創作は行っていません。なお、2026年11月15日に当サイトで調査した範囲では、口コミサイト「みん評」(サイト内検索・仕事探し/バイト探しサイトカテゴリの掲載一覧)と「コエテコキャリア」(サービス一覧全20ページ・390サービス)のいずれにもセキュリティーワークのページを確認できませんでした。2026年12月19日の検索では、人材会社の記事などに自社アンケートとして口コミを引用したページがありますが、回答者数や調査方法が示されていないため、当ページでは引用していません。件数と内容を確かめられる第三者の評判を確認できなかったため、当ページでは公式サイトの公表データをもとに特徴を整理しています。</p>

        <h2>セキュリティーワークの特徴(公式公表ベース)</h2>
        <div className="space-y-4 mb-8">
          <div className="card-hover p-5"><h3 className="font-bold text-navy mb-1 text-sm">警備職種に絞った専門検索</h3><p className="text-sm text-text-secondary leading-relaxed">施設警備・交通誘導・機械警備という警備業界の主要3業務で求人を分類しており、業務内容の違いを理解した職場選びができます。</p></div>
          <div className="card-hover p-5"><h3 className="font-bold text-navy mb-1 text-sm">シニア・未経験に開かれた設計</h3><p className="text-sm text-text-secondary leading-relaxed">「60歳以上活躍中」「ブランクOK」の条件検索があり、定年後の再就職やミドル・シニアの転職の受け皿になる構成です。</p></div>
          <div className="card-hover p-5"><h3 className="font-bold text-navy mb-1 text-sm">電話相談と会員機能</h3><p className="text-sm text-text-secondary leading-relaxed">フリーダイヤルの無料相談に加え、気になるリスト・閲覧履歴などの会員機能で複数求人を比較しながら進められます。</p></div>
        </div>

        <h2>条件別の掲載求人数【2026年12月16日 当サイト調べ】</h2>
        <p className="text-sm text-text-secondary leading-relaxed mb-3">公式サイトの検索結果ページに表示された件数を、条件ごとに当サイトが確認しました。掲載求人は全体で845件です。</p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead><tr><th className="bg-gray-50 text-left px-3 py-2 border-b">区分</th><th className="bg-gray-50 text-left px-3 py-2 border-b">条件</th><th className="bg-gray-50 text-left px-3 py-2 border-b">求人数</th></tr></thead>
            <tbody>
              <tr><td className="px-3 py-2 border-b">業務内容</td><td className="px-3 py-2 border-b">施設警備</td><td className="px-3 py-2 border-b">321件</td></tr>
              <tr><td className="px-3 py-2 border-b">業務内容</td><td className="px-3 py-2 border-b">交通誘導警備</td><td className="px-3 py-2 border-b">474件</td></tr>
              <tr><td className="px-3 py-2 border-b">業務内容</td><td className="px-3 py-2 border-b">機械警備</td><td className="px-3 py-2 border-b">7件</td></tr>
              <tr><td className="px-3 py-2 border-b">雇用形態</td><td className="px-3 py-2 border-b">正社員</td><td className="px-3 py-2 border-b">222件</td></tr>
              <tr><td className="px-3 py-2 border-b">雇用形態</td><td className="px-3 py-2 border-b">契約社員</td><td className="px-3 py-2 border-b">157件</td></tr>
              <tr><td className="px-3 py-2 border-b">雇用形態</td><td className="px-3 py-2 border-b">アルバイト</td><td className="px-3 py-2 border-b">466件</td></tr>
              <tr><td className="px-3 py-2 border-b">こだわり条件</td><td className="px-3 py-2 border-b">ブランクOK</td><td className="px-3 py-2 border-b">761件</td></tr>
              <tr><td className="px-3 py-2 border-b">こだわり条件</td><td className="px-3 py-2 border-b">未経験歓迎</td><td className="px-3 py-2 border-b">601件</td></tr>
              <tr><td className="px-3 py-2 border-b">こだわり条件</td><td className="px-3 py-2 border-b">60歳以上活躍中・シニア歓迎</td><td className="px-3 py-2 border-b">428件</td></tr>
              <tr><td className="px-3 py-2 border-b">こだわり条件</td><td className="px-3 py-2 border-b">大手企業</td><td className="px-3 py-2 border-b">326件</td></tr>
              <tr><td className="px-3 py-2 border-b">こだわり条件</td><td className="px-3 py-2 border-b">女性活躍中</td><td className="px-3 py-2 border-b">314件</td></tr>
              <tr><td className="px-3 py-2 border-b">こだわり条件</td><td className="px-3 py-2 border-b">日払い・週払いあり</td><td className="px-3 py-2 border-b">188件</td></tr>
              <tr><td className="px-3 py-2 border-b">こだわり条件</td><td className="px-3 py-2 border-b">正社員登用制度あり</td><td className="px-3 py-2 border-b">185件</td></tr>
              <tr><td className="px-3 py-2 border-b">こだわり条件</td><td className="px-3 py-2 border-b">夜勤のみ可</td><td className="px-3 py-2 border-b">130件</td></tr>
              <tr><td className="px-3 py-2 border-b">こだわり条件</td><td className="px-3 py-2 border-b">土日(祝)休み</td><td className="px-3 py-2 border-b">75件</td></tr>
            </tbody>
          </table>
        </div>
        <ul className="space-y-1 text-sm text-text-secondary list-disc pl-5 mb-3">
          <li>未経験歓迎は601件で、全体の約71%です。60歳以上活躍中・シニア歓迎は428件で、約51%です。</li>
          <li>土日(祝)休みは75件で約9%、機械警備は7件です。これらの条件を優先する場合は、総合型の求人サイトとの併用をおすすめします。</li>
          <li>雇用形態はアルバイトが466件と最も多く、正社員は222件で約26%です。</li>
        </ul>
        <p className="text-xs text-text-muted mb-8">出典：<a href="https://securityguard-work.com/search/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">セキュリティーワーク公式サイトの求人検索</a>(2026年12月16日確認)。1件の求人が複数の条件に当てはまる場合があります。割合は掲載求人845件に対する当サイトの計算値です。求人数は日々変わります。</p>

        <h2>登録前に確認したい利用規約の内容</h2>
        <ul className="space-y-2 text-sm text-text-secondary list-disc pl-5 mb-3">
          <li><strong>業務委託の求人が含まれる場合があります</strong>：規約の職業紹介サービス第2条に、取り扱う求人企業の労働条件は業務委託である場合もあると記載されています。雇用契約を希望する場合は、応募前に契約の種類をご確認ください。</li>
          <li><strong>労働条件はご自身で確認する必要があります</strong>：同じ第2条で、会員が求人企業に労働条件を直接確認した後に契約を結ぶものと定められています。</li>
          <li><strong>連絡方法と録音</strong>：運営会社と、サービスを利用する求人企業から、電話・Eメール・郵便等で連絡を受けることがあります(第1条)。品質向上のため、会話が録音される場合があります(第2条)。</li>
          <li><strong>手数料</strong>：求職者から手数料を受け取ることは一切ないと記載されています。</li>
        </ul>
        <p className="text-xs text-text-muted mb-8">出典：<a href="https://miraiyu.co.jp/service-statement/" target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">株式会社ミライユ「サービス利用規約」</a>(2026年12月16日確認)。</p>

        <A8Cta slug="security-work" heading="セキュリティーワーク公式サイトで警備の求人を探す" note="警備員に特化した求人・転職サイトです。利用は無料です。" />

        <h2>セキュリティーワークが向いている人・向いていない人</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">向いている人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>警備業界で職場を変えたい現役警備員</li>
              <li>60歳以上・定年後の再就職先を探している人</li>
              <li>未経験から警備の仕事を始めたい人(履歴書不要の求人例もあります)</li>
            </ul>
          </div>
          <div className="card-hover p-5">
            <h3 className="font-bold text-navy mb-2">他サービスの方が合う人</h3>
            <ul className="space-y-1 text-sm text-text-secondary list-disc pl-4">
              <li>警備以外の職種も含めて探したい人 →総合型サービスをおすすめします</li>
              <li>管制・営業などの警備会社内勤職 →求人の有無を電話相談でご確認ください</li>
            </ul>
          </div>
        </div>

        <h2>セキュリティーワーク よくある質問</h2>
        <div className="mb-8">
          {faqData.map((item, i) => (
            <details key={i} className="faq-item">
              <summary>{item.q}</summary>
              <div className="faq-answer">{item.a}</div>
            </details>
          ))}
        </div>

        <h2>まとめ</h2>
        <p>セキュリティーワークは、警備員に特化した全国対応の求人・転職サイトです。掲載求人845件のうち、未経験歓迎が約71%、60歳以上活躍中・シニア歓迎が約51%を占めており(2026年12月16日当サイト調べ)、利用は無料です。警備業界内での転職・定年後の再就職の起点として使いやすいサービスです。</p>

        <A8Cta slug="security-work" heading="セキュリティーワーク公式サイトで警備の求人を探す" note="警備員に特化した求人・転職サイトです。利用は無料です。" />

        <div className="mt-10 pt-8 border-t border-border">
          <h3 className="font-bold text-navy mb-4">関連ページ</h3>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <Link href="/review/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              転職サービス解説一覧
            </Link>
            <Link href="/age/50s/" className="btn-primary text-sm px-5 py-2.5 bg-navy-light">
              50代の転職ガイド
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
