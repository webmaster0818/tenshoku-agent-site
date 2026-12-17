import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/cfo-tenshoku/" },
  title: "CFOへの転職｜大企業43社のCFOは約7割が自社に若手で入社、転職の機会はIPO準備・投資先企業に多い【有報で集計】",
  description:
    "CFOへの転職を、有価証券報告書43社の略歴と転職支援会社の実績で整理しました。大企業のCFOは30社が20代半ばまでに自社へ入社した方で、他社から移った方は7社です。年収の実績、求められる経験、入社前に確認したい条件も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "CFOへの転職｜大企業43社のCFOの経歴と年収の実績",
    description: "有価証券報告書の役員略歴から、CFOが自社出身か転職者かを集計し、転職支援会社の年収実績とあわせて整理しています。",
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

const faq = [
  {
    q: "CFOへの転職で年収はどのくらいになりますか？",
    a: "JACリクルートメントの支援実績（2024年1月〜2026年8月）では、CFOの想定年収は平均1,709.8万円、多い層は1,300万〜1,500万円です。同社の別のページでは平均1,548.7万円としており、集計の時期や対象で変わります。株式報酬が別に付く場合もあるため、求人ごとに内訳の確認が必要です。",
  },
  {
    q: "大企業のCFOに転職で就くことはできますか？",
    a: "例はありますが、多くはありません。当サイトが有価証券報告書で略歴を確認した43社では、20代半ばまでに自社へ入社したCFOが30社、他社での勤務を経て移ったCFOが7社でした。転職で目指す場合は、IPO準備企業や投資ファンドの投資先なども対象に含めるのが現実的です。",
  },
  {
    q: "CFOになるには公認会計士の資格が必要ですか？",
    a: "法律で必要とされる資格はありません。JACリクルートメントは、求められる経歴の例として、上場企業やIPO準備企業での財務責任者の経験、公認会計士・USCPA・MBAなどを挙げています。43社のCFOにも、事業会社の経理・財務や銀行の出身者など、さまざまな経歴の方がいます。",
  },
  {
    q: "CFOへの転職は何歳くらいが多いですか？",
    a: "JACリクルートメントは、自社の実績として50代が多く、30代から60代まで幅があると説明しています。同社が評価されやすいとしているのは、資金調達・IR・M&A・管理部門のマネジメントを一通り担ってきた40代・50代の方です。",
  },
];
const related: [string, string][] = [
  ["転機の評判（役員・部長クラスの移籍支援）", "/review/ten-ki/"],
  ["JACリクルートメントの評判", "/review/jac/"],
  ["ロバート・ウォルターズの評判", "/review/robert-walters/"],
  ["ヤマトヒューマンキャピタルの評判（M&A・経営幹部の転職支援）", "/review/yamato-hc/"],
  ["ハイクラス向けの転職エージェント", "/type/high-class/"],
  ["公認会計士の転職", "/knowledge/kouninkaikeishi-tenshoku/"],
  ["コンサルから事業会社への転職", "/knowledge/consul-jigyo-kaisha-tenshoku/"],
];
const ED = (id: string) => `https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/${id}.pdf`;
const sources: [string, string][] = [
  ["JACリクルートメント「CFOの年収ガイド」（2026年9月23日）", "https://www.jac-recruitment.jp/market/executive/cfo-salary/"],
  ["JACリクルートメント「CFOの転職事情」（2026年9月28日更新）", "https://www.jac-recruitment.jp/market/executive/cfo/"],
  ["転機（レイサス株式会社）オファー例", "https://ten-ki.jp/"],
  ["厚生労働省「令和7年 賃金構造基本統計調査」職種 第5表", "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421120&fileKind=4"],
  ["EDINET（有価証券報告書の検索・閲覧）", "https://disclosure2.edinet-fsa.go.jp/"],
  ["株式会社ZOZO 有価証券報告書", ED("S100Y951")],
  ["さくらインターネット株式会社 有価証券報告書", ED("S100YBG6")],
  ["株式会社I-ne 有価証券報告書", ED("S100Y415")],
  ["エーザイ株式会社 有価証券報告書", ED("S100YB05")],
  ["オリンパス株式会社 有価証券報告書", ED("S100YDN3")],
  ["マツダ株式会社 有価証券報告書", ED("S100YDZ1")],
  ["日産自動車株式会社 有価証券報告書", ED("S100YH2B")],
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
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "CFOへの転職" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            CFOへの転職｜大企業43社のCFOの経歴と、年収・求められる経験
          </h1>
          <p className="text-text-secondary leading-relaxed">
            CFO（最高財務責任者）への転職は、<strong>IPO準備中の企業や投資ファンドの投資先</strong>などに機会が多くあります。
            当サイトが有価証券報告書で略歴を確認した大企業など43社では、30社のCFOが20代半ばまでに自社へ入社した方で、他社から移ったCFOは7社でした。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            年収は、JACリクルートメントの支援実績で<strong>平均1,709.8万円</strong>、多い層は1,300万〜1,500万円です（2024年1月〜2026年8月）。
          </p>
          <p className="text-xs text-text-muted mt-3">{CHECKED}に、有価証券報告書、転職支援会社の公開資料、厚生労働省の統計で確認した内容です。</p>
        </div>

        <h2>確認した43社では、自社に若手で入社したCFOが約7割</h2>
        <p>当サイトが企業ページの作成で参照している137社の有価証券報告書から、CFO（最高財務責任者）の役職名があり、入社の経緯まで略歴に書かれている43社を集計しました。</p>
        <Table
          head={["略歴の最初の記載", "会社数", "割合"]}
          rows={[
            ["自社（前身・合併前の会社・グループの銀行を含む）に25歳以下で入社", "30社", "69.8%"],
            ["自社に26歳以上で入社（それ以前の勤務先は記載なし）", "5社", "11.6%"],
            ["他社での勤務を経て入社", "7社", "16.3%"],
            ["親会社に入社", "1社", "2.3%"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">
          ※各社の最新の有価証券報告書（{CHECKED}時点で当サイトが確認したもの）による当サイトの集計です。入社時の年齢は生年と入社年から計算しました。当サイトで扱っている企業に限った集計で、上場企業全体の割合ではありません。
        </p>
        <p className="mb-4">
          自社に若手で入社したCFOの会社には、総合商社、重工業・電機、電力・ガス、金融グループなどが並びます。これらの会社では、経理・財務・経営企画などの部門で長く経験を積み、子会社や海外拠点の役職を経て就任する例が見られます。
          26歳以上で入社した5社は、ホンダ、日東電工、LINEヤフー、ソニーグループ、日立製作所です。
        </p>
        <h3>他社から移ったCFOの前の勤務先</h3>
        <Table
          right={false}
          head={["会社", "入社までの主な勤務先", "入社からCFOまで"]}
          rows={[
            ["ZOZO", "銀行、コンサルティング会社、証券会社", "2006年に常勤監査役、2009年に取締役CFO"],
            ["さくらインターネット", "銀行、証券会社、税理士事務所、事業会社の財務部長など", "2008年に現在の勤務につながる入社、2015年に最高財務責任者"],
            ["I-ne", "外資系消費財メーカーのファイナンス部門", "2022年6月に入社、2024年1月に執行役員CFO"],
            ["エーザイ", "監査法人、証券会社、投資会社、事業会社のCFO", "2025年8月に入社、2026年1月にチーフフィナンシャルオフィサー"],
            ["オリンパス", "海外の医療機器メーカーなど", "2026年2月に米国の子会社へ入社、同年4月に就任"],
            ["マツダ", "海外の自動車メーカー", "2000年から同社で勤務し、海外子会社のCFOなどを経て就任"],
            ["日産自動車", "海外の会計事務所", "2004年に豪州の子会社へ入社、2026年4月に最高財務責任者"],
          ]}
        />
        <p className="mb-10">
          7社のうち、入社から数年以内にCFOに就いた例は、ZOZO、I-ne、エーザイ、オリンパスなどです。前の勤務先には、銀行・証券・監査法人といった金融や会計の専門職と、事業会社のファイナンス部門の両方があります。
          マツダと日産は、同社や海外の子会社で20年以上勤めた後の就任で、外部からCFOとして採用された例とは性質が異なります。
        </p>

        <h2>CFOの求人が出やすい会社</h2>
        <p>JACリクルートメントは、自社が支援したCFO採用の多くが次の場面に集中していると説明しています。</p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li><strong>IPOの準備中、または上場後の成長期</strong>：資金調達、内部統制の整備、投資家への対応が主な仕事です。</li>
          <li><strong>投資ファンドの投資先</strong>：企業価値を高めるための改革や、M&amp;A後の統合を担います。</li>
          <li><strong>第二創業期</strong>：事業の組み替えにあわせて、経営管理の体制を作り直します。</li>
        </ul>
        <p className="mb-10">
          同社の求人の例には、「管理部長（CFO候補）」「事業部CFO」「最高財務責任者候補」といった名称が並びます。最初からCFOとして採用されるとは限らず、管理部長や財務部長として入社し、実績を見て就任する形もあります。
        </p>

        <h2>CFOの年収の実績</h2>
        <Table
          head={["資料", "対象", "年収"]}
          right={false}
          rows={[
            ["JAC「CFOの年収ガイド」", "支援実績 2024年1月〜2026年8月", "平均1,709.8万円、多い層は1,300万〜1,500万円"],
            ["JAC「CFOの転職事情」", "支援実績（期間の記載なし）", "平均1,548.7万円、多い層は1,200万〜1,500万円"],
            ["転機のオファー例", "ホテル・リゾート会社の取締役兼CFO", "想定年収1,300万円"],
            ["賃金構造基本統計調査", "管理的職業従事者 50〜54歳", "約1,013.7万円（当サイト算出）"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">
          ※JACリクルートメントの2つのページは平均額が異なります。集計の時期や対象の違いによると考えられますが、理由の説明はありません。統計の金額は「きまって支給する現金給与額×12＋年間賞与」で算出した管理職全体の値で、CFOに限ったものではありません。
        </p>
        <h3>業種別の想定年収</h3>
        <Table
          head={["業種", "平均の想定年収", "支援実績に占める割合"]}
          rows={[
            ["機械・装置", "2,167.5万円", "10.0%"],
            ["食品・飲料", "1,991.0万円", "6.7%"],
            ["外食", "1,803.3万円", "5.0%"],
            ["金属・素材", "1,800.0万円", "3.3%"],
            ["医薬品", "1,750.0万円", "3.3%"],
            ["ソフトウェア", "1,567.1万円", "11.7%"],
            ["電気・電機", "1,520.0万円", "6.7%"],
            ["医療機器", "1,500.0万円", "5.0%"],
            ["自動車・部品", "1,240.7万円", "5.0%"],
            ["SIer", "992.0万円", "5.0%"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※JACリクルートメント「CFOの年収ガイド」の数値を、年収の高い順に並べ替えました。業種ごとの件数は公開されておらず、少ない件数の平均である可能性があります。</p>
        <p className="mb-10">
          最も件数の割合が高いのはソフトウェアの11.7%ですが、年収は機械・装置より約600万円低くなっています。日系企業（1,711.1万円）と外資系企業（1,673.0万円）の差は約38万円と小さく、資本の違いよりも業種による開きのほうが大きいことが分かります。
        </p>

        <h2>求められる経験</h2>
        <p>JACリクルートメントが挙げる主な経験は次のとおりです。</p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>財務・会計のポジションで5年以上の経験</li>
          <li>上場企業またはIPO準備企業での財務責任者の経験</li>
          <li>資金調達、IR、M&amp;A、管理部門のマネジメント</li>
          <li>公認会計士・USCPA・MBAなどの資格や学位</li>
          <li>英語を使う海外案件の経験</li>
        </ul>
        <p className="mb-10">
          同社の転職事例には、経営企画部長（年収1,800万円）からCFO（2,000万円）、財務部長（1,750万円）からCFO（1,900万円）、戦略コンサルタント（1,300万円）からCFO（1,350万円）があります。
          財務の専門職だけでなく、経営企画やコンサルティングの出身者にも就任例があります。経験が足りない場合は、財務部長や経営企画部長として入社し、資金調達や開示の実務を積む道もあります。
        </p>

        <h2>入社前に確認したい5つの条件</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10">
          <li><strong>役職の位置づけ</strong>：取締役か、執行役員か、従業員のままかを確認します。取締役になると会社との関係は委任契約になり、任期や雇用保険の扱いが変わります。</li>
          <li><strong>報酬の内訳</strong>：現金の報酬と、ストックオプションなどの株式報酬を分けて確認します。上場しなければ価値が生じない部分は、年収に含めずに考えるのが安全です。</li>
          <li><strong>財務の実態</strong>：直近の決算書、手元資金、借入の条件、監査法人の指摘事項を、秘密保持契約を結んだうえで見せてもらえるか相談します。</li>
          <li><strong>権限の範囲</strong>：予算、投資、採用のうち、どこまで自分で決裁できるかを代表者に直接確認します。</li>
          <li><strong>前任者と体制</strong>：前任者の退任理由と、経理・法務・人事の担当者の人数を聞いておくと、入社後の負担を見積もりやすくなります。</li>
        </ul>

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
