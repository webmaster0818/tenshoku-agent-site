import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/yukyu-tsukaikiru/" },
  title: "有給休暇を使い切る方法｜退職前は最終出勤日から逆算・20日残りなら約4週間前、会社が拒否できる範囲【労働基準法・労働局で確認】",
  description:
    "有給休暇を使い切る方法を、労働基準法と労働局の案内で確認しました。退職日から逆算した最終出勤日の例、会社が時季を変更できる範囲、時効2年、買い取りの扱い、1日も残さない人の割合10.8%を掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "有給休暇を使い切る方法｜退職前は最終出勤日から逆算",
    description: "退職前と在職中に分けて、有給休暇を使い切るための日程の立て方と法律上の決まりを整理しています。",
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

// 退職日 2027年3月31日（水）・土日祝休みの場合（当サイト計算。祝日は内閣府の一覧、年末年始は12/29〜1/3を休みと仮定）
const LAST: [string, string, string][] = [
  ["10日", "3月16日（火）", "15日前"],
  ["15日", "3月9日（火）", "22日前"],
  ["20日", "3月2日（火）", "29日前"],
  ["30日", "2月15日（月）", "44日前"],
  ["40日", "1月29日（金）", "61日前"],
];
// 令和7年 就労条件総合調査 第5表 [産業, 付与, 取得, 取得率]
const IND: [string, number, number, number][] = [
  ["電気・ガス・熱供給・水道業", 19.5, 14.7, 75.2],
  ["製造業", 18.8, 13.7, 72.8],
  ["金融業，保険業", 19.6, 14.3, 72.8],
  ["医療，福祉", 17.7, 12.1, 68.4],
  ["情報通信業", 18.9, 12.7, 66.9],
  ["調査計", 18.1, 12.1, 66.9],
  ["運輸業，郵便業", 17.4, 11.4, 65.3],
  ["建設業", 18.3, 11.1, 60.7],
  ["教育，学習支援業", 18.3, 11.1, 60.5],
  ["卸売業，小売業", 17.5, 10.5, 59.9],
  ["宿泊業，飲食サービス業", 15.9, 8.0, 50.7],
];

const faq = [
  {
    q: "退職前に有給休暇をすべて使うことを、会社は拒否できますか？",
    a: "会社が変更できるのは、事業の正常な運営を妨げる場合に取得の時季をずらすことだけです。退職日より後にはずらせないため、沖縄労働局は、請求どおりに与えなければならないと案内しています。",
  },
  {
    q: "有給休暇の残りは買い取ってもらえますか？",
    a: "原則として、会社が買い取って休暇を与えないことは認められません。ただし、退職などで結果的に使えなかった日数に応じてお金を支払うことは違法ではないとされています。会社に買い取りの義務はないため、まずは使い切る日程を相談してください。",
  },
  {
    q: "有給休暇は最大で何日まで残せますか？",
    a: "法律どおりの付与で週5日勤務の場合、前年度から繰り越した20日と新しく付与された20日を合わせた40日が最大です。時効が2年のため、それより前の分は消えます。会社が法律を上回る日数を付与している場合は、就業規則で確認してください。",
  },
  {
    q: "有給休暇を使い切ると評価が下がりますか？",
    a: "労働基準法 第136条は、有給休暇を取った労働者に賃金の減額などの不利益な取扱いをしないよう会社に求めています。取得を理由に賞与を減らされたなどの場合は、労働局や労働基準監督署の総合労働相談コーナーに相談できます。",
  },
  {
    q: "退職を伝える前に有給休暇を使ってもよいですか？",
    a: "法律上、取得の理由を伝える義務はありません。ただし、引き継ぎの期間が足りなくなると調整が難しくなります。退職日・最終出勤日・引き継ぎの予定をまとめて相談するほうが、使い切れる可能性は高くなります。",
  },
];
const related: [string, string][] = [
  ["会社の辞め方", "/knowledge/kaisha-yamekata/"],
  ["仕事の辞めどき", "/knowledge/shigoto-yamedoki/"],
  ["仕事を休みたいときに使える制度", "/knowledge/shigoto-yasumitai/"],
  ["社会人3年目の転職", "/knowledge/shakaijin-3nenme-tenshoku/"],
  ["年間休日120日の会社", "/knowledge/annual-holidays-120/"],
];
const sources: [string, string][] = [
  ["e-Gov法令検索 労働基準法（第39条・第115条・第136条）", "https://laws.e-gov.go.jp/law/322AC0000000049"],
  ["沖縄労働局「退職予定者には年休を与えなくてもよいか」", "https://jsite.mhlw.go.jp/okinawa-roudoukyoku/yokuaru_goshitsumon/jigyounushi/question_1_nenkyu.html"],
  ["山梨県労働委員会 労働相談Q&A「年次有給休暇②」（PDF）", "https://www.pref.yamanashi.jp/documents/89026/3-20.pdf"],
  ["宮城県 労働相談Q&A「退職の際の有給休暇取得について」", "https://www.pref.miyagi.jp/site/soudannqa/soudan4-4.html"],
  ["厚生労働省「令和7年 就労条件総合調査の概況」第5表・第6表（PDF）", "https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/25/dl/gaiyou01.pdf"],
  ["労働政策研究・研修機構「年次有給休暇の取得に関するアンケート調査」調査シリーズNo.211（PDF）", "https://www.jil.go.jp/institute/research/2021/documents/211_01.pdf"],
  ["内閣府「国民の祝日」", "https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html"],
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
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "有給休暇を使い切る方法" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            有給休暇を使い切る方法｜退職前は最終出勤日から逆算し、会社が拒否できる範囲も確認
          </h1>
          <p className="text-text-secondary leading-relaxed">
            退職する場合、有給休暇は<strong>退職日までの間にすべて使えます</strong>。残りが20日なら、最終出勤日は退職日の約4週間前が目安です。沖縄労働局は、退職日より後に時季を変えることはできないため、会社は請求どおりに与えなければならないと案内しています。
          </p>
          <p className="text-text-secondary leading-relaxed mt-2">
            在職中に使い切りたい場合は、<strong>付与から2年で時効になる</strong>点に注意が必要です。前年度に繰り越した分が消える日を先に確認し、そこから取得の予定を立ててください。
          </p>
          <p className="text-xs text-text-muted mt-3">{CHECKED}に、労働基準法の条文、労働局・県の労働相談の案内、公的な調査で確認した内容です。週5日勤務の方を前提にしています。</p>
        </div>

        <h2>退職前に使い切る場合の最終出勤日の例</h2>
        <p>2027年3月31日（水）に退職し、土日祝日が休みの会社で、有給休暇を最後にまとめて使う場合の日程です。</p>
        <Table
          head={["有給休暇の残り", "最終出勤日", "退職日から数えて"]}
          rows={LAST}
        />
        <p className="text-xs text-text-muted mb-4">※当サイトの計算です。祝日は内閣府の一覧、年末年始は12月29日〜1月3日を休みと仮定しています。夏季休暇など会社独自の休日がある場合は、その日数だけ前にずれます。</p>
        <p className="mb-10">
          引き継ぎに2週間かかるとすると、残り20日の方は、遅くとも2月中旬には引き継ぎを始める必要があります。
          最終出勤日の後も退職日までは在籍しているため、給与は支払われ、社会保険の加入も続きます。
        </p>

        <h2>使い切るための手順</h2>
        <ol className="list-decimal pl-6 space-y-2 mb-10">
          <li><strong>残りの日数と消える日を確認する</strong>：給与明細や勤怠システムで、今年度分と繰越分を分けて確認します。</li>
          <li><strong>退職日を決める前に逆算する</strong>：残りの日数と引き継ぎに必要な日数を足し、退職日を決めます。転職先の入社日は、その翌日以降で調整します。</li>
          <li><strong>退職の申し出と同時に日程を提案する</strong>：「最終出勤日」「有給休暇の期間」「引き継ぎの予定」を1枚にまとめて渡すと、上司が調整しやすくなります。</li>
          <li><strong>取得の申請を記録に残す</strong>：口頭だけで済ませず、勤怠システムやメールで日付を指定して申請します。</li>
        </ol>

        <h2>会社が拒否できる場合・できない場合</h2>
        <Table
          right={false}
          head={["場面", "扱い", "根拠"]}
          rows={[
            ["在職中に、忙しい日を指定した", "事業の正常な運営を妨げる場合に限り、会社は別の日に変更できる", "労働基準法 第39条第5項"],
            ["退職日までの全日を指定した", "ほかに変更できる日がなければ、請求どおりに与える必要がある", "沖縄労働局・山梨県労働委員会の案内"],
            ["会社が計画的付与の日を決めている", "5日を超える部分は、労使協定で決めた日に取得する", "労働基準法 第39条第6項"],
            ["取得を理由に賃金を減らされた", "不利益な取扱いをしないようにしなければならない", "労働基準法 第136条"],
          ]}
        />
        <p className="mb-10">
          会社には、年10日以上付与される方に、年5日を必ず取得させる義務もあります（同条第7項）。話し合いで解決しない場合は、労働局や労働基準監督署の総合労働相談コーナーに相談できます。
        </p>

        <h2>有給休暇の買い取りの扱い</h2>
        <p className="mb-10">
          宮城県は、有給休暇は原則として買い上げることができないとしたうえで、例外として、法律の日数を超えて与えられた分と、使わないまま退職に至った場合を挙げています。
          ただし、買い取りは会社の義務ではありません。金額の決まりもないため、<strong>買い取りを前提にせず、使い切る日程を先に決める</strong>ことをおすすめします。
        </p>

        <h2>在職中に使い切る場合の注意点</h2>
        <ul className="list-disc pl-6 space-y-2 mb-10">
          <li><strong>時効は2年</strong>：付与された日から2年で消えます（労働基準法 第115条）。消える日の半年前には、残りの日数と取得の予定を確認しておくと安心です。</li>
          <li><strong>繰越分と今年度分のどちらから減るか</strong>：就業規則で決めている会社があります。今年度分から先に減る会社では、繰越分が時効で消えやすくなります。</li>
          <li><strong>時間単位の取得</strong>：労使協定がある会社では、年5日分まで時間単位で取得できます（同法 第39条第4項）。</li>
          <li><strong>体調を崩したときの備え</strong>：使い切った後に病気で休むと欠勤になります。病気休暇や傷病手当金の条件も確認しておきましょう。</li>
        </ul>

        <h2>有給休暇を使い切っている人の割合</h2>
        <p className="mb-4">
          労働政策研究・研修機構が2020年に行った調査では、<strong>有給休暇を1日も残さない人は10.8%</strong>、残すことがある人は85.3%でした。正社員では9.9%、パート・アルバイトでは21.8%です。
        </p>
        <Table
          head={["有給休暇を残す理由（複数の項目ごとに質問）", "そう思う人の割合"]}
          rows={[
            ["急な用事のために残しておく必要がある", "74.1%"],
            ["病気のために残しておく必要がある", "70.5%"],
            ["休むと職場の他の人に迷惑になる", "51.7%"],
            ["休みの間、仕事を引き継いでくれる人がいない", "39.7%"],
            ["仕事の量が多すぎて休んでいる余裕がない", "38.5%"],
            ["職場の周囲の人が取らないので取りにくい", "25.6%"],
          ]}
        />
        <p className="text-xs text-text-muted mb-4">※「そう思う」「どちらかといえばそう思う」の合計。残すことがあると答えた13,047人への質問です。同機構は、回答者が日本の労働者全体の構成を表すものではないと注記しています。</p>
        <Table
          head={["産業", "付与日数", "取得日数", "取得率"]}
          rows={IND.map((x) => [x[0], `${x[1].toFixed(1)}日`, `${x[2].toFixed(1)}日`, `${x[3].toFixed(1)}%`])}
        />
        <p className="text-xs text-text-muted mb-4">※厚生労働省「令和7年 就労条件総合調査」。令和6年の1年間の実績で、付与日数に繰越分は含みません。主な産業を抜き出しています。</p>
        <p className="mb-10">
          全体では1人平均18.1日が付与され、取得は12.1日です。1年で約6日が残る計算になります（当サイト計算）。
          取得率は、最も高い電気・ガス・熱供給・水道業と、最も低い宿泊業，飲食サービス業の間で24.5ポイントの差があります。休みの取りやすさを重視して転職する方は、応募先の取得率を求人票や面接で確認してください。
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
