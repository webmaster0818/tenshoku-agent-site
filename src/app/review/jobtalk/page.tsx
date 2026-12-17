import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/review/jobtalk/" },
  title: "転職会議の評判は？口コミの掲載率94.1%・閲覧に必要な口コミパスの条件と解約方法を公式で確認【2026年12月】",
  description:
    "転職会議の評判を判断する材料を公式サイトで確認しました。投稿の掲載率94.1%、企業からの削除申請のうち掲載を続けた割合71.0%、評価点数の決まり方、口コミパスの入手方法と解約、会社に知られる可能性を掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "転職会議の評判は？口コミの掲載率94.1%と口コミパスの注意点【2026年12月】",
    description: "転職会議の口コミの審査、評価点数の仕組み、口コミパスの条件を公式情報で確認しています。",
  },
};

const CHECKED = "2026年12月17日";
const link = "text-teal font-bold hover:underline";

function Table({ head, rows, right = true }: { head: string[]; rows: ReactNode[][]; right?: boolean }) {
  return (
    <div className="overflow-x-auto mb-4">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-navy text-white">
            {head.map((h, i) => (
              <th key={h} className={`p-3 ${i > 0 && right ? "text-right" : "text-left"}${i === 0 ? " rounded-tl-lg" : ""}${i === head.length - 1 ? " rounded-tr-lg" : ""}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, j) => (
            <tr key={j} className="border-b border-gray-100">
              {r.map((c, i) => (
                <td key={i} className={`p-3${i > 0 && right ? " text-right whitespace-nowrap" : ""}${i === 0 ? " font-bold text-navy" : ""}`}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const th = "bg-gray-50 text-left px-3 py-2 border-b w-36 whitespace-nowrap";
const td = "px-3 py-2 border-b";

const faq = [
  {
    q: "転職会議は無料で使えますか？",
    a: "会員登録と求人の検索は無料です。口コミの閲覧には口コミパスが必要で、口コミを投稿して獲得する方法と、定期購読を購入する方法があります。投稿して獲得する方法なら、費用はかかりません。",
  },
  {
    q: "転職会議の口コミパスを解約するにはどうすればよいですか？",
    a: "次回決済日の前日までに、マイページの口コミパス確認ページから購読停止の手続きを行います。決済日は前回の決済日から30日後です。転職会議を退会した場合も、定期購読は同時に停止されます。",
  },
  {
    q: "転職会議に登録すると、勤務先に知られますか？",
    a: "公式ヘルプは、登録情報が勤め先に伝わることはないと案内しています。ただし、口コミには投稿時の職種・年齢・性別などが表示されます。少人数の職場では、書いた内容から推測される可能性があるため、個別の出来事の書き方に注意が必要です。",
  },
  {
    q: "転職会議に投稿した口コミは削除できますか？",
    a: "投稿者本人による削除は受け付けていません。修正は1投稿につき1回までで、退会後は修正もできません。退会しても口コミは掲載され続けるため、投稿前に内容を見直してください。",
  },
  {
    q: "会社は転職会議の悪い口コミを消せますか？",
    a: "企業や代理人弁護士は削除を申請できますが、必ず消えるわけではありません。2025年4月から2026年3月に受けた申請の結果は、掲載継続71.0%、全件削除21.6%、部分的な削除7.4%でした（2026年5月時点の集計）。",
  },
];
const related: [string, string][] = [
  ["転職サイトGreenの評判", "/review/green/"],
  ["ウォンテッドリーの評判", "/review/wantedly/"],
  ["ビズリーチの評判", "/review/bizreach/"],
  ["リクナビNEXTの評判", "/review/rikunabi-next/"],
  ["転職エージェントの選び方", "/knowledge/how-to-choose/"],
  ["ブラック企業の特徴", "/knowledge/black-kigyo-tokucho/"],
];
const sources: [string, string][] = [
  ["転職会議 公式サイト", "https://jobtalk.jp/"],
  ["転職会議 口コミ・ランキングの信頼性への取り組み", "https://info.jobtalk.jp/policy/rating"],
  ["転職会議 口コミ投稿ガイドライン", "https://info.jobtalk.jp/policy/guideline"],
  ["転職会議 ヘルプページ（口コミパス・退会・評点・人材紹介の明示事項）", "https://jobtalk.viewer.kintoneapp.com/public/help"],
];

export default function Page() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "エージェント一覧", href: "/review/" }, { name: "転職会議の評判" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            転職会議の評判は？口コミの掲載率94.1%と、口コミパスの条件・解約方法を公式で確認【2026年12月】
          </h1>
          <p className="text-text-secondary leading-relaxed">
            転職会議は、<strong>応募先の社風や年収を、働いた人の口コミで下調べしたい方に向いた転職サイト</strong>です。投稿は公開前に全件を確認していると公表しており、2025年の掲載率は94.1%でした。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            一方、口コミを読むには<strong>「口コミパス」が必要</strong>で、自分で口コミを投稿するか、30日ごとに自動更新される定期購読を購入します。購入後の返金はなく、投稿した口コミは退会しても削除されない点にご注意ください。
          </p>
          <p className="text-xs text-text-muted mt-3">{CHECKED}に、転職会議の公式サイト・ヘルプ・利用規約で確認した内容です。運営会社の公表値であり、当サイトが口コミの内容の正しさを検証したものではありません。</p>
        </div>

        <h2>転職会議の基本データ</h2>
        <div className="overflow-x-auto mb-10">
          <table className="w-full text-sm border-collapse">
            <tbody>
              <tr><th className={th}>運営会社</th><td className={td}>株式会社リブセンス（東京都港区海岸）。2010年にサービス開始</td></tr>
              <tr><th className={th}>許可</th><td className={td}>有料職業紹介事業 13-ユ-306058</td></tr>
              <tr><th className={th}>口コミの件数</th><td className={td}>570万件以上（口コミ登録企業数は258,768社）</td></tr>
              <tr><th className={th}>会員数</th><td className={td}>1,120万人以上</td></tr>
              <tr><th className={th}>求人</th><td className={td}>606,121件（トップページ上部の表示）。多くは提携する転職サイトから提供を受けた求人</td></tr>
              <tr><th className={th}>料金</th><td className={td}>会員登録・求人検索は無料。口コミの閲覧には口コミパスが必要</td></tr>
              <tr><th className={th}>問い合わせ</th><td className={td}>問い合わせフォームのみ（電話窓口なし）。3営業日以内を目安に回答</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※いずれも公式サイトの表示です。求人数は、同じトップページの下部では「31万件以上」と案内されており、上部の表示と異なります。時期によって変わるため、目安としてご覧ください。</p>

        <h2>口コミの信頼性に関する公表データ</h2>
        <Table
          head={["項目", "割合・件数", "対象の期間"]}
          rows={[
            ["投稿された口コミの掲載率", "94.1%", "2025年の投稿"],
            ["投稿された口コミの非掲載率", "5.9%", "2025年の投稿"],
            ["削除申請のうち、掲載を続けた割合", "71.0%", "2025年4月〜2026年3月の申請"],
            ["削除申請のうち、全件を削除した割合", "21.6%", "同上"],
            ["削除申請のうち、一部を削除した割合", "7.4%", "同上"],
            ["投稿者の情報の開示（裁判所を通さない請求）", "0件", "2025年"],
            ["仮処分手続き・訴訟", "18件・5件", "2025年"],
          ]}
        />
        <p className="mb-4">
          企業から削除の申請があっても、約7割はそのまま掲載されています。公式は、企業向けの有料サービスを利用しているかどうかは、評価点数にも削除の審査にも影響しないと説明しています。
        </p>
        <p className="mb-10">
          掲載されなかった投稿の理由は、「意味をなさない・閲覧者が不快に感じる」が94.1%と大半で、誹謗中傷は3.5%、個人の特定につながるものは0.6%でした。
          審査は、投稿ガイドラインに沿った内容かどうかを確認するものです。<strong>書かれた内容を企業に取材して確かめるとは案内されていない</strong>ため、1件の口コミだけで判断しないことが大切です。
        </p>

        <h2>評価点数の見方</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10">
          <li><strong>新しい勤務経験ほど強く反映</strong>：在籍した時期によって重みを変えています。古い口コミは残りますが、点数への影響は小さくなります。</li>
          <li><strong>面接だけの口コミは影響が小さい</strong>：選考を受けただけで働いていない方の投稿は、点数への影響を低く設定しています。</li>
          <li><strong>計算方法は非公開</strong>：不正な操作を防ぐためとして、詳しい算出方法は公表していません。計算式の見直しで、新しい投稿がなくても点数が変わることがあります。</li>
        </ul>

        <h2>口コミパスの入手方法と注意点</h2>
        <Table
          right={false}
          head={["項目", "口コミを投稿して獲得", "定期購読を購入"]}
          rows={[
            ["費用", "無料", "有料（クレジットカードのみ）"],
            ["更新", "—", "30日ごとに自動更新"],
            ["やめ方", "—", "次回決済日の前日までに購読停止の手続き。退会すると同時に停止"],
            ["返金", "—", "なし。重複して購入した場合も対象外"],
            ["主な注意点", "本人による削除は不可。修正は1投稿につき1回まで", "退会すると、閲覧期限が残っていても口コミを読めなくなる"],
          ]}
        />
        <p className="mb-10">
          定期購読の金額と、投稿で獲得できる閲覧期間は、ログイン前に見られる公式ページでは確認できませんでした。購入画面で金額と次回決済日を確認してから申し込んでください。
          アカウントを複数持っていると、一方を退会しても、もう一方で決済が続く場合があると案内されています。
        </p>

        <h2>良い点と気になる点</h2>
        <Table
          right={false}
          head={["良い点", "気になる点"]}
          rows={[
            ["口コミの件数が多く、中小企業の情報も探しやすい", "口コミを読むには、投稿か定期購読が必要"],
            ["審査の結果や削除申請への対応を数値で公表している", "評価点数の計算方法は公表されていない"],
            ["口コミと求人を同じサイトで確認できる", "求人の多くは他社からの転載で、掲載元で募集が終わっていることがある"],
            ["面接で聞かれた質問の口コミも掲載している", "職種・年齢・性別が表示されるため、投稿する際は特定に注意が必要"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※公式情報をもとに、当サイトで整理したものです。利用者の感想を集計したものではありません。第三者の口コミサイト「みん評」は、確認した時点でページの内容を読み取れなかったため、評点は掲載していません。</p>

        <h2>転職活動での使い方</h2>
        <ol className="list-decimal pl-6 space-y-2 mb-10">
          <li><strong>同じ職種・近い時期の口コミに絞る</strong>：部署や年代が違うと、残業時間や評価制度の印象も変わります。</li>
          <li><strong>複数の投稿に共通する点を拾う</strong>：1件だけの強い不満より、時期の違う投稿に繰り返し出てくる内容を重視します。</li>
          <li><strong>数値は公的な資料で確かめる</strong>：上場企業の平均年間給与は有価証券報告書、残業時間や育休の取得率は厚生労働省の「女性の活躍推進企業データベース」で確認できる場合があります。</li>
          <li><strong>残った疑問は面接で聞く</strong>：口コミの内容をそのまま伝えるのではなく、「配属予定の部署の平均残業時間」のように具体的に尋ねます。</li>
        </ol>

        <h2>転職会議が向いている方・向いていない方</h2>
        <Table
          right={false}
          head={["向いている方", "向いていない方"]}
          rows={[
            ["応募先の候補があり、社風や面接の内容を調べたい", "求人の紹介や書類の添削を任せたい"],
            ["前職の口コミを投稿してもよい", "投稿も有料の購読もせずに口コミを読みたい"],
            ["複数の情報を比べて自分で判断したい", "点数だけで会社を選びたい"],
          ]}
        />
        <p className="mb-10">
          応募書類や条件交渉の支援を受けたい方は、<Link href="/knowledge/how-to-choose/" className={link}>転職エージェントの選び方</Link>もあわせてご覧ください。
        </p>

        <h2>よくある質問</h2>
        <div className="space-y-4 mb-10">
          {faq.map((f) => (
            <div key={f.q} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-navy mb-2">Q. {f.q}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          {related.map(([t, u]) => (
            <li key={u}><Link href={u} className={link}>{t}</Link></li>
          ))}
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">いずれも{CHECKED}に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map(([t, u]) => (
            <li key={u}><a href={u} target="_blank" rel="nofollow noopener noreferrer" className="hover:underline">{t}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
