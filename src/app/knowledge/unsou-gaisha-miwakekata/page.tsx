import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/unsou-gaisha-miwakekata/" },
  title: "入ってはいけない運送会社の見分け方｜監督指導を受けたトラック事業場の80.8%で法令違反・行政処分の調べ方【令和7年】",
  description:
    "入ってはいけない運送会社を見分けるための確認項目を、厚生労働省の監督指導の結果（令和7年）と国土交通省の行政処分の基準をもとに整理しました。過去5年間の行政処分の検索方法、Gマークの認定状況、拘束時間の基準、トラック運転者の労働時間と年収も掲載しています。",
  openGraph: {
    images: ["/opengraph-image.jpg"],
    title: "入ってはいけない運送会社の見分け方：行政処分とGマークの調べ方",
    description: "監督指導の違反率、行政処分の基準、Gマークの認定状況など、公的な情報で運送会社を確認する方法を掲載しています。",
  },
};

const link = "text-teal font-bold hover:underline";

const cards = [
  { v: "80.8%", l: "監督指導を受けたトラック事業場のうち、労働基準関係法令の違反があった割合（令和7年）" },
  { v: "44.3%", l: "1日の拘束時間の違反があった割合（同）" },
  { v: "過去5年分", l: "国土交通省が公開している行政処分の検索範囲" },
  { v: "34.6%", l: "トラック運送事業所のうちGマークの認定を受けた割合（2026年度）" },
];

const faqData = [
  {
    q: "入ってはいけない運送会社の会社名は公表されていますか？",
    a: "「入ってはいけない会社」という公的な一覧はありません。国土交通省は、使用停止・事業停止・許可取消などの行政処分を受けた運送事業者を、過去5年分検索できるようにしています。応募先の会社名と営業所の都道府県で確認できます。",
  },
  {
    q: "運送会社の8割が法令違反というのは本当ですか？",
    a: "厚生労働省の令和7年の監督指導では、トラックの3,175事業場のうち2,564事業場（80.8%）で労働基準関係法令の違反がありました。ただし、法令違反が疑われる事業場を対象に実施した結果のため、運送会社全体の割合ではありません。",
  },
  {
    q: "トラック運転者の拘束時間は何時間までですか？",
    a: "改善基準告示では、1日の拘束時間は原則13時間以下、最大15時間です。1か月は原則284時間以内、1年は原則3,300時間以内と定められています。宿泊を伴う長距離貨物運送などには例外があります。",
  },
  {
    q: "Gマークがない運送会社は避けたほうがよいですか？",
    a: "Gマークの認定を受けているのは、全国のトラック運送事業所の34.6%です。認定がない事業所のほうが多いため、認定の有無だけで判断せず、行政処分の有無や拘束時間の説明とあわせて確認することをおすすめします。",
  },
  {
    q: "大手の運送会社なら残業は少ないですか？",
    a: "令和7年の賃金構造基本統計調査では、大型トラックの残業は1,000人以上の企業で月36時間、100〜999人で44時間、10〜99人で26時間でした。規模が大きいほど残業が少ないとは限りません。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const sources = [
  { label: "厚生労働省 自動車運転者を使用する事業場に対する監督指導、送検等の状況（令和7年）", url: "https://www.mhlw.go.jp/stf/newpage_75192.html" },
  { label: "同 別紙1（PDF）", url: "https://www.mhlw.go.jp/content/11202000/001731858.pdf" },
  { label: "同 別紙2-1 改善基準告示等の主な内容（PDF）", url: "https://www.mhlw.go.jp/content/11202000/001731859.pdf" },
  { label: "国土交通省 行政処分情報（ネガティブ情報の公開）", url: "https://www.mlit.go.jp/jidosha/anzen/03punishment/index.html" },
  { label: "国土交通省 貨物自動車運送事業者に対する行政処分等の基準について（PDF）", url: "https://www.mlit.go.jp/jidosha/anzen/03punishment/data/transmittal_k107.pdf" },
  { label: "同 別表 違反事項ごとの行政処分等の基準（PDF）", url: "https://www.mlit.go.jp/jidosha/anzen/03punishment/data/transmittal_k110.pdf" },
  { label: "全日本トラック協会 2026年度 Gマーク制度 認定結果（PDF）", url: "https://jta.or.jp/pdf/gmark/20261218release.pdf" },
  { label: "e-Stat 令和7年 賃金構造基本統計調査（職種）第1表", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116" },
  { label: "厚生労働省 令和7年度 脳・心臓疾患に関する事案の労災補償状況（PDF）", url: "https://www.mhlw.go.jp/content/11402000/001723466.pdf" },
  { label: "厚生労働省 一般職業紹介状況（令和8年10月分）参考統計表（PDF）", url: "https://www.mhlw.go.jp/content/11602000/001771927.pdf" },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <Breadcrumb items={[{ name: "活用ガイド一覧", href: "/knowledge/" }, { name: "入ってはいけない運送会社の見分け方" }]} />
      <article className="prose-custom max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            入ってはいけない運送会社の見分け方｜行政処分・Gマーク・拘束時間の確認方法
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {cards.map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            避けたほうがよい運送会社は、<strong>国土交通省の行政処分歴、Gマークの認定、1日の拘束時間、割増賃金の計算方法、点呼・健康診断の実施状況</strong>の5項目を確認すると判断しやすくなります。行政処分とGマークは、応募前にインターネットで確認できます。厚生労働省の令和7年の監督指導では、法令違反が疑われるトラックの3,175事業場のうち80.8%で違反が見つかり、中でも1日の拘束時間に関する違反が44.3%と多くなっていました。
          </p>
          <p className="text-xs text-text-muted mt-3">公的機関の公表資料を2027年1月1日までに確認して作成しています。口コミ・体験談は掲載していません。</p>
        </div>

        <h2>応募前に確認したい5項目と、確認できる場所</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[560px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">確認する項目</th>
                <th className="p-3 text-left">注意が必要な状態</th>
                <th className="p-3 text-left rounded-tr-lg">確認できる場所</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">国の行政処分を受けていないか</td><td className="p-3">使用停止・事業停止などの処分が過去5年間に繰り返されている</td><td className="p-3"><a href="https://www.mlit.go.jp/jidosha/anzen/03punishment/cgi-bin/search.cgi" target="_blank" rel="noopener noreferrer" className={link}>国土交通省の行政処分情報検索</a></td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">Gマークの認定を受けているか</td><td className="p-3">認定がない場合は、理由や安全への取り組みを面接で確認</td><td className="p-3"><a href="https://jta.or.jp/ippan/gmark_hikkoshi_pr/gmark2026list.html" target="_blank" rel="noopener noreferrer" className={link}>全日本トラック協会の認定事業所一覧</a></td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">1日の拘束時間と休息期間</td><td className="p-3">1日の拘束時間が15時間を超える運行や、休息期間が9時間を下回る運行がある（宿泊を伴う長距離運送には例外あり）</td><td className="p-3">求人票・面接（運行の例を質問）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">残業時間と割増賃金の計算方法</td><td className="p-3">歩合給や固定残業代の内訳、超過分の支払い方法の説明がない</td><td className="p-3">求人票・労働条件通知書</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">点呼と健康診断の実施状況</td><td className="p-3">乗務前後の点呼や、年1回の健康診断について説明がない</td><td className="p-3">面接・職場見学</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※項目は、このページで紹介する監督指導の違反項目と行政処分の基準をもとに当サイトが整理しました。該当する項目があることだけで、違法な会社と判断できるものではありません。</p>
        <p className="mb-10">このページでは、特定の会社名を「入ってはいけない運送会社」として挙げることはしていません。行政処分の有無は営業所ごとに異なり、時期によっても変わるためです。応募先が決まったら、会社名と営業所の所在地を上記の公的な情報で確認する方法をおすすめします。</p>

        <h2>トラック事業場への監督指導：80.8%で法令違反</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[330px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">違反の内容（トラック）</th>
                <th className="p-3 text-right">事業場数</th>
                <th className="p-3 text-right rounded-tr-lg">違反率</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">労働基準関係法令の違反</td><td className="p-3 text-right whitespace-nowrap">2,564</td><td className="p-3 text-right whitespace-nowrap">80.8%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　うち労働時間</td><td className="p-3 text-right whitespace-nowrap">1,269</td><td className="p-3 text-right whitespace-nowrap">40.0%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　うち割増賃金の支払い</td><td className="p-3 text-right whitespace-nowrap">605</td><td className="p-3 text-right whitespace-nowrap">19.1%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　うち労働時間の状況の把握</td><td className="p-3 text-right whitespace-nowrap">170</td><td className="p-3 text-right whitespace-nowrap">5.4%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">改善基準告示の違反</td><td className="p-3 text-right whitespace-nowrap">1,812</td><td className="p-3 text-right whitespace-nowrap">57.1%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　うち1日の拘束時間（最大拘束時間）</td><td className="p-3 text-right whitespace-nowrap">1,408</td><td className="p-3 text-right whitespace-nowrap">44.3%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　うち休息期間</td><td className="p-3 text-right whitespace-nowrap">1,017</td><td className="p-3 text-right whitespace-nowrap">32.0%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　うち1か月・年間の拘束時間（総拘束時間）</td><td className="p-3 text-right whitespace-nowrap">936</td><td className="p-3 text-right whitespace-nowrap">29.5%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　うち連続運転時間</td><td className="p-3 text-right whitespace-nowrap">777</td><td className="p-3 text-right whitespace-nowrap">24.5%</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　うち最大運転時間</td><td className="p-3 text-right whitespace-nowrap">540</td><td className="p-3 text-right whitespace-nowrap">17.0%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※厚生労働省「自動車運転者を使用する事業場に対する監督指導、送検等の状況（令和7年）」（2027年1月1日確認）。監督指導を実施したトラックの3,175事業場に対する割合です。1つの事業場に複数の違反がある場合は、それぞれに数えられています。</p>
        <p className="mb-4">この調査は、<strong>法令違反が疑われる事業場を選んで監督指導を実施した結果</strong>です。運送会社全体の8割が違反しているという意味ではありません。違反の内訳を見ると、最も多いのは1日の拘束時間（44.3%）で、労働時間（40.0%）、休息期間（32.0%）が続きます。運送会社を選ぶ際は、給与だけでなく、1日の始業から終業までの時間と、次の勤務までの間隔を確認することが重要です。</p>
        <p className="mb-10">トラック事業場の違反率は、令和5年が81.6%、令和6年が81.4%、令和7年が80.8%で、3年間ほとんど変わっていません（当サイト計算）。重大・悪質な事案として検察庁に送検されたトラックの件数は、令和6年の42件から令和7年は53件に増えています。</p>

        <h2>トラック運転者の拘束時間・休息期間の基準</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[340px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">項目</th>
                <th className="p-3 text-left rounded-tr-lg">基準（令和6年4月1日から適用）</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">1日の拘束時間</td><td className="p-3">原則13時間以下、最大15時間（14時間を超えるのは週2回までが目安）</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">1日の休息期間</td><td className="p-3">継続11時間以上を与えるよう努めることが基本で、9時間が下限</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">1か月・1年の拘束時間</td><td className="p-3">原則は月284時間以内・年3,300時間以内。例外は月310時間以内・年3,400時間以内</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">時間外労働の上限</td><td className="p-3">年960時間以下</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※厚生労働省「自動車運転者の『改善基準告示』等の主な内容」（2027年1月1日確認）。宿泊を伴う長距離貨物運送では、拘束時間16時間・休息期間8時間が週2回まで認められる例外があります。</p>
        <p className="mb-10">面接では、「平均的な1日の出庫時刻と帰庫時刻」「月の拘束時間の目安」「長距離運行の頻度」の3点を質問すると、この基準と比べやすくなります。具体的な時間の説明がない場合は、内定後に労働条件通知書で確認してから入社を判断してください。</p>

        <h2>行政処分の基準：点呼・健康診断・飲酒は処分が重い</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[520px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">違反の内容</th>
                <th className="p-3 text-left rounded-tr-lg">初回の処分</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">酒酔い・酒気帯びでの運行</td><td className="p-3">100日車の使用停止</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">アルコール検知器を1台も備えていない</td><td className="p-3">60日車の使用停止</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">健康診断を受けていない運転者が3名以上</td><td className="p-3">15日車×未受診者数の使用停止</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">乗務前後の点呼の未実施（必要な100回のうち20件以上）</td><td className="p-3">1日車×未実施件数の使用停止</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">勤務時間・乗務時間の基準の未遵守が6件以上</td><td className="p-3">2日車×未遵守件数の使用停止</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">過積載（超過が5割未満）</td><td className="p-3">10日車×違反車両数の使用停止</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">全運転者に点呼をまったく実施していない、運行管理者を選任していない など</td><td className="p-3">30日間の事業停止</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※国土交通省「貨物自動車運送事業者に対する行政処分等の基準について」と同別表（令和7年2月改正・4月施行、2027年1月1日確認）から、運転者の働き方に関わる項目を抜粋しました。「日車」は、使用を停止する車両数と日数を掛けた単位です。</p>
        <p className="mb-10">国土交通省は、運送事業者への行政処分を過去5年分公開しています。<a href="https://www.mlit.go.jp/jidosha/anzen/03punishment/cgi-bin/search.cgi" target="_blank" rel="noopener noreferrer" className={link}>行政処分情報の検索ページ</a>では、貨物・タクシーなどの業種、処分の時期、営業所の都道府県などを指定して確認できます。検索できるのは、2027年1月1日の時点で令和8年10月分までです。処分の情報は処分を行った時点のもので、その後に改善している場合もあるため、面接で改善の状況を質問する材料として利用することをおすすめします。</p>

        <h2>Gマークの認定事業所は全体の34.6%</h2>
        <p className="mb-4">Gマーク（安全性優良事業所）は、事業所ごとに安全への取り組みを評価し、一定の基準を満たした事業所を認定する制度です。全日本トラック協会の発表では、2026年度の認定後の事業所数は29,781事業所で、<strong>全国のトラック運送事業所86,081事業所の34.6%</strong>に当たります。</p>
        <p className="mb-10">認定は会社単位ではなく事業所単位のため、同じ会社でも、配属先の営業所が認定を受けているとは限りません。応募先の営業所名で確認してください。また、認定がない事業所にも、申請をしていない事業所や開設から間もない事業所が含まれると考えられます。認定がないことだけを理由に避ける必要はありません。</p>

        <h2>トラック運転者の労働時間と年収の目安</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full min-w-[520px] text-sm border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="p-3 text-left rounded-tl-lg">職種・企業規模</th>
                <th className="p-3 text-right">月の実労働時間</th>
                <th className="p-3 text-right">うち残業</th>
                <th className="p-3 text-right rounded-tr-lg">年収の目安</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100"><td className="p-3">大型トラック（規模計）</td><td className="p-3 text-right whitespace-nowrap">208時間</td><td className="p-3 text-right whitespace-nowrap">33時間</td><td className="p-3 text-right whitespace-nowrap">約507万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　1,000人以上</td><td className="p-3 text-right whitespace-nowrap">213時間</td><td className="p-3 text-right whitespace-nowrap">36時間</td><td className="p-3 text-right whitespace-nowrap">約544万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　100〜999人</td><td className="p-3 text-right whitespace-nowrap">218時間</td><td className="p-3 text-right whitespace-nowrap">44時間</td><td className="p-3 text-right whitespace-nowrap">約559万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　10〜99人</td><td className="p-3 text-right whitespace-nowrap">201時間</td><td className="p-3 text-right whitespace-nowrap">26時間</td><td className="p-3 text-right whitespace-nowrap">約468万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">大型以外のトラック（規模計）</td><td className="p-3 text-right whitespace-nowrap">199時間</td><td className="p-3 text-right whitespace-nowrap">26時間</td><td className="p-3 text-right whitespace-nowrap">約449万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　1,000人以上</td><td className="p-3 text-right whitespace-nowrap">205時間</td><td className="p-3 text-right whitespace-nowrap">39時間</td><td className="p-3 text-right whitespace-nowrap">約535万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　100〜999人</td><td className="p-3 text-right whitespace-nowrap">210時間</td><td className="p-3 text-right whitespace-nowrap">34時間</td><td className="p-3 text-right whitespace-nowrap">約444万円</td></tr>
              <tr className="border-b border-gray-100"><td className="p-3">　10〜99人</td><td className="p-3 text-right whitespace-nowrap">192時間</td><td className="p-3 text-right whitespace-nowrap">17時間</td><td className="p-3 text-right whitespace-nowrap">約410万円</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-text-muted mb-4">※厚生労働省「令和7年 賃金構造基本統計調査」（職種）第1表（2026年12月31日確認）の営業用大型貨物自動車運転者と、営業用貨物自動車運転者（大型車を除く）。年収は、きまって支給する現金給与額×12か月＋年間賞与その他特別給与額で当サイトが計算しました。残業は「超過実労働時間数」です。</p>
        <p className="mb-4">大型トラックの月208時間は、この統計の145の職種区分の中で最も長く、大型以外のトラックの199時間が2番目です。応募先の残業時間が、同じ規模の平均と比べて大幅に長い場合は、理由と手当の計算方法を確認してください。労働時間の長さは健康にも関わります。令和7年度に脳・心臓疾患で労災と認定された217件のうち、道路貨物運送業は50件で、業種（中分類）別で最多でした。</p>
        <p className="mb-10">一方で、自動車運転の仕事は求人が多く、応募先を比べやすい職種でもあります。ハローワークの統計では、自動車運転従事者の有効求人倍率は2.77倍（令和8年10月・常用・パートを除く）で、職業計の1.20倍を上回っています。1社だけで決めず、複数の求人の条件を比べることをおすすめします。</p>

        <h2>よくある質問</h2>
        <div className="mb-10">
          {faqData.map((x) => (
            <details key={x.q} className="faq-item">
              <summary>{x.q}</summary>
              <div className="faq-answer">{x.a}</div>
            </details>
          ))}
        </div>

        <h2>関連ページ</h2>
        <ul className="mb-10">
          <li><Link href="/knowledge/black-kigyo-tokucho/" className={link}>ブラック企業の特徴と見分け方</Link></li>
          <li><Link href="/company/butsuryu-salary/" className={link}>陸運・物流の年収ランキング（有価証券報告書）</Link></li>
          <li><Link href="/knowledge/taxi-mensetsu-ochiru/" className={link}>タクシーの面接に落ちる理由</Link></li>
          <li><Link href="/knowledge/zangyo-average/" className={link}>残業時間の平均</Link></li>
          <li><Link href="/knowledge/tenshoku-shinai-hougaii-gyokai/" className={link}>転職後に賃金が増えた人・減った人の割合（業界別）</Link></li>
        </ul>

        <h2>出典</h2>
        <p className="text-sm text-text-secondary">賃金構造基本統計調査と一般職業紹介状況は2026年12月31日、そのほかは2027年1月1日に当サイトで内容を確認しています。</p>
        <ul className="text-xs text-text-muted space-y-1">
          {sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>
          ))}
        </ul>
      </article>
    </>
  );
}
