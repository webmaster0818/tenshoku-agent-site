import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/review/komon-bank/" },
  title: "顧問バンクはどんなサービス？登録顧問11,000名以上・顧問側は登録無料で満35歳以上が対象【公式と利用約款で確認】",
  description:
    "顧問マッチングサービスの顧問バンクを、公式サイトと顧問向けの利用約款で確認しました。登録顧問は11,000名以上、顧問側の登録料・利用料は0円で、登録フォームでは満35歳以上が対象です。報酬の例、契約の仕組み、得意分野別の登録人数をまとめています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "顧問バンクはどんなサービス？顧問側の条件・報酬例・契約の仕組みを確認",
    description: "顧問バンクに顧問として登録する条件・費用・報酬の例と、利用約款の契約の決まりを公式情報でまとめています。",
  },
};

const CHECKED = "2026年12月20日";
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

// 登録顧問ページ「得意分野の延べ登録人数（2025年12月31日時点）」
const FIELDS: [string, number][] = [
  ["経営・事業推進", 7033],
  ["営業", 6000],
  ["マーケティング", 5686],
  ["管理部門", 5315],
  ["業務改善", 3890],
  ["海外ビジネス", 2185],
];

// 顧問インタビュー32本の略歴から、当サイトが主な前職の業界を1つ選んで分類
const INTERVIEW: [string, number][] = [
  ["製造業", 8],
  ["金融・保険・証券", 5],
  ["商社", 3],
  ["出版・広告・宣伝", 3],
  ["官公庁・公的機関", 2],
  ["その他（建設、食品、人材、航空、小売・外食など）", 11],
];

const faq = [
  {
    q: "顧問バンクの口コミの評価はどうですか？",
    a: "当サイトでは、出典を確認できない口コミの集計は掲載していません。公式サイトには登録顧問のインタビューが32本掲載されていますが、運営会社が取材して載せたものです。このページでは、公式サイトと顧問向けの利用約款で確認できる条件をまとめています。",
  },
  {
    q: "顧問として登録するのにお金はかかりますか？",
    a: "かかりません。顧問向けのよくある質問では、企業からのシステム利用料で運営しているため、顧問の登録料・利用料はかからないと説明しています。顧問向けページでは、報酬から仲介手数料を差し引かず、企業から100%直接受け取れるとしています。",
  },
  {
    q: "何歳から登録できますか？経歴の条件はありますか？",
    a: "顧問登録フォームの生年月日の欄には「顧問登録は満35歳以上の方が対象です」と書かれています。よくある質問では、資格や経歴などの条件は特に設けていないものの所定の審査があると回答しており、審査結果の連絡までは1週間程度かかります。日本国内在住で、個人名での登録に限られます。",
  },
  {
    q: "会社員が副業で登録できますか？",
    a: "顧問向けのよくある質問では、会社に勤めている方が副業・兼業として利用する場合は、事前に勤務先の就業規則等を確認したうえで登録するよう案内しています。",
  },
  {
    q: "顧問バンクは転職エージェント（職業紹介）ですか？",
    a: "顧問向けの利用約款では、本サービスは職業安定法に定義される職業紹介を目的とするものではないと定めています。サービスを通じて雇用関係のあっせんを申し込むことも禁止されています。正社員の転職先を探す場合は、転職エージェントを利用することになります。",
  },
];

const related: [string, string][] = [
  ["プロフェッショナルバンクの評判", "/review/professional-bank/"],
  ["転機はどんなサービス？", "/review/ten-ki/"],
  ["社外取締役のマッチングとは（上場会社の席数と要件）", "/knowledge/shagai-torishimariyaku-matching/"],
  ["50代の転職エージェント", "/age/50s/"],
  ["Midworks（ITフリーランス）はどんなサービス？", "/review/midworks/"],
  ["転職サービス解説一覧", "/review/"],
];

const sources: [string, string][] = [
  ["顧問バンク トップページ（公表数値・仕組み）", "https://common-bank.com/"],
  ["顧問バンク 顧問として登録を希望する方へ（報酬の例・費用）", "https://common-bank.com/advisor/"],
  ["顧問バンク 顧問向けよくある質問", "https://common-bank.com/advisor/faq/"],
  ["顧問バンク 顧問登録の流れ", "https://common-bank.com/advisor/flow/"],
  ["顧問バンク 顧問登録フォーム", "https://common-bank.com/advisory_entry/"],
  ["顧問バンク 登録顧問について（年代・得意分野）", "https://common-bank.com/profile/"],
  ["顧問バンク 顧問インタビュー一覧", "https://common-bank.com/profile/voice/"],
  ["顧問バンク 会社概要", "https://common-bank.com/company/"],
  ["顧問バンク 株主変更のお知らせ（2025年12月2日）", "https://common-bank.com/news/20251202/"],
  ["顧問バンク 機能・料金プラン（企業向け）", "https://common-bank.com/service/"],
  ["顧問バンク 顧問登録者向け利用約款（2024年5月1日改定）", "https://common-bank.com/pdf/web/common_bank_terms_for_advisor_20240501%EF%BD%9E.pdf"],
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
      <Breadcrumb items={[{ name: "転職サービス解説", href: "/review/" }, { name: "顧問バンク" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            顧問バンクはどんなサービス？登録顧問11,000名以上・顧問側は登録無料で満35歳以上が対象
          </h1>
          <p className="text-text-secondary leading-relaxed">
            <strong>顧問バンクは、経験や人脈を持つ個人（顧問）と企業をつなぐ顧問マッチングのプラットフォームです。</strong>株式会社顧問バンク（東京都港区）が運営しています。
            公式サイトでは、登録顧問数11,000名以上、累計マッチング数約40,000件、累計導入企業数1,500社以上（いずれも2026年9月時点）と公表しています。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            顧問側は登録料・利用料が0円で、登録フォームでは満35歳以上が対象です。企業と顧問が直接契約し、報酬は企業から直接支払われます。
            職業紹介のサービスではないため、正社員の転職先探しではなく、<strong>これまでの経験を活かして副業・独立として顧問の仕事をしたい人向け</strong>のサービスです。
          </p>
          <p className="text-xs text-text-muted mt-3">{CHECKED}に、顧問バンクの公式サイトと顧問登録者向け利用約款で確認した内容です。口コミサイトの評価は集計していません。</p>
        </div>

        <h2>顧問として登録する条件と費用</h2>
        <Table
          right={false}
          head={["項目", "公式サイト・利用約款の記載"]}
          rows={[
            ["年齢", "満35歳以上が対象（顧問登録フォーム）"],
            ["資格・経歴", "条件は特に設けていない。所定の審査あり（企業からの依頼に対応できるかを確認）"],
            ["審査期間", "申し込みから審査結果の連絡まで1週間程度"],
            ["登録の名義", "個人名のみ。日本国内在住者のみ"],
            ["顧問側の費用", "登録料・利用料0円（企業からのシステム利用料で運営）"],
            ["報酬の受け取り", "仲介手数料を差し引かず、企業から100%直接受け取る"],
            ["仕事の探し方", "案件票を見てエントリーする方法と、企業からのオファーを受ける方法"],
            ["禁止される業務", "医療行為・弁護士業務・司法書士業務など、許認可が必要な業務"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※顧問バンク 顧問向けページ・よくある質問・登録の流れ・登録フォーム（{CHECKED}確認）。</p>
        <p className="mb-10">
          よくある質問では、顧問の経験がない人や特定分野の経験しかない人も登録できると回答しています。
          会社員が副業として利用する場合は、勤務先の就業規則を事前に確認するよう案内されています。
        </p>

        <h2>報酬の例</h2>
        <p className="mb-4">顧問向けページには、次のような案件の例が掲載されています。公式サイト上で「例」と明記されており、実際の案件は随時更新されます。</p>
        <Table
          head={["案件の例", "依頼の種類", "報酬"]}
          rows={[
            ["大手企業のCS部門決裁者の紹介", "営業顧問", "5〜9万円/接点"],
            ["人事部門の決裁者の紹介", "営業顧問", "5〜10万円/接点"],
            ["製造業の決裁者の紹介", "営業顧問", "3〜10万円/接点"],
            ["多店舗・多拠点企業の本部決裁者の紹介", "営業顧問", "5〜15万円/接点"],
            ["製造業界の特定領域の最新動向調査インタビュー", "アドバイザリー", "30,000円/時間"],
            ["IPO準備に伴う常勤監査役", "アドバイザリー", "40〜100万円/月"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※顧問バンク 顧問として登録を希望する方へ（{CHECKED}確認）。</p>
        <p className="mb-10">
          依頼の中心は、企業の決裁者を紹介して商談の機会をつくる「営業顧問」です。公式サイトでは、登録時に「人脈を活用した新規営業先の開拓」に「はい」を選ぶと、企業からのオファーが約3.7倍になると説明しています。
          企業側の依頼の形は、成果報酬（1アポごと・受注時）、月額、またはその組み合わせです。経営や専門領域の相談に月額で継続して関わる「アドバイザリー顧問」もあります。
        </p>

        <h2>契約の仕組み（顧問登録者向け利用約款）</h2>
        <Table
          right={false}
          head={["項目", "利用約款の定め（要約）"]}
          rows={[
            ["顧問契約の相手", "顧問と企業が直接契約。顧問料・経費の精算や請求も直接行う（第9条）"],
            ["サービス外での取引", "顧問バンクを通さないやり取りや、サービス外での契約締結は禁止（第7条）"],
            ["雇用のあっせん", "サービスを通じて雇用関係またはこれに準じる契約関係の成立・あっせんを申し込むことは禁止（第7条）"],
            ["職業紹介との関係", "職業安定法に定義される職業紹介を目的とするものではない（第6条）"],
            ["利用契約の期間", "12か月。満了の1か月前までに解約の意思表示がなければ同一条件で12か月ずつ自動更新（第22条）"],
          ]}
        />
        <p className="text-xs text-text-muted mb-10">※顧問バンク 顧問登録者向け利用約款（2024年5月1日改定版・{CHECKED}確認）。定額顧問プラン特約など、別の定めがある場合を除きます。</p>

        <h2>登録している顧問の顔ぶれ</h2>
        <p className="mb-4">登録顧問ページでは、得意分野ごとの延べ登録人数を公表しています（1人が複数の分野を登録できるため、合計は登録顧問数を超えます）。</p>
        <Table
          head={["得意分野", "延べ登録人数"]}
          rows={FIELDS.map(([k, n]) => [k, `${n.toLocaleString()}名`])}
        />
        <p className="text-xs text-text-muted mb-4">※顧問バンク 登録顧問について（2025年12月31日時点・{CHECKED}確認）。同ページの顧問の年代は、30代以下11%・40代17%・50代25%・60代38%・70代以上9%で、2020年12月時点のデータです。</p>
        <p className="mb-4">
          また、公式サイトに掲載されている顧問インタビュー32本（2024年10月〜2025年9月公開）の略歴を当サイトで全件読み、主な前職の業界を1つずつ分類しました。
        </p>
        <Table
          head={["主な前職の業界（当サイト分類）", "人数"]}
          rows={INTERVIEW.map(([k, n]) => [k, `${n}名`])}
        />
        <p className="text-xs text-text-muted mb-4">※顧問バンク 顧問インタビュー各記事（{CHECKED}確認・当サイト集計）。複数の業界を経験している人は、略歴で中心になっている業界に分類しました。運営会社が取材して掲載した顧問であり、登録顧問全体の分布ではありません。</p>
        <p className="mb-10">
          インタビューに登場する顧問は製造業や金融の出身者が多く、略歴に社長・役員クラスの経験が書かれている人も8名いました。
          なお、インタビュー記事の冒頭には「登録顧問数は9,700名を超え」と書かれたものがあり、トップページの数値（11,000名以上・2026年9月時点）より前の時点の数値が残っています。
        </p>

        <h2>運営会社と企業側の料金</h2>
        <p className="mb-4">
          運営会社は株式会社顧問バンク（東京都港区麻布台・資本金1,000万円）です。2025年11月19日付で株主がブーストキャピタル株式会社に変わり、2026年4月に代表取締役が交代しています。
        </p>
        <p className="mb-10">
          企業側の料金は、公式サイトに金額の記載がなく、資料請求で案内する形です。プラットフォームプランは案件公開枠3件・顧問への案件相談メール月100通などが含まれ、アドバイザリー顧問プランは最低4か月から依頼できると記載されています。
          顧問の立場から見ると、企業側が月額の利用料を払って案件を公開し、顧問はその案件に応募する仕組みです。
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
