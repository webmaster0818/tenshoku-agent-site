import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/review/fortna/" },
  title: "フォルトナはどんな転職エージェント？厚労省の就職者数689人・6か月以内の離職5人を一次情報で確認【2026年12月】",
  description:
    "コンサル転職に強い転職エージェント、フォルトナの特徴を一次情報で確認しました。厚生労働省の人材サービス総合サイトでは令和7年度の就職者数が689人、6か月以内の離職は5人です。受賞実績、受付中の選考会10件、手数料の公表値、利用時の注意点もまとめています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "フォルトナはどんな転職エージェント？厚労省の就職者数689人・6か月以内の離職5人を確認",
    description: "厚生労働省の公表値、公式サイトの受賞実績・選考会・よくある質問からフォルトナの特徴を確認しています。",
  },
};

const CHECKED = "2026年12月18日";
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

const faq = [
  {
    q: "フォルトナの口コミの評価はどうですか？",
    a: "2026年12月19日に当サイトで確認した時点では、みん評のフォルトナのページに利用者の口コミの投稿は0件で（AIによる要約のみ掲載）、ワンキャリア転職のフォルトナのページにもクチコミの掲載はありませんでした。当サイトでは、出典を確認できない口コミの集計は掲載していません。客観的に確認できる事実として、厚生労働省の人材サービス総合サイトでは令和7年度の就職者数が689人、無期雇用で就職後6か月以内に離職した人が5人と公表されています。",
  },
  {
    q: "フォルトナは無料で使えますか？",
    a: "無料です。公式サイトでは、採用企業から紹介手数料を受け取る成功報酬型のため、転職する人から費用は受け取らないと説明しています。厚生労働省のサイトに届け出られた手数料表でも、手数料の負担者は求人者（採用企業）です。",
  },
  {
    q: "選考対策だけを受けることはできますか？",
    a: "原則としてできません。公式のよくある質問では、フォルトナ経由での応募を前提としない選考対策は実施していないと案内しています。面談の回数に制限はなく、オンライン面談が基本です。",
  },
  {
    q: "コンサル以外の求人も紹介してもらえますか？",
    a: "公式のよくある質問では、事業会社・SIer・スタートアップ・VC/PEファンドなどの求人も提案できると説明しています。年収2,000万円以上の求人もあると回答しています。",
  },
];

const related: [string, string][] = [
  ["アクシスコンサルティングの評判", "/review/axis-consulting/"],
  ["MyVisionの評判", "/review/myvision/"],
  ["戦略コンサルへの転職", "/knowledge/senryaku-consul-tenshoku/"],
  ["コンサルから事業会社への転職", "/knowledge/consul-jigyo-kaisha-tenshoku/"],
  ["ハイクラス向け転職エージェント", "/type/high-class/"],
  ["転職サービス解説一覧", "/review/"],
];

const sources: [string, string][] = [
  ["厚生労働省 人材サービス総合サイト（職業紹介事業の検索・許可番号13-ユ-310161）", "https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/GICB101010.do?action=initDisp&screenId=GICB101010"],
  ["フォルトナ 事業許可内容について（手数料表・返戻金）", "https://fortna.co.jp/license"],
  ["フォルトナ 受賞実績", "https://fortna.co.jp/awards/"],
  ["フォルトナが選ばれる理由", "https://fortna.co.jp/about/"],
  ["フォルトナ よくあるご質問", "https://fortna.co.jp/faq/"],
  ["フォルトナ メンバー紹介", "https://fortna.co.jp/company/consultant/"],
  ["フォルトナ セミナー・選考会情報", "https://fortna.co.jp/category/seminar_information/"],
];

const mhlw = [
  ["令和2年度", 59, 1],
  ["令和3年度", 117, 4],
  ["令和4年度", 356, 9],
  ["令和5年度", 513, 5],
  ["令和6年度", 487, 3],
  ["令和7年度", 689, 5],
] as const;

export default function Page() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "転職サービス解説", href: "/review/" }, { name: "フォルトナ" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            フォルトナはどんな転職エージェント？厚労省の就職者数689人・6か月以内の離職5人を一次情報で確認
          </h1>
          <p className="text-text-secondary leading-relaxed">
            <strong>フォルトナは、コンサルティングファームへの転職とコンサル出身者の転職（ポストコンサル）を中心に扱う転職エージェントです。</strong>厚生労働省の人材サービス総合サイトでは、令和7年度の就職者数が<strong>689人</strong>、無期雇用で就職後6か月以内に離職した人は<strong>5人</strong>（当サイト計算で0.7%）でした。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            就職者数は令和2年度の59人から令和7年度の689人へ、約12倍に増えています。主要なコンサルティングファームから人材紹介会社向けの表彰を受けており、{CHECKED}時点ではファームの説明会・1日選考会が10件受付中でした。一方で、応募を前提としない選考対策は受け付けていないため、利用の仕方には注意が必要です。
          </p>
          <p className="text-xs text-text-muted mt-3">{CHECKED}に、厚生労働省の人材サービス総合サイトとフォルトナの公式サイトで確認した内容です。口コミサイトの評価は集計していません。</p>
        </div>

        <h2>厚生労働省に公表されている就職者数と離職者数</h2>
        <p>許可番号13-ユ-310161（東京都千代田区の事業所）の公表値です。</p>
        <Table
          head={["情報登録年度", "就職者数（無期雇用）", "6か月以内の離職者", "離職の割合"]}
          rows={mhlw.map(([y, h, q]) => [y, `${h}人`, `${q}人`, `${((q / h) * 100).toFixed(1)}%`])}
        />
        <p className="text-xs text-text-muted mb-4">※就職者はすべて無期雇用で、4か月未満の有期雇用は0人日です。離職者は無期雇用で就職した人のうち就職後6か月以内に離職した人数で、「離職したか判明しない人」は各年度0人です。離職の割合は当サイトの計算です。</p>
        <p className="mb-4">
          同じくコンサル転職を扱う<Link href="/review/axis-consulting/" className={link}>アクシスコンサルティング</Link>は、令和7年度の就職者数が653人、6か月以内の離職者が7人です。フォルトナの令和7年度の就職者数は689人で、同じ水準の規模です。
        </p>
        <Table
          right={false}
          head={["職種（厚生労働省の区分）", "手数料実績率（令和7年度）"]}
          rows={[
            ["情報処理・通信技術者（ソフトウェア開発を除く）", "71.1%"],
            ["総務・人事・企画事務の職業", "62.8%"],
            ["経営・金融・保険の専門的職業", "53.0%"],
            ["情報処理・通信技術者（ソフトウェア開発）", "43.8%"],
            ["営業の職業", "40.3%"],
          ]}
        />
        <p className="mb-10">
          手数料実績率は、採用企業が支払った紹介手数料が就職者の年収の何%だったかを示す値です。区分によって40.3%から71.1%まで差があります。応募先の企業が支払う費用は小さくないため、同じ企業に複数の経路で応募しないよう、応募先の管理をエージェントと共有しておくことをおすすめします。
          手数料は採用企業が支払い、転職する人の負担はありません。
        </p>

        <h2>受賞実績（公式サイトに掲載のもの）</h2>
        <Table
          right={false}
          head={["主催", "内容"]}
          rows={[
            ["パーソルキャリア（doda X）", "HeadHunter of the Year 2026：エグゼクティブ支援部門・金融/コンサルティング部門などで社員が受賞（約7,500名のヘッドハンター・約840社のエージェントが対象、集計期間2025年7月〜2026年6月）"],
            ["ハウテレビジョン（外資就活ネクスト）", "BEST AGENT AWARD 2026 企業賞・コンサル部門・第二新卒部門。入社決定数トップの「実績No.1エージェント」に2022年度から4年連続で認定"],
            ["EYストラテジー・アンド・コンサルティング", "FY26 Recruitment Agency Awards：年間決定数が最も多い企業に贈られる最優秀企業賞（同率1位）ほか2部門"],
            ["デロイト トーマツ", "人材紹介会社向けの表彰「Top Partner GOLD（2025）」"],
          ]}
        />
        <p className="mb-10">
          コンサルティングファーム自身が人材紹介会社を表彰したものが複数含まれており、大手ファームへの紹介実績が多いことを示しています。ただし、いずれも紹介会社側の実績を評価したもので、利用者の満足度を直接示すものではありません。
        </p>

        <h2>受付中のセミナー・選考会（{CHECKED}時点）</h2>
        <Table
          right={false}
          head={["種類", "企業・内容"]}
          rows={[
            ["選考会（6件）", "ベイン・アンド・カンパニー 中途採用選考会／KPMG FAS 1Day選考会／フォーティエンス 1Day選考会（2件）／EY新日本有限責任監査法人 Technology Risk 1Day選考会／M&A総合研究所 1DAY選考会"],
            ["セミナー（4件）", "A.T. カーニー プラクティスオンラインセミナー／ベイカレント 会社説明会／インテグラル キャリアセミナー（日本型PEファンド）／サイモン・クチャー オンライン会社説明会"],
          ]}
        />
        <p className="mb-10">
          1日で面接を終える選考会が多く、在職中で平日に時間を取りにくい方には使いやすい形式です。申込締切は2026年12月下旬から2027年1月下旬で、フォルトナへの登録が必要です。
        </p>

        <h2>利用する前に確認したいこと</h2>
        <Table
          right={false}
          head={["項目", "公式サイトの説明"]}
          rows={[
            ["費用", "無料（採用企業からの成功報酬型）"],
            ["面談", "回数の制限なし。基本はオンライン。平日夜・土日祝も相談可"],
            ["選考対策だけの利用", "原則不可（フォルトナ経由での応募が前提）"],
            ["選考期間の目安", "平均3週間〜2か月程度"],
            ["不合格になった企業への再応募", "目安は戦略コンサルティングファームで2年以上、それ以外のファームで1〜2年以上"],
            ["コンサルタント", "メンバー紹介に64人を掲載（役員・社内スタッフを含む）"],
          ]}
        />
        <p className="mb-10">
          コンサル業界への転職では、ケース面接などの選考対策が合否を分けます。フォルトナは選考対策の回数に制限を設けていない一方で、応募を前提としない対策は受け付けていません。複数のエージェントを使う場合は、どの企業にどのエージェントから応募するかを先に決めておくと、重複応募を避けられます。
          コンサル転職に強いほかのエージェントは、<Link href="/review/axis-consulting/" className={link}>アクシスコンサルティング</Link>・<Link href="/review/myvision/" className={link}>MyVision</Link>の解説ページでも比較できます。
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
