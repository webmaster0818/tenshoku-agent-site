import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { DODA, MHLW, STATS_CONFIRMED_AT } from "@/data/stats";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/" },
  title: "転職エージェント活用ガイド一覧｜使い方・面談・メール例文・書類対策【2026年】",
  description:
    "転職エージェントの使い方・選び方から、面談準備、お礼メール例文、職務経歴書の書き方、複数利用のコツまで、転職活動の各ステップで役立つ実践ガイドの一覧ページです。",
};

const guides = [
  { href: "/knowledge/how-to-choose/", title: "転職エージェントの選び方", desc: "比較すべき7つのポイント。得意分野・求人数・サポートの見極め方" },
  { href: "/knowledge/flow/", title: "使い方・流れ 8ステップ", desc: "登録から内定までの全体像と各ステップのコツ" },
  { href: "/knowledge/when-to-start/", title: "いつ登録すべき？", desc: "最適な登録タイミングと平均的な活動期間" },
  { href: "/knowledge/tenshoku-site-koshinbi/", title: "転職サイトの更新日", desc: "dodaは月・木曜、マイナビ転職は火・金曜。公式の記載で確認した更新曜日と掲載期間の一覧" },
  { href: "/knowledge/interview-prep/", title: "エージェントとの面談対策", desc: "準備・服装・当日の流れ。初回面談を有効に活用するために" },
  { href: "/knowledge/email-template/", title: "お礼メール例文13選", desc: "面談後・内定後・辞退・返信までそのまま使える例文集" },
  { href: "/knowledge/resume/", title: "職務経歴書の書き方", desc: "職務要約の例文・テンプレートと書類通過のコツ" },
  { href: "/knowledge/multiple/", title: "複数利用・掛け持ちのコツ", desc: "メリット・デメリットとおすすめの組み合わせ" },
  { href: "/knowledge/useless/", title: "「使えない」と感じたら", desc: "担当変更・切り替えなどの対処法と上手な活用術" },
  { href: "/knowledge/agent-briefing/", title: "エージェントへの伝え方", desc: "仕事内容の具体化と条件の優先順位。紹介求人の精度が変わる3点" },
  { href: "/knowledge/agent-urajijo/", title: "転職エージェントの裏事情", desc: "手数料収入は年9,835億円・1件あたり約103万円。求職者を守る5つのルールを法令と厚生労働省の集計で確認" },
  { href: "/knowledge/tekishoku-shindan/", title: "無料の適職診断おすすめ7選", desc: "登録不要は厚生労働省job tagの4つ。設問数・所要時間・結果で分かることを公式で比較" },
  { href: "/knowledge/job-history/", title: "転職回数と職歴の見られ方", desc: "何回から気にされるか。コンサルタント243人調査と採用側の本音" },
];

const dataGuides = [
  { href: "/knowledge/tedori-300man/", title: "年収300万円の手取り", desc: "令和8年の税制で試算。住民税が所得税を上回る理由と入社1年目の手取り" },
  { href: "/knowledge/tedori-400man/", title: "年収400万円の手取り", desc: "令和8年の税制・保険料率で試算。内訳と年収300万〜500万円との比較" },
  { href: "/knowledge/tedori-500man/", title: "年収500万円の手取り", desc: "令和8年の税制で試算。国税庁統計で見る年収500万円の位置" },
  { href: "/knowledge/tedori-600man/", title: "年収600万円の手取り", desc: "年収665万円台で基礎控除が下がり手取りが逆転する境目も試算" },
  { href: "/knowledge/tedori-650man/", title: "年収650万円の手取り", desc: "令和8年の税制で試算。基礎控除が下がる年収665万5,556円まで残り約15.5万円の位置" },
  { href: "/knowledge/tedori-700man/", title: "年収700万円の手取り", desc: "令和8年の税制で試算。40歳から加わる介護保険料の影響も比較" },
  { href: "/knowledge/tedori-800man/", title: "年収800万円の手取り", desc: "年収850万円を超えると基礎控除が下がり手取りが一時的に減る境目" },
  { href: "/knowledge/tedori-1000man/", title: "年収1000万円の手取り", desc: "給与所得控除・厚生年金保険料の上限と、100万円増えたときの手取り" },
  { href: "/knowledge/tedori-2000man/", title: "年収2000万円の手取り", desc: "所得税33%の区分・保険料の上限・2,000万円超の確定申告" },
  { href: "/knowledge/tedori-gesshu-18man/", title: "手取り18万円の額面", desc: "必要な額面月給と年収を逆算。手取り16万〜25万円の早見表つき" },
  { href: "/knowledge/annual-holidays-120/", title: "年間休日120日の水準", desc: "厚労省調査で120日以上の企業は39.3%。2026年の土日祝は121日" },
  { href: "/knowledge/gesshu-30man-tedori/", title: "月収30万円の手取り", desc: "額面月収30万円の手取りと内訳。月収25万〜40万円の早見表つき" },
  { href: "/knowledge/annual-holidays-105/", title: "年間休日105日の水準", desc: "1日8時間勤務で法律上ほぼ下限の日数。2026年の土日は104日" },
  { href: "/knowledge/zangyo-average/", title: "残業時間の平均", desc: "毎月勤労統計で一般労働者は月13.2時間。業種別一覧と36協定の上限" },
  { href: "/knowledge/salary-30sai/", title: "30歳の平均年収", desc: "国税庁統計で30〜34歳は462万円。男女別・前後の年齢との比較" },
  { href: "/knowledge/salary-35sai/", title: "35歳の平均年収", desc: "賃金構造基本統計調査から35〜39歳は約513万円。学歴別・勤続年数別の比較" },
  { href: "/knowledge/35sai-tenshoku-nenshu/", title: "35歳の転職で年収は上がるか", desc: "35〜39歳で賃金が増えた人は43.5%。男女別・雇用形態別の結果と手取りの増減" },
  { href: "/knowledge/tedori-1200man/", title: "年収1200万円の手取り", desc: "令和8年の税制で試算。年収1,195万円超で配偶者控除がなくなる境目" },
  { href: "/knowledge/tedori-1500man/", title: "年収1500万円の手取り", desc: "年収約1,301万円から所得税33%。子どもがいる場合の所得金額調整控除" },
  { href: "/knowledge/tedori-gesshu-40man/", title: "手取り40万円の額面", desc: "必要な額面月給と年収を逆算。手取り30万〜50万円の早見表つき" },
  { href: "/knowledge/salary-25sai/", title: "25歳の平均年収", desc: "国税庁統計で25〜29歳は425万円、月給の中央値は26.79万円。大学卒の初任給26.2万円との比較" },
  { href: "/knowledge/dai2-shinsotsu-itsumade/", title: "第二新卒はいつまで", desc: "厚労省の指針で卒業後3年が目安。大学卒の3年以内離職率は31.2%（令和5年3月卒）" },
  { href: "/knowledge/tedori-450man/", title: "年収450万円の手取り", desc: "令和8年の税制で試算。賞与がある場合の毎月の手取りの例つき" },
  { href: "/knowledge/shoukyu-heikin/", title: "昇給の平均", desc: "厚労省調査で月13,601円・4.4%。企業規模別・産業別の一覧" },
  { href: "/knowledge/daisotsu-nenshu/", title: "大卒の平均年収", desc: "賃金構造基本統計調査から約611万円と算出。年齢別・学歴別の比較" },
  { href: "/knowledge/tedori-3000man/", title: "年収3000万円の手取り", desc: "年収約2,695万円超で基礎控除がなくなる境目と所得税40%の区分" },
  { href: "/knowledge/salary-40sai/", title: "40歳の平均年収", desc: "賃金構造基本統計調査から40〜44歳は約554万円、月給の中央値は32.55万円。介護保険料による手取りの差も試算" },
  { href: "/knowledge/tedori-gesshu-15man/", title: "手取り15万円の額面と年収", desc: "必要な額面月給と年収を逆算。所定労働時間ごとの時給換算と令和8年度の最低賃金との比較つき" },
  { href: "/knowledge/tedori-gesshu-17man/", title: "手取り17万円の額面", desc: "必要な額面月給と年収を逆算。令和7年の学歴別初任給で計算した手取りつき" },
  { href: "/knowledge/tedori-350man/", title: "年収350万円の手取り", desc: "令和8年の税制で試算。月給29万円の境目で手取りが逆転する仕組み" },
  { href: "/knowledge/programmer-nenshu/", title: "プログラマーの平均年収", desc: "賃金構造基本統計調査（ソフトウェア作成者）から約538万円と算出。年齢別・企業規模別" },
  { href: "/knowledge/tedori-hayamihyo/", title: "年収別の手取り早見表", desc: "年収200万〜3000万円の手取りを令和8年の税制で一覧に。40歳以上の手取りも掲載" },
  { href: "/knowledge/gesshu-40man-tedori/", title: "月収40万円の手取り", desc: "額面月収40万円の手取りと内訳。月収39.5万円前後で手取りが逆転する仕組み" },
  { href: "/knowledge/nenshu-1000man-shokugyo/", title: "平均年収1000万円を超える職業", desc: "賃金構造基本統計調査の145職種から算出。航空機操縦士・医師など5職種" },
  { href: "/knowledge/tedori-gesshu-30man/", title: "手取り30万円の額面", desc: "必要な額面は月約38.0万円・年収約456万円。額面37万円前後で手取りが逆転" },
  { href: "/knowledge/tedori-gesshu-29man/", title: "手取り29万円の年収", desc: "賞与なしで約439.2万円、賞与4か月分なら約611.2万円。賞与の月数別の早見表" },
  { href: "/knowledge/tedori-45man-yachin/", title: "手取り45万円の家賃の目安", desc: "4人世帯の平均家賃は全国7.9万円・東京23区15.1万円。家賃15万円以上を払う世帯の割合も" },
  { href: "/knowledge/tedori-gesshu-50man/", title: "手取り50万円の額面", desc: "必要な額面は月約67.3万円・年収約807.6万円。厚生年金保険料の上限も解説" },
  { href: "/knowledge/gesshu-50man-tedori/", title: "月収50万円の手取り", desc: "額面月収50万円の手取りは約38.8万円。40歳以上の手取りと月収48.5万円の境目" },
  { href: "/knowledge/30dai-josei-tenshoku/", title: "30代女性の転職", desc: "雇用動向調査で見る前職を辞めた理由と転職後の賃金の変化。育休の勤続要件も" },
  { href: "/knowledge/black-kigyo-tokucho/", title: "ブラック企業の特徴", desc: "厚生労働省の説明と令和7年度の監督指導結果、労働基準法の上限、相談先" },
  { href: "/knowledge/kaisha-yamekata/", title: "会社の辞め方", desc: "民法627条の2週間の決まり、就業規則との関係、退職後の手続きの期限" },
  { href: "/knowledge/yukyu-tsukaikiru/", title: "有給休暇を使い切る方法", desc: "退職日から逆算した最終出勤日の例、会社が拒否できる範囲、時効2年、買い取りの扱い。1日も残さない人は10.8%" },
  { href: "/knowledge/nenshu-500man-josei/", title: "年収500万円を超える女性の割合", desc: "国税庁統計で18.9%（約421万人）。5年間の推移と男性との比較" },
  { href: "/knowledge/salary-50sai/", title: "50歳の平均年収", desc: "賃金構造基本統計調査から50〜54歳は約598万円。企業規模別・学歴別・勤続年数別" },
  { href: "/knowledge/shigoto-yasumitai/", title: "仕事を休みたいときに使える制度", desc: "年次有給休暇は理由不要・取得率66.9%。傷病手当金・休職制度と相談窓口" },
  { href: "/knowledge/dai2-shinsotsu-ote/", title: "第二新卒で大手企業に転職できるか", desc: "雇用動向調査で20〜24歳の転職者の34.6%が1,000人以上の企業へ。規模間の移動と離職率" },
  { href: "/knowledge/ai-nakunaru-shigoto/", title: "AIでなくなる仕事", desc: "野村総研の試算（労働人口の49%）で挙がった職業の平均年収を賃金統計で比較" },
  { href: "/knowledge/tedori-750man/", title: "年収750万円の手取り", desc: "令和8年の税制で試算。年収726万円・762万円で標準報酬月額が上がる境目" },
  { href: "/knowledge/tedori-gesshu-60man/", title: "手取り60万円の額面", desc: "必要な額面は月約82.5万円・年収約990万円。年収850万円の控除の境目" },
  { href: "/knowledge/annual-holidays-110/", title: "年間休日110日の水準", desc: "厚労省調査で平均112.4日・109日以下は39.0%。有給の平均取得を加えた休み" },
  { href: "/knowledge/gesshu-21man-tedori/", title: "月給21万円の手取り", desc: "令和8年の税制で約16.9万円。月給20.9万円より少なくなる境目と最低賃金との比較" },
  { href: "/knowledge/infra-engineer-nenshu/", title: "インフラエンジニアの平均年収", desc: "賃金構造基本統計調査（その他の情報処理・通信技術者）で約566万円。年齢別・企業規模別" },
  { href: "/knowledge/kouninkaikeishi-tenshoku/", title: "公認会計士の転職", desc: "組織内会計士の78%が監査法人から転職（協会アンケート）。年齢別・企業規模別の年収" },
  { href: "/knowledge/gesshu-28man-tedori/", title: "月給28万円の手取り", desc: "令和8年の税制で約22.4万円。学歴・年齢別の平均月給との比較" },
  { href: "/knowledge/gesshu-100man-tedori/", title: "月収100万円の手取り", desc: "令和8年の税制で約71.3万円。厚生年金の上限で社会保険料の割合が下がる仕組み" },
  { href: "/knowledge/gesshu-150man-tedori/", title: "月収150万円の手取り", desc: "令和8年の税制で約98.9万円。転職1年目は前年の年収で住民税が変わる仕組みと健康保険料の上限" },
  { href: "/knowledge/gesshu-35man-tedori/", title: "月収35万円の手取り", desc: "令和8年の税制で約27.6万円。月収34.9万円より少なくなる標準報酬月額の境目" },
  { href: "/industry/nurse/", title: "看護師の転職サイト8選", desc: "許可番号・公式表示の求人件数・雇用形態で比較。ナースセンターの求人倍率2.51倍も" },
  { href: "/knowledge/kyoin-yametai/", title: "教員を辞めたいときに確認すること", desc: "精神疾患の休職7,087人・定年以外の離職15,540人。休職中の収入・辞職の手続き・退職手当" },
  { href: "/knowledge/gesshu-26man-tedori/", title: "月給26万円の手取り", desc: "令和8年の税制で約20.9万円。企業規模・年齢別の平均月給と月給24.9万円の境目" },
  { href: "/knowledge/bonus-60man-tedori/", title: "ボーナス60万円の手取り", desc: "令和8年分の算出率の表で約43万〜49万円。前月の給与別の早見表と夏季賞与の産業別平均" },
  { href: "/knowledge/shokugyo-nenshu-ranking/", title: "職業別の年収ランキング", desc: "賃金構造基本統計調査の144職種を年収順に一覧。1位は航空機操縦士の約1,575.8万円" },
  { href: "/knowledge/20dai-nenshu-300man/", title: "20代で年収300万円の割合", desc: "20代の正社員の42.4％が300万円未満。年齢・企業規模・男女別の割合と、平均年収が低い職種" },
  { href: "/knowledge/20dai-nenshu-500man/", title: "20代で年収500万円の水準", desc: "25〜29歳の平均給与425万円との差と、25〜29歳の平均が500万円以上の10職種" },
  { href: "/knowledge/20dai-nenshu-700man/", title: "20代で年収700万円の人の割合", desc: "就業構造基本調査から20代の正社員の約1.2%・25〜29歳は1.8%。企業規模別・男女別・職種別" },
  { href: "/knowledge/salary-45sai/", title: "45歳の平均年収", desc: "45〜49歳は約576万円。企業規模別（1,000人以上は約700万円）・学歴別・職種別" },
  { href: "/knowledge/annual-holidays-115/", title: "年間休日115日の水準", desc: "企業平均112.4日と労働者平均116.6日の間。2026年の内訳と所定労働時間別の年間労働時間" },
  { href: "/knowledge/tedori-gesshu-22man/", title: "手取り22万円の額面", desc: "必要な額面は月約27.6万円・年収約331.2万円。額面26.9万円と27万円で手取りが逆転" },
  { href: "/knowledge/gesshu-60man-tedori/", title: "月収60万円の手取り", desc: "令和8年の税制で約45.4万円。基礎控除・所得税率・標準報酬月額の3つの境目" },
  { href: "/knowledge/gesshu-45man-tedori/", title: "月収45万円の手取り", desc: "令和8年の税制で約35.3万円。月収45.5万円に上がると手取りが減る境目" },
  { href: "/knowledge/cyberagent-gekimu/", title: "サイバーエージェントは激務か", desc: "採用ページの平均残業は月31時間・年間総労働時間1,932.7時間（単体・FY2026）・離職率8.0%。裁量労働制と固定残業代の時間数" },
  { href: "/knowledge/deloitte-consulting-gekimu/", title: "デロイト トーマツ コンサルティングは激務か", desc: "合併後の合同会社デロイト トーマツの平均残業は月11.5時間（厚労省DB）。初任給は固定残業40時間分を含む" },
  { href: "/knowledge/deloitte-tenshoku/", title: "デロイトへの転職", desc: "公開求人643件を法人別・必須の経験年数別に集計。同時応募の可否、選考の流れ、法人別の残業時間" },
  { href: "/knowledge/kpmg-consulting-nenshu/", title: "KPMGコンサルティングの年収", desc: "平均年収は非公表・新卒の標準年収額は学士644万円・中途求人104件の給与欄は全て「報酬規定による」" },
  { href: "/knowledge/gesshu-41man-tedori/", title: "月収41万円の手取り", desc: "令和8年の税制で約32.3万円。月収39.5万〜42.4万円は社会保険料がほぼ同じ区分・45〜49歳の平均が近い8職種" },
  { href: "/knowledge/gesshu-43man-tedori/", title: "月収43万円の手取り", desc: "令和8年の税制で約33.7万円。42.4万円からの昇給で手取りが増えにくい理由・45〜49歳の平均が近い9職種" },
  { href: "/knowledge/gesshu-44man-tedori/", title: "月収44万円の手取り", desc: "令和8年の税制で約34.5万円。協会けんぽの料率で47都道府県を比べると新潟県と佐賀県で月2,340円の差" },
  { href: "/knowledge/gesshu-39man-tedori/", title: "月収39万円の手取り", desc: "令和8年の税制で約30.9万円。45〜49歳の平均月給が近い10職種と25〜29歳で37万円以上の8職種" },
  { href: "/knowledge/bizreach-kaisha-bareru/", title: "ビズリーチは会社にばれるか", desc: "氏名が企業に見えるのはスカウト返信・応募の時点から。ブロック設定の範囲と「気になる」が企業から見える点を公式FAQで確認" },
  { href: "/knowledge/gesshu-15man-tedori/", title: "月収15万円の手取り", desc: "令和8年の税制で約12.5万円。所得税は0円・最低賃金で月15万円になる労働時間を47都道府県で比較" },
  { href: "/knowledge/gesshu-18man-tedori/", title: "月給18万円の手取り", desc: "令和8年の税制で約14.7万円。月給18.5万円で手取りが減る境目と最低賃金で働いた場合の月給との比較" },
  { href: "/knowledge/mitsui-fudosan-dai2-shinsotsu/", title: "三井不動産に第二新卒で入れるか", desc: "新卒採用は「職歴がない方」が条件で第2新卒の募集なし。総合職キャリア採用は就業経験満4年以上が目安（絶対条件ではない）" },
  { href: "/knowledge/rakus-nenshu/", title: "ラクスの年収", desc: "平均年間給与6,647千円（2026年3月期）。中途求人61件の提示年収と東京・地方の差、管理職のレンジ" },
  { href: "/knowledge/gesshu-47man-tedori/", title: "月収47万円の手取り", desc: "令和8年の税制で約36.7万円。40歳以上は介護保険料で月3,032円減・45〜49歳の平均月給が近い9職種" },
  { href: "/knowledge/gesshu-46man-tedori/", title: "月収46万円の手取り", desc: "令和8年の税制で約35.9万円。配偶者・子を扶養に入れた場合の所得税（配偶者控除で年27,400円減）と45.4万円との逆転" },
  { href: "/knowledge/gesshu-48man-tedori/", title: "月収48万円の手取り", desc: "令和8年の税制で約37.5万円。あと5,000円の昇給（月収48.5万円）で手取りが減る境目" },
  { href: "/knowledge/gesshu-33man-tedori/", title: "月収33万円の手取り", desc: "令和8年の税制で約26.1万円。月収32.9万円より少なくなる標準報酬月額の境目" },
  { href: "/knowledge/tedori-gesshu-32man/", title: "手取り32万円の額面", desc: "必要な額面は月約40.7万円・年収約488.4万円。額面39.4万円と39.5万円で手取りが逆転" },
  { href: "/knowledge/tedori-gesshu-33man/", title: "手取り33万円の額面", desc: "必要な額面は月約41.9万円・年収約502.8万円。学歴・年齢別の平均月給と比較" },
  { href: "/knowledge/iryojimu-tenshoku/", title: "医療事務の転職", desc: "一般事務の有効求人倍率0.29倍（2026年9月）・統計上の職種区分・終了した認定試験の実績" },
  { href: "/knowledge/nenshu-2000man-shokugyo/", title: "年収2000万円の職業", desc: "職種の平均で2,000万円を超える職業はなし。年齢別では航空機操縦士の40〜59歳のみ" },
  { href: "/knowledge/nenshu-3000man-shokugyo/", title: "年収3000万円の職業", desc: "職種・年齢・企業規模別の6,583区分で3,000万円を超えるのは大企業の経営・金融・保険専門職の3区分だけ" },
  { href: "/knowledge/teiji-kaereru-shigoto/", title: "定時で帰れる仕事", desc: "残業が月5時間以下の18職種と事務職11職種の残業時間（賃金構造基本統計調査）" },
  { href: "/knowledge/tedori-19man-yachin/", title: "手取り19万円の家賃の目安", desc: "1人世帯の平均家賃52,510円は手取りの約28%。都道府県別の家賃と家賃別の残り" },
  { href: "/knowledge/gesshu-80man-tedori/", title: "月収80万円の手取り", desc: "令和8年の税制で約58.4万円。厚生年金は頭打ち・平均月給が80万円を超える3職種" },
  { href: "/knowledge/gesshu-65man-tedori/", title: "月収65万円の手取り", desc: "令和8年の税制で約48.5万円。厚生年金保険料が上限に届く月収63.5万円で手取りが逆転" },
  { href: "/knowledge/gesshu-90man-tedori/", title: "月収90万円の手取り", desc: "令和8年の税制で約65.1万円。月収90.2万円から所得税23%・年収換算1,080万円を超える職種" },
  { href: "/knowledge/gesshu-32man-tedori/", title: "月収32万円の手取り", desc: "令和8年の税制で約25.4万円。標準報酬月額32万円の区分と学歴・年齢別の平均月給" },
  { href: "/knowledge/gesshu-19man-tedori/", title: "月給19万円の手取り", desc: "令和8年の税制で約15.5万円。高校卒・20代前半の平均月給と最低賃金との比較" },
  { href: "/knowledge/tedori-1600man/", title: "年収1600万円の手取り", desc: "令和8年の税制で約1,077.9万円。健康保険料の上限の直前・職種別の平均年収と比較" },
  { href: "/knowledge/bonus-30man-tedori/", title: "ボーナス30万円の手取り", desc: "令和8年分の算出率の表で約21万〜25万円。年末賞与が30万円を下回る3産業" },
  { href: "/knowledge/tedori-900man/", title: "年収900万円の手取り", desc: "令和8年の税制で約661.5万円。給与所得控除・基礎控除・厚生年金がすべて上限を超えた後の増え方" },
  { href: "/knowledge/tedori-430man/", title: "年収430万円の手取り", desc: "令和8年の税制で約340.1万円。所得税が5%の区分に収まる理由と年齢別の平均給与との比較" },
  { href: "/knowledge/tedori-gesshu-38man/", title: "手取り38万円の額面", desc: "必要な額面は月約49.0万円・年収約588万円。所定内給与が月49万円以上の11職種" },
  { href: "/knowledge/tedori-14man-hitorigurashi/", title: "手取り14万円の一人暮らし", desc: "単身の会社員（34歳以下）の平均消費支出179,225円と費目別に比較。最低賃金との比較も" },
  { href: "/knowledge/tedori-13man-hitorigurashi/", title: "手取り13万円の一人暮らし", desc: "住居費を除いた平均支出144,736円だけで手取りを超える。外食・交際費など増減しやすい9費目と最低賃金" },
  { href: "/knowledge/tedori-16man-hitorigurashi/", title: "手取り16万円の一人暮らし", desc: "家賃5万円未満の借家に住む1人世帯は全国46.8%・東京都19.2%。5都府県の家賃帯の分布と家賃別の残り" },
  { href: "/knowledge/biyoshi-yametai/", title: "美容師を辞めたいときに確認すること", desc: "理容・美容師の約半数が経験5年未満。経験年数別の給与・従業美容師数の推移・転職で使える公的制度" },
  { href: "/knowledge/hakuhodo-dai2-shinsotsu/", title: "博報堂に第二新卒で入れるか", desc: "新卒採用は「就業経験のないこと」が条件。キャリア採用の必須経験と中途採用比率35%" },
  { href: "/knowledge/bizreach-dai2-shinsotsu/", title: "ビズリーチは第二新卒でも使えるか", desc: "登録は「どなたでも可能」・登録後に非公開基準の審査あり。求人の5割以上が年収1,000万円以上・料金と併用の考え方" },
  { href: "/knowledge/bizreach-premium-stage/", title: "ビズリーチのプレミアムステージとは", desc: "料金はWeb決済30日5,478円・App Store月5,500円。無料プランとの違い・無料体験と自動更新の停止期限を公式FAQで確認" },
  { href: "/knowledge/telework-demerit/", title: "テレワークのデメリット", desc: "働く人の56.0%が「同僚とのコミュニケーション」・導入しない企業の79.0%が「適した仕事がない」。転職時の確認項目" },
  { href: "/knowledge/sony-dai2-shinsotsu/", title: "ソニーに第二新卒で入れるか", desc: "新卒採用は卒業後3年未満なら職歴ありでも応募可。経験者採用は「第二新卒応募可」・3社の応募資格を比較" },
  { href: "/knowledge/sonymusic-dai2-shinsotsu/", title: "ソニーミュージックに第二新卒で入れるか", desc: "新卒採用は職歴（アルバイト除く）のない既卒者まで。キャリア採用の公開求人17件はすべて有期雇用・未経験可は9件" },
  { href: "/knowledge/nec-dai2-shinsotsu/", title: "NECに第二新卒で入れるか", desc: "新卒採用は既卒も職歴の有無を問わず応募可。キャリア採用369件中「第二新卒歓迎」10件の必須経験と想定年収" },
  { href: "/knowledge/cybozu-dai2-shinsotsu/", title: "サイボウズに第二新卒で入れるか", desc: "就業経験1年未満なら新卒採用に応募可。キャリア採用36件を全件開いて必須の経験年数を集計・「第二新卒歓迎」は2件" },
  { href: "/knowledge/mitsubishi-corp-dai2-shinsotsu/", title: "三菱商事に第二新卒で入れるか", desc: "総合職の第二新卒採用は新卒入社後の就業3年以内が対象。2026年の選考日程と総合職キャリア採用者数の推移" },
  { href: "/knowledge/agc-dai2-shinsotsu/", title: "AGCに第二新卒で入れるか", desc: "第二新卒採用の枠は受付終了。キャリア採用46件の必須経験を集計・「社会人経験1〜3年目」が条件の求人は2件" },
  { href: "/knowledge/tobu-dai2-shinsotsu/", title: "東武鉄道に第二新卒で入れるか", desc: "総合職は2023年3月以降の卒業なら応募可。鉄道専門職の経験者採用は第二新卒歓迎・コース別の採用人数" },
  { href: "/knowledge/mitsui-bussan-dai2-shinsotsu/", title: "三井物産に第二新卒で入れるか", desc: "新卒採用は就労経験があっても応募可・年齢制限なし。キャリア採用35件のうち経験年数を明記した求人は2件" },
  { href: "/knowledge/asahi-kasei-dai2-shinsotsu/", title: "旭化成に第二新卒で入れるか", desc: "新卒採用は社会人経験があっても応募可。キャリア採用60件の必要な経験年数を集計・1〜2年以上は6件" },
  { href: "/knowledge/orix-dai2-shinsotsu/", title: "オリックスに第二新卒で入れるか", desc: "新卒採用は卒業後3年以内で就業経験なしが条件。キャリア採用の公開求人4件はすべて実務経験が必須" },
  { href: "/knowledge/lycorp-dai2-shinsotsu/", title: "LINEヤフー（旧ヤフー）に第二新卒で入れるか", desc: "新卒採用は正社員経験なしが条件。中途求人119件に第二新卒の求人は0件・必須経験1〜2年以上は8件" },
  { href: "/knowledge/cygames-dai2-shinsotsu/", title: "Cygamesに第二新卒で入れるか", desc: "2023年3月〜2025年3月卒で初めての転職の人が対象。専用求人7件の必須条件と新卒採用との分かれ目" },
  { href: "/knowledge/docomo-dai2-shinsotsu/", title: "NTTドコモに第二新卒で入れるか", desc: "新卒採用は年齢・就業経験不問。キャリア採用209件の必須経験年数を集計・1〜2年以上は79件" },
  { href: "/knowledge/capcom-shoninkyu/", title: "カプコンの初任給", desc: "月30万円以上で残業代は別途支給。任天堂・Cygames・フロム・ソフトウェアと内訳を比較" },
  { href: "/knowledge/nitori-white/", title: "ニトリはホワイト企業？", desc: "残業は月7.2時間・有休取得率71.5%。小売・卸の大企業の中央値と比較し、転勤・シフト制も確認" },
  { href: "/knowledge/nissay-dai2-shinsotsu/", title: "日本生命に第二新卒で入れるか", desc: "「1社経験・社会人3〜5年目」が条件の第二新卒求人5件。オープンポジションは職務経験を問わない" },
  { href: "/knowledge/mercari-dai2-shinsotsu/", title: "メルカリに第二新卒で入れるか", desc: "新卒採用は学生が対象。募集139件のうち第二新卒の参加を明記したのは28卒向けエンジニアインターン1件・中途127件の経験年数を集計" },
  { href: "/knowledge/benesse-dai2-shinsotsu/", title: "ベネッセに第二新卒で入れるか", desc: "正社員経験がなければ既卒でも年次を問わず新卒で応募可。正社員経験がある人は中途採用・中途採用比率53%" },
  { href: "/knowledge/honda-dai2-shinsotsu/", title: "ホンダに第二新卒で入れるか", desc: "新卒採用は2023年4月〜2026年3月の卒業なら職歴があっても応募可。キャリア採用547件中「第二新卒歓迎」4件・「未経験歓迎」50件" },
  { href: "/knowledge/shiseido-dai2-shinsotsu/", title: "資生堂に第二新卒で入れるか", desc: "新卒採用10職種の募集対象を確認。経験年数の上限がない職種は5つ・研究開発などは就労経験5年未満" },
  { href: "/knowledge/amazon-dai2-shinsotsu/", title: "Amazonに第二新卒で入れるか", desc: "日本の公開求人722件を応募資格の経験年数で集計。「第二新卒」と明記した求人は物流拠点のプロセスアシスタント15件" },
  { href: "/knowledge/nenshu-900man-shokugyo/", title: "年収900万円の職業", desc: "平均年収900万円以上は144職種中7職種。50〜54歳で11職種・55〜59歳で14職種、1,000人以上の企業の値も算出" },
  { href: "/knowledge/jr-central-dai2-shinsotsu/", title: "JR東海に第二新卒で入れるか", desc: "キャリア採用のポテンシャル採用は社会人経験があれば職歴不問。4系統の業務・想定年収560万〜800万円・中途採用51人" },
  { href: "/knowledge/sumitomo-corp-dai2-shinsotsu/", title: "住友商事に第二新卒で入れるか", desc: "新卒採用は就労経験がないことが条件。キャリア採用13件の必須経験・英語力を集計、キャリア採用は2025年度52人" },
  { href: "/knowledge/denso-dai2-shinsotsu/", title: "デンソーに第二新卒で入れるか", desc: "第2新卒歓迎の営業職は業界・職種未経験も対象。新卒採用・キャリア採用の条件、26〜35歳の年収例、中途採用421人" },
  { href: "/knowledge/mitsubishi-electric-dai2-shinsotsu/", title: "三菱電機に第二新卒で入れるか", desc: "「第2新卒採用」と経験者採用のどちらかを選択。待遇・評価基準の違いと、第二新卒に触れた求人5件（311件中）" },
  { href: "/knowledge/murata-dai2-shinsotsu/", title: "村田製作所に第二新卒で入れるか", desc: "新卒採用は最終学歴卒業後3年以内なら応募可。キャリア採用27件の必須条件と想定年収500万〜980万円" },
  { href: "/knowledge/scsk-dai2-shinsotsu/", title: "SCSKに第二新卒で入れるか", desc: "新卒採用は職歴がないことが条件。キャリア採用183件の必須経験年数と第二新卒の年収目安450万〜650万円" },
  { href: "/knowledge/calbee-dai2-shinsotsu/", title: "カルビーに第二新卒で入れるか", desc: "新卒採用は職歴のない人が対象・中途は公式サイトに窓口なし。中途採用62人・競争倍率は約150倍" },
  { href: "/knowledge/zozo-dai2-shinsotsu/", title: "ZOZOに第二新卒で入れるか", desc: "新卒採用は2027年4月〜2028年3月の卒業見込みが条件。中途の公開求人は1件・2025年の採用の56％が中途" },
  { href: "/knowledge/nri-dai2-shinsotsu/", title: "野村総合研究所に第二新卒で入れるか", desc: "新卒採用は卒業後3年以内も応募可。キャリア採用187件の必須の経験年数と、中途採用119人の実績" },
  { href: "/knowledge/rolandberger-dai2-shinsotsu/", title: "ローランド・ベルガーに第二新卒で入れるか", desc: "新卒採用は正社員の職歴がない人が対象。キャリア採用の実務経験は募集要項5年以上・FAQ3年以上で食い違い" },
  { href: "/knowledge/kearney-dai2-shinsotsu/", title: "A.T. カーニーに第二新卒で入れるか", desc: "「中途採用・第二新卒採用」の区分あり。実務経験1年以上が目安で、FAQでは1年未満も応募可" },
  { href: "/knowledge/abeam-dai2-shinsotsu/", title: "アビームコンサルティングに第二新卒で入れるか", desc: "新卒採用は卒業後の職務経験2年以下なら既卒も応募可。キャリア採用118件のうち50件が社会人実務経験2年以上" },
  { href: "/knowledge/starbucks-dai2-shinsotsu/", title: "スターバックスに第二新卒で入れるか", desc: "第二新卒の採用区分は記載なし。店舗の正社員は募集停止中・本社の中途4件は実務経験3〜5年以上が目安" },
  { href: "/knowledge/fujisoft-dai2-shinsotsu/", title: "富士ソフトに第二新卒で入れるか", desc: "新卒採用は卒業後3年以内・就業経験なしが条件。キャリア採用189件のうち必須年数1〜2年は29件" },
  { href: "/knowledge/ponycanyon-dai2-shinsotsu/", title: "ポニーキャニオンに第二新卒で入れるか", desc: "新卒採用の既卒は職歴なしが条件。2024年度は第二新卒採用を実施・キャリア採用6件の必須条件" },
  { href: "/knowledge/magazinehouse-dai2-shinsotsu/", title: "マガジンハウスに第二新卒で入れるか", desc: "2028年度の新卒採用は既卒・就業中も応募可。2001年4月2日以降生まれが条件・締切は2027年2月15日" },
  { href: "/knowledge/apple-dai2-shinsotsu/", title: "Appleに第二新卒で入れるか", desc: "日本の求人70件を集計。「第二新卒」の記載は0件・Apple Storeには必須の経験がない職種あり" },
  { href: "/knowledge/microsoft-dai2-shinsotsu/", title: "日本マイクロソフトに第二新卒で入れるか", desc: "新卒採用は就業経験2年未満・学位取得から1年以内が条件。求人51件の必須の経験年数" },
  { href: "/knowledge/tokyo-electron-dai2-shinsotsu/", title: "東京エレクトロンに第二新卒で入れるか", desc: "職歴がある人はキャリア採用。求人96件の必須の経験年数と、専攻だけを条件とする求人" },
  { href: "/knowledge/shueisha-dai2-shinsotsu/", title: "集英社に第二新卒で入れるか", desc: "2028年度定期採用は2002年4月2日以降生まれなら在職中でも応募可。締切・選考日程・採用人数の推移" },
  { href: "/knowledge/uniqlo-dai2-shinsotsu/", title: "ユニクロに第二新卒で入れるか", desc: "新卒採用は卒業後3年以内（目安）が対象の通年採用。グローバルリーダー候補と地域正社員の初任給・入社日" },
  { href: "/knowledge/tenshoku-obosu/", title: "転職の応募数の目安", desc: "中途入社した正社員の応募数は平均9.6件・3件以内で決まった人が58.3%。内定1社あたり4〜6件" },
  { href: "/knowledge/kyuryo-yasusugiru/", title: "給料が安すぎるかを確かめる方法", desc: "月給の下位10%の境目は199,900円。最低賃金の月給換算と年齢・企業規模別の平均" },
  { href: "/knowledge/ajinomoto-white/", title: "味の素の残業時間・有休・離職率", desc: "有休取得率80%・自己都合の離職率1.8%。残業月11.1時間は法定外だけの数値" },
  { href: "/knowledge/jr-east-dai2-shinsotsu/", title: "JR東日本に第二新卒で入れるか", desc: "経験者採用の地域総合職は職務経歴不問。選考の日程・27歳の年収例・競争倍率" },
  { href: "/knowledge/panasonic-dai2-shinsotsu/", title: "パナソニックに第二新卒で入れるか", desc: "新卒採用は既卒者も応募可。キャリア採用529件の必須経験年数の内訳" },
  { href: "/knowledge/smbc-dai2-shinsotsu/", title: "三井住友銀行に第二新卒で入れるか", desc: "就労経験がある人はキャリア採用。2027年5月入行の「第二新卒・ポテンシャル採用」は業界不問・公開求人216件の内訳" },
  { href: "/knowledge/nomura-dai2-shinsotsu/", title: "野村證券に第二新卒で入れるか", desc: "新卒入社3年以内・業界業種不問の第二新卒採用。選考の流れと新卒採用との違い" },
  { href: "/knowledge/kikkoman-dai2-shinsotsu/", title: "キッコーマンに第二新卒で入れるか", desc: "新卒採用は卒業後1年以内で就業経験のない人まで。キャリア採用はビズリーチ経由・中途採用は年21人" },
  { href: "/knowledge/salesforce-dai2-shinsotsu/", title: "セールスフォースに第二新卒で入れるか", desc: "新卒採用の応募条件と、日本の公開求人70件の必須経験年数の集計" },
  { href: "/knowledge/fujitsu-dai2-shinsotsu/", title: "富士通に第二新卒で入れるか", desc: "新卒採用は既卒も「職歴の有無は問いません」。キャリア採用は応募制限なし・求人の必須経験と給与の下限" },
  { href: "/knowledge/marubeni-dai2-shinsotsu/", title: "丸紅に第二新卒で入れるか", desc: "就業経験があればキャリア採用・無ければ既卒でも新卒採用。掲載中の募集10件の必須経験年数" },
  { href: "/knowledge/itochu-dai2-shinsotsu/", title: "伊藤忠商事に第二新卒で入れるか", desc: "新卒採用は正社員の職歴があると対象外。キャリア登録の仕組みと採用人数の推移" },
  { href: "/knowledge/ntt-docomo-business-nenshu/", title: "NTTドコモビジネスの年収", desc: "平均年収は非公表（有価証券報告書の提出なし）。中途採用の募集5件の提示年収500万〜1,500万円・初任給・NTTグループ3社の平均給与" },
  { href: "/knowledge/shigoto-hosareru/", title: "仕事を干されたときに確認すること", desc: "「仕事を与えない」はパワハラ指針の過小な要求の例。受けた人の24.5%・相談先と退職時の雇用保険" },
  { href: "/knowledge/ginkoin-tenshokusaki/", title: "銀行員の転職先", desc: "金融業・保険業から転職した16.3万人の行き先の内訳（同業界19.7%）と銀行業の給与・資格の扱い" },
  { href: "/knowledge/houmon-eigyo-kotsu/", title: "訪問営業のコツ", desc: "特定商取引法で最初に伝える3項目・再勧誘の禁止・書面とクーリング・オフ。訪問販売の相談7.8万件" },
  { href: "/knowledge/mikeiken-eigyo-yametoke/", title: "未経験で営業はやめとけ？", desc: "営業職の有効求人倍率は2.17倍で職業計1.20倍を上回る。営業5職種の年収と残業時間を職種別に比較" },
  { href: "/knowledge/career-consultant-yakunitatanai/", title: "キャリアコンサルタントは役に立たない？", desc: "相談者の89.4%が「役に立った」。社内の相談役がキャリアコンサルタントなのは11.7%（能力開発基本調査）" },
  { href: "/knowledge/yakuzaishi-tenshoku-site-erabikata/", title: "薬剤師の転職サイトの選び方（「選ぶな」と言われるサイトの見分け方）", desc: "許可番号・6か月以内の離職・お祝い金・2年間の転職勧奨禁止・適正事業者認定（薬剤師を含む9社）の5項目" },
  { href: "/knowledge/it-kigyo-miwakekata/", title: "入ってはいけないIT企業の見分け方", desc: "情報通信業の残業・離職率・労災の統計と、偽装請負・多重下請を確認する方法" },
  { href: "/knowledge/mensetsu-tsuyomi-yowami/", title: "面接の強み・弱みの答え方", desc: "回答の組み立て例と、企業が転職者を採用した理由（令和7年 転職者実態調査）" },
  { href: "/knowledge/web-marketing-agent/", title: "Webマーケティングの転職エージェント", desc: "マーケティング職の求人を扱う5社の公開件数・許可番号を公式サイトで確認。企画事務員の年収の目安は約736.8万円" },
  { href: "/knowledge/designer-agent/", title: "デザイナーの転職エージェント", desc: "デザイナー求人を扱う4社の公開件数を公式サイトで確認。デザイナー等の有効求人倍率は0.15倍・年収の目安は約539.6万円" },
  { href: "/knowledge/bengoshi-agent/", title: "弁護士の転職エージェント", desc: "5社の弁護士求人の公開件数・対象・許可番号を公式サイトで確認。企業内弁護士は2026年に3,756人" },
  { href: "/knowledge/it-eigyo-agent/", title: "IT営業の転職エージェント", desc: "営業職の求人を扱う4社の公式情報と、システム営業・ソフトウェア営業の年収の目安（賃金構造基本統計調査）" },
  { href: "/knowledge/jutaku-teate-ranking/", title: "住宅手当の産業別ランキング", desc: "1人平均支給額は月18.7千円。1位は情報通信業の26.3千円。支給企業割合と企業規模別の差も掲載" },
  { href: "/knowledge/hoikushi-igyoshu-tenshoku/", title: "保育士から異業種への転職", desc: "医療・福祉から転職した人の転職先の内訳と、保育士と事務職・営業職などの年収比較を厚生労働省の統計で確認" },
  { href: "/knowledge/7renkin-ihou/", title: "7連勤は違法か", desc: "労働基準法の休日（週1日・4週4日）と週40時間・36協定・割増賃金・連続6日の上限を条文で確認" },
  { href: "/knowledge/bonus-40man-tedori/", title: "ボーナス40万円の手取り", desc: "令和8年分の算出率の表で約28万〜33万円。2025年年末賞与の産業別平均と比較" },
  { href: "/knowledge/ninkatsu-tenshoku/", title: "妊活中の転職で確認すること", desc: "入社1年未満の育休・育児休業給付金の12か月要件と、不妊治療の支援制度がある企業26.5%・くるみんプラス202社" },
  { href: "/knowledge/tedori-gesshu-25man/", title: "手取り25万円の年収", desc: "必要な額面は月約31.5万円・年収約378万円。賞与の月数別の年収と額面30.9万円・31万円の逆転" },
  { href: "/knowledge/tedori-gesshu-26man/", title: "手取り26万円の額面", desc: "必要な額面は月約32.6万円・年収約391.2万円。額面32.9万円と33万円で手取りが逆転" },
  { href: "/knowledge/tedori-gesshu-27man/", title: "手取り27万円の額面", desc: "必要な額面は月約34.1万円・年収約409.2万円。性・年齢別の平均月給と比較" },
  { href: "/knowledge/komuin-yametai/", title: "公務員を辞めたいとき", desc: "自己都合退職9,951人の勤続年数・退職手当の計算・失業者の退職手当・再就職規制" },
  { href: "/knowledge/gesshu-27man-tedori/", title: "月給27万円の手取り", desc: "令和8年の税制で約21.5万円。月給26.9万円より少なくなる理由と産業別の平均月給" },
  { href: "/knowledge/tedori-1800man/", title: "年収1800万円の手取り", desc: "令和8年の税制で約1,187.9万円。健康保険料の上限と所得税率40%になる年収の目安" },
  { href: "/knowledge/tedori-1900man/", title: "年収1900万円の手取り", desc: "令和8年の税制で約1,243.9万円。賞与の割合で変わる手取りの比較" },
  { href: "/knowledge/tedori-1700man/", title: "年収1700万円の手取り", desc: "令和8年の税制で約1,131.9万円。共働きで世帯年収1700万円の場合（850万円ずつで約1,259.2万円）との差も比較" },
  { href: "/knowledge/tedori-240man/", title: "年収240万円の手取り", desc: "令和8年の税制で約195.2万円。年収234万円・252万円で手取りが逆転する境目" },
  { href: "/knowledge/tedori-250man/", title: "年収250万円の手取り", desc: "令和8年の税制で約204.2万円・月約17.0万円。年収252万円（月給21万円）に上がると手取りが年1万円以上減る境目" },
  { href: "/knowledge/tedori-380man/", title: "年収380万円の手取り", desc: "令和8年の税制で約302.2万円。年収372万円・396万円の標準報酬月額の境目" },
  { href: "/knowledge/tedori-420man/", title: "年収420万円の手取り", desc: "令和8年の税制で約331.4万円。月給35万円の境目で年収418.8万円より手取りが少ない" },
  { href: "/knowledge/tedori-480man/", title: "年収480万円の手取り", desc: "令和8年の税制で約376.7万円。基礎控除68万円→104万円で所得税が年2万円減る" },
  { href: "/knowledge/busho-ido-shitai/", title: "部署異動したいとき", desc: "配置転換の裁判例（東亜ペイント事件・令和6年 最高裁）と労働条件通知書の「変更の範囲」・希望の伝え方" },
  { href: "/knowledge/tenshoku-kowai/", title: "転職が怖いとき", desc: "転職後に賃金が増えた人40.5%・減った人29.4%。転職者の満足度54.7%と年齢別の賃金の変化" },
  { href: "/knowledge/jieitai-yametai/", title: "自衛隊を辞めたいとき", desc: "退職の承認（自衛隊法40条）・任期制の任用期間・中途退職者約5,620人・退職手当と雇用保険の扱い" },
  { href: "/knowledge/tenshoku-kaisu-gyokai/", title: "転職回数を気にしない業界", desc: "正社員の入職者に占める転職者の割合と「転職者を優先して採用したい」事業所を産業別に比較" },
  { href: "/knowledge/tenshoku-umakuikanai/", title: "転職がうまくいかないとき", desc: "企業が転職者を採用した理由・賃金決定で考慮する要素・転職者が使った活動方法（令和7年 転職者実態調査）" },
  { href: "/knowledge/nenshu-600man-shokugyo/", title: "年収600万円の職業", desc: "平均年収600万円以上は144職種中27職種。45〜49歳では42職種・20代後半で超える4職種" },
  { href: "/knowledge/nenshu-700man-shokugyo/", title: "年収700万円の職業", desc: "平均年収700万円以上は144職種中12職種。45〜49歳では28職種・年収に占める賞与の割合も比較" },
  { href: "/knowledge/kensetsu-tenshoku/", title: "建設業の転職", desc: "建設・採掘の有効求人倍率5.13倍・平均年収の目安約556万円・離職率8.7%を統計で確認" },
  { href: "/knowledge/shigoto-yamedoki/", title: "仕事の辞めどき", desc: "雇用保険12か月・給付制限1か月・月末退職と社会保険料・1〜4月退職の住民税を条文で確認" },
  { href: "/knowledge/4shu6kyu/", title: "4週6休とは", desc: "年間休日は約78日。1日8時間なら4週176時間で週40時間を超える計算と年間休日の分布" },
  { href: "/knowledge/tedori-360man/", title: "年収360万円の手取り", desc: "令和8年の税制で約287.6万円。給与所得控除の計算式が切り替わる金額と月給31万円の境目" },
  { href: "/knowledge/nenshu-800man-shokugyo/", title: "年収800万円の職業", desc: "平均年収800万円以上は144職種中9職種。45〜49歳では15職種・700万円台の3職種も比較" },
  { href: "/knowledge/tedori-gesshu-20man/", title: "手取り20万円の額面", desc: "必要な額面は月約24.8万円・年収約297.6万円。月給25万円では手取りが20万円を下回る境目" },
  { href: "/knowledge/tedori-gesshu-37man/", title: "手取り37万円の額面", desc: "必要な額面は月約47.4万円・年収約568.8万円。額面45.4万円と45.5万円で手取りが逆転" },
  { href: "/knowledge/tedori-gesshu-55man/", title: "手取り55万円の額面", desc: "必要な額面は月約74.9万円・年収約898.8万円。厚生年金が上限に達した後の区分の境目" },
  { href: "/knowledge/stress-nai-shigoto/", title: "ストレスの少ない仕事", desc: "強いストレスがある人の割合を職種11区分・業種17分類で比較（令和6年 労働安全衛生調査）" },
  { href: "/knowledge/gesshu-36man-tedori/", title: "月収36万円の手取り", desc: "令和8年の税制で約28.4万円。月収36.9万円と37万円の境目と40歳から加わる介護保険料" },
  { href: "/knowledge/gesshu-38man-tedori/", title: "月収38万円の手取り", desc: "令和8年の税制で約30.0万円。標準報酬月額が3万円上がる39.5万円の境目と学歴別の平均月給" },
  { href: "/knowledge/gesshu-23man-tedori/", title: "月給23万円の手取り", desc: "令和8年の税制で約18.4万円。月給22.9万円より少なくなる境目と20代の学歴別の平均月給" },
  { href: "/knowledge/gesshu-16man-tedori/", title: "月給16万円の手取り", desc: "令和8年の税制で約13.2万円。1日8時間勤務なら全都道府県で最低賃金を下回る計算" },
  { href: "/knowledge/tedori-1100man/", title: "年収1100万円の手取り", desc: "令和8年の税制で約792.0万円。年収1,095万円超で配偶者控除が26万円に減る区分" },
  { href: "/knowledge/seiho-lady-nenshu/", title: "生保レディの年収", desc: "保険営業の女性は平均約446万円（令和7年 賃金構造基本統計調査）。男性・企業規模別・女性の他職種と比較" },
  { href: "/knowledge/zangyo-70jikan/", title: "残業70時間は違法か", desc: "36協定の特別条項で月45時間超は年6か月まで。過労死の認定基準・1日あたりの時間・残業代の計算例" },
  { href: "/knowledge/gesshu-22man-tedori/", title: "月給22万円の手取り・社会保険料", desc: "令和8年の税制で手取り約17.8万円・社会保険料は月約3.2万円。20〜24歳の所定内給与が22万円未満の21職種" },
  { href: "/knowledge/gesshu-29man-tedori/", title: "月給29万円の手取り", desc: "令和8年の税制で約23.1万円。月給28.9万円より少なくなる境目と25〜29歳で29万円以上の職種" },
  { href: "/knowledge/tedori-gesshu-35man/", title: "手取り35万円の額面", desc: "必要な額面は月約44.6万円・年収約535.2万円。25〜29歳で月給44.6万円に届くのは3職種" },
  { href: "/knowledge/tedori-gesshu-36man/", title: "手取り36万円の額面", desc: "必要な額面は月約46.2万円・年収約554.4万円。45〜49歳で額面46.2万円に届く22職種" },
  { href: "/knowledge/gaishi-agent/", title: "外資系に強い転職エージェント", desc: "6社の許可番号・創業国・対象層を公式サイトで比較。外資系企業2,808社の業種と母国籍（経済産業省）" },
  { href: "/knowledge/freelance-agent/", title: "ITフリーランスエージェントの比較", desc: "5社の案件数・支払サイト・マージン率の公開状況を公式サイトで比較。フリーランス新法の確認点" },
  { href: "/knowledge/ishi-yametai/", title: "医者を辞めたいときの選択肢", desc: "週60時間以上の勤務医は15.0%（令和7年）。上限規制・病院と診療所の医師数・規模別の年収" },
  { href: "/knowledge/dentsu-dai2-shinsotsu/", title: "電通に第二新卒で入れるか", desc: "オープンポジション（第二新卒採用）は社会人経験2年以上〜4年目相当が対象・モデル年収580〜620万円。新卒採用も30歳未満なら既卒可" },
  { href: "/knowledge/nintendo-dai2-shinsotsu/", title: "任天堂に第二新卒で入れるか", desc: "新卒採用は既卒者・第二新卒も応募可（2025年4月〜2028年3月卒業）。キャリア採用124件は実務経験が必須" },
  { href: "/knowledge/toyota-dai2-shinsotsu/", title: "トヨタに第二新卒で入れるか", desc: "新卒採用は2023年4月〜2027年3月の卒業者が対象。キャリア採用75件の経験年数と中途採用人数（2025年度996人）" },
  { href: "/knowledge/rakuten-dai2-shinsotsu/", title: "楽天に第二新卒で入れるか", desc: "新卒採用は就業経験3年未満も対象・キャリア採用737件中「第二新卒」と書かれた求人14件・TOEIC800点の条件" },
  { href: "/knowledge/ana-dai2-shinsotsu/", title: "ANAに第二新卒で入れるか", desc: "新卒採用は卒業後3年以内でも「他社に就業していない」ことが条件。就業経験ありで応募できるのは自社養成パイロット・キャリア採用比率24.2%" },
  { href: "/knowledge/disco-dai2-shinsotsu/", title: "ディスコに第二新卒で入れるか", desc: "卒業後3年以内なら第二新卒採用（随時選考・4月/10月入社）。キャリア採用136件中「第二新卒歓迎」10件の必須経験" },
  { href: "/knowledge/deloitte-tax-nenshu/", title: "デロイト トーマツ税理士法人の年収", desc: "平均年収・初任給は非公表・中途求人98件にも金額なし。厚労省DBの残業24.5時間と公認会計士・税理士の統計上の年収" },
  { href: "/knowledge/shakai-hoken-nashi-seishain/", title: "社会保険なしの正社員は違法か", desc: "法人は従業員1人でも加入義務・個人事業所は5人未満などで対象外。罰則・加入指導の件数・適用事業所の調べ方" },
  { href: "/knowledge/yasumi-ooi-kyuryo-ii-shigoto/", title: "休みが多くて給料がいい仕事", desc: "年間休日と年収相当を16産業で突き合わせ。情報通信・学術専門・電気ガス・金融の4産業が両方とも上位（厚労省 令和7年）" },
  { href: "/knowledge/shokuba-waruguchi/", title: "職場で悪口が聞こえるときの対処法", desc: "人格否定・集団での無視はパワハラ指針の例。受けた人の36.9%は何もしなかった（厚労省 令和5年度調査）・相談先と記録の残し方" },
  { href: "/knowledge/senryaku-consul-tenshoku/", title: "戦略コンサルへの転職", desc: "BCG・カーニー・ローランド・ベルガーなど7ファームの中途採用の応募資格・実務経験・ケース面接を公式採用ページで比較" },
  { href: "/knowledge/consul-jigyo-kaisha-tenshoku/", title: "コンサルから事業会社への転職", desc: "転職先の業種は製造業が26.3%で最多（転職支援会社の実績）。専門職と企画事務員の年齢別の年収差と、採用側が懸念する点" },
  { href: "/knowledge/cfo-tenshoku/", title: "CFOへの転職", desc: "大企業43社のCFOの経歴を有価証券報告書で集計。20代半ばまでに自社へ入社30社・他社から7社。年収の実績と求められる経験" },
  { href: "/knowledge/kouninkaikeishi-nenshu-3000man/", title: "公認会計士で年収3000万円は可能か", desc: "大手監査法人4法人の社員（パートナー）は1,803人・報酬額は非公表。統計上の平均年収と会計系上場企業の平均給与" },
  { href: "/knowledge/fudosan-fund-tenshoku/", title: "不動産ファンドへの転職", desc: "証券化資産73.4兆円の市場・運用会社に求められる体制・公式求人の年収600万〜1,800万円と歓迎資格" },
  { href: "/knowledge/dai2-shinsotsu-consul/", title: "第二新卒でコンサルに転職できるか", desc: "大手4社の第二新卒の扱いを公式採用ページで比較。社会人経験3年未満〜5年未満と募集状況" },
  { href: "/knowledge/nttdata-dai2-shinsotsu/", title: "NTTデータに第二新卒で入れるか", desc: "社会人経験満1年未満は新卒採用・満1年以上は経験者採用。経験者採用の入社数の推移" },
  { href: "/knowledge/tenshoku-nanenme/", title: "転職は何年目が多いか", desc: "前職の勤務期間は2年以上5年未満が27.4%で最多。年齢別の内訳と新卒1〜3年目の離職率" },
  { href: "/knowledge/shakaijin-2nenme-tenshoku/", title: "社会人2年目の転職", desc: "大卒の10.9%が2年目に離職。就業経験があっても新卒採用に応募できる大手10社と、キャリア採用の必須経験年数" },
  { href: "/knowledge/revenge-tenshoku/", title: "リベンジ転職とは", desc: "新卒で入れなかった企業への再挑戦。大手27社の応募資格と、不合格後の再応募のルールを公式採用ページで確認" },
  { href: "/knowledge/shakaijin-3nenme-tenshoku/", title: "社会人3年目の転職", desc: "大手6社の求人511件で必須経験年数を集計。3年を終えると応募できる求人が増える一方、新卒枠は期限を迎える会社も" },
  { href: "/knowledge/freelance-engineer-yametoke/", title: "フリーランスエンジニアはやめとけと言われる理由", desc: "収入の不安定さ59.0%・取引トラブル37.7%（政府調査）。会社員との保険の違いとフリーランス法" },
  { href: "/knowledge/tenshoku-tekisei-kensa/", title: "転職の適性検査の種類と対策", desc: "中途採用向けSPI３-G・玉手箱・GAB・CAB・TG-WEBの内容と所要時間を公式サイトで比較" },
  { href: "/knowledge/boki1-tenshoku/", title: "簿記1級は転職に有利か", desc: "直近5回の合格率10.5〜21.2%・税理士試験の受験資格・会計事務従事者の年収の目安" },
  { href: "/knowledge/keiri-nenshu-1000man/", title: "経理で年収1000万円は可能か", desc: "経理・財務の求人3,124件の提示年収の内訳と、会計事務従事者の年齢別・企業規模別の年収" },
  { href: "/knowledge/zeirishi-tenshoku-nansai/", title: "税理士の転職は何歳までか", desc: "雇われて働く税理士・会計士の年齢構成と経験年数、税理士試験の年齢別合格率、求人の年齢制限の決まり" },
  { href: "/knowledge/gesshu-37man-tedori/", title: "月収37万円の手取り", desc: "令和8年の税制で約29.1万円。標準報酬月額38万円の下限と平均月給が37万円前後の9職種" },
  { href: "/knowledge/gesshu-20man-tedori/", title: "月給20万円の手取り", desc: "令和8年の税制で約16.2万円。最低賃金を満たす年間休日の下限（東京都は131日）" },
  { href: "/knowledge/gesshu-24man-tedori/", title: "月給24万円の手取り", desc: "令和8年の税制で約19.3万円。月給24.9万円と25万円の境目と25〜29歳の職種別比較" },
  { href: "/knowledge/gesshu-34man-tedori/", title: "月収34万円の手取り", desc: "令和8年の税制で約26.9万円。25〜29歳は134職種中9職種、45〜49歳は137職種中72職種が月34万円以上" },
  { href: "/knowledge/gesshu-55man-tedori/", title: "月収55万円の手取り", desc: "令和8年の税制で約42.3万円。月収54.4万円と54.5万円の境目と45〜49歳で月55万円以上の9職種" },
  { href: "/knowledge/it-consul-yametoke/", title: "ITコンサルはやめとけと言われる理由", desc: "システムコンサルタント・設計者の月の総労働時間184時間・年収約889万円を145職種の平均と比較" },
  { href: "/knowledge/cyberagent-dai2-shinsotsu/", title: "サイバーエージェントに第二新卒で入れるか", desc: "社会人向け新卒採用「Re:Career採用」とキャリア採用の対象・給与・配属を公式採用ページで比較" },
  { href: "/knowledge/shigoto-yametai-30dai/", title: "30代で仕事を辞めたいとき", desc: "強いストレスがある30代は73.3%。ストレスの内容と30代男性が前職を辞めた理由" },
  { href: "/knowledge/dougyo-tasha-tenshoku/", title: "同業他社への転職", desc: "前職と同じ産業への転職は41.8%。産業別の割合と競業避止義務の有効性の判断基準" },
  { href: "/knowledge/gesshu-31man-tedori/", title: "月収31万円の手取り", desc: "令和8年の税制で約24.6万円。月収30.9万円より手取りが少なくなる理由と20〜24歳の職種別比較" },
  { href: "/knowledge/bonus-70man-tedori/", title: "ボーナス70万円の手取り", desc: "令和8年分の算出率の表で約50万〜57万円。前月の給与別の早見表と夏季賞与が70万円を超えた4産業" },
  { href: "/knowledge/bonus-80man-tedori/", title: "ボーナス80万円の手取り", desc: "令和8年分の算出率の表で約57万〜65万円。経団連の大手企業業種別の夏季賞与と国家公務員の冬のボーナス（約78.4万円）との比較" },
  { href: "/knowledge/bonus-90man-tedori/", title: "ボーナス90万円の手取り", desc: "令和8年分の算出率の表で約64万〜73万円。年2回受け取る場合の年収と年間手取りを月給別に試算" },
  { href: "/knowledge/nenshu-400man-shokugyo/", title: "年収400万円台の職業", desc: "平均年収400万〜500万円は144職種中46職種で働く人の約3割。350万〜400万円の24職種と20代後半で届く職種" },
  { href: "/knowledge/nenshu-500man-shokugyo/", title: "年収500万円の職業", desc: "平均年収500万円以上は144職種中58職種。450万〜500万円の17職種と45〜49歳で届く職種" },
  { href: "/knowledge/bonus-100man-tedori/", title: "ボーナス100万円の手取り", desc: "令和8年分の算出率の表で約71万〜82万円。前月の給与別の早見表と2026年夏季賞与の産業別平均" },
  { href: "/knowledge/gesshu-42man-tedori/", title: "月収42万円の手取り", desc: "令和8年の税制で約33.1万円。月収42.5万円で保険料が上がる境目と平均月給が近い5職種" },
  { href: "/knowledge/tedori-200man/", title: "年収200万円の手取り", desc: "令和8年の税制で約164.5万円。令和8年分は所得税が0円になる理由と社会保険料の内訳" },
  { href: "/knowledge/tedori-320man/", title: "年収320万円の手取り", desc: "令和8年の税制で約257.7万円。年収300万円と保険料がほぼ同じ理由と年収324万円の境目" },
  { href: "/knowledge/tedori-1300man/", title: "年収1300万円の手取り", desc: "令和8年の税制で約917.9万円。課税所得が所得税率23%と33%の境目になる年収" },
  { href: "/knowledge/tedori-1400man/", title: "年収1400万円の手取り", desc: "令和8年の税制で約972.0万円。年収1410万円で健康保険の等級が上がり手取りが一時的に減る境目" },
  { href: "/knowledge/tedori-2500man/", title: "年収2500万円の手取り", desc: "令和8年の税制で約1,560.4万円。所得税率40%の区分と基礎控除が減り始める年収約2,545万円" },
  { href: "/knowledge/bonus-50man-tedori/", title: "ボーナス50万円の手取り", desc: "令和8年分の算出率の表で約35万〜41万円。前月の給与別の早見表と夏季賞与が50万円を超えた9産業" },
  { href: "/knowledge/bonus-sukunai/", title: "ボーナスが少ないかを統計で確認", desc: "2026年夏の平均448,765円・支給事業所74.0%。業種別・事業所規模別の差" },
  { href: "/knowledge/keiyakushain-nattehaikenai/", title: "契約社員になる前に確認すること", desc: "正社員以外の月給は年齢が上がっても23万円台。無期転換・雇止め・待遇差のルールを条文で確認" },
  { href: "/knowledge/kangoshi-igai-tenshoku/", title: "看護師から看護師以外への転職", desc: "病院以外で働く看護師は34.3%。就業場所の内訳と事務職・介護職などとの年収比較" },
  { href: "/knowledge/58sai-tenshoku/", title: "58歳の転職", desc: "60歳定年の企業62.2%・55〜59歳の転職で賃金が減った人36.6%・定年を上限とする年齢制限のルール" },
  { href: "/knowledge/josei-nenshu-300man/", title: "年収300万円を超える女性の割合", desc: "令和7年分で50.7%と令和3年分以降で初めて半数超え。正社員444万円・正社員以外179万円の平均給与" },
  { href: "/knowledge/32sai-tenshoku/", title: "32歳の転職", desc: "30〜34歳の転職入職率は男性10.3%・女性13.2%、賃金が増えた人46.1%。転職者の離職理由・活動方法と、年齢上限つき求人のルール" },
  { href: "/knowledge/keisatsukan-tenshoku/", title: "警察官の転職", desc: "警察職の普通退職6,269人・25歳未満が23.5%（全職種8.1%）。退職後の守秘義務・再就職規制・雇用保険の扱い" },
  { href: "/knowledge/shigoto-muitenai/", title: "仕事が向いてないと感じて辞めたいとき", desc: "初職を「仕事が自分に合わない」で辞めた人は21.7%。年齢別の離職理由・無料の適職診断と相談" },
  { href: "/knowledge/hokkaido-heikin-nenshu/", title: "北海道の平均年収", desc: "令和7年 賃金構造基本統計調査から約466.6万円・47都道府県中30位。男女別・年齢別・産業別" },
  { href: "/knowledge/aichi-heikin-nenshu/", title: "愛知県の平均年収", desc: "令和7年 賃金構造基本統計調査から約570.4万円・47都道府県中3位・賞与は全国2位。男女別・年齢別・産業別・製造業の業種別" },
  { href: "/knowledge/gunma-heikin-nenshu/", title: "群馬県の平均年収", desc: "令和7年 賃金構造基本統計調査から約494.5万円・47都道府県中22位・北関東3県で最も低い水準。男女別・年齢別・産業別・製造業の業種別" },
  { href: "/knowledge/saitama-heikin-nenshu/", title: "埼玉県の平均年収", desc: "令和7年 賃金構造基本統計調査から約513.6万円・47都道府県中12位・南関東4都県で最も低い水準。東京都との差は年齢とともに広がる（20〜24歳 91.7%→50〜54歳 69.2%）" },
  { href: "/knowledge/chiba-heikin-nenshu/", title: "千葉県の平均年収", desc: "令和7年 賃金構造基本統計調査から約534.9万円・47都道府県中6位。年齢×企業規模別の差と東京都への通勤・通学者数" },
  { href: "/knowledge/shizuoka-heikin-nenshu/", title: "静岡県の平均年収", desc: "令和7年 賃金構造基本統計調査から約506.2万円・47都道府県中15位。男女別・年齢別・産業別・製造業の業種別" },
  { href: "/knowledge/kumamoto-heikin-nenshu/", title: "熊本県の平均年収", desc: "令和7年 賃金構造基本統計調査から約460.8万円・47都道府県中33位。半導体に関わる製造業の年収と年齢×企業規模別の比較" },
  { href: "/knowledge/kagoshima-heikin-nenshu/", title: "鹿児島県の平均年収", desc: "令和7年 賃金構造基本統計調査から約452.9万円・47都道府県中36位。年齢×企業規模別・産業別・九州沖縄8県の比較" },
  { href: "/knowledge/hyogo-heikin-nenshu/", title: "兵庫県の平均年収", desc: "令和7年 賃金構造基本統計調査から約545.5万円・47都道府県中5位・近畿2府4県で賞与が最も多い。大阪府との年齢別の差・製造業の業種別" },
  { href: "/knowledge/tokushima-heikin-nenshu/", title: "徳島県の平均年収", desc: "令和7年 賃金構造基本統計調査から約471.1万円・47都道府県中29位・四国で2番目。電気機械・電子部品の年収も比較" },
  { href: "/knowledge/hitachi-dai2-shinsotsu/", title: "日立製作所に第二新卒で入れるか", desc: "新卒採用は既卒者も「職歴の有無は問いません」。キャリア採用で第二新卒を歓迎する求人7件の必須条件と採用人数の推移" },
  { href: "/knowledge/ibm-dai2-shinsotsu/", title: "日本IBMに第二新卒で入れるか", desc: "2028年度新卒採用は11職種中10職種で就業経験があっても応募可。職種別の給与490.2万〜700万円と公開求人18件の必須経験年数" },
  { href: "/knowledge/softbank-dai2-shinsotsu/", title: "ソフトバンクに第二新卒で入れるか", desc: "新卒採用は入社時30歳未満なら就業者も対象（2027年度は受付終了）。キャリア採用251件の必須経験年数" },
  { href: "/knowledge/kodansha-dai2-shinsotsu/", title: "講談社に第二新卒で入れるか", desc: "2028年度定期採用は1998年4月2日以降生まれなら就業中でも応募可。選考の段階別の通過率と日程" },
  { href: "/knowledge/kao-dai2-shinsotsu/", title: "花王に第二新卒で入れるか", desc: "2028年度の新卒採用は既卒3年までなら就労の有無を問わず応募可能。職種別のエントリー期間。キャリア採用の比率と入社時の年齢の推移" },
  { href: "/knowledge/fujifilm-dai2-shinsotsu/", title: "富士フイルムに第二新卒で入れるか", desc: "就労経験があると新卒採用は対象外。キャリア採用82件の必須経験年数と、年数の記載がない研究・生産職の求人" },
  { href: "/knowledge/jtb-dai2-shinsotsu/", title: "JTBに第二新卒で入れるか", desc: "「第二新卒求人」は年度終了時に26歳までが対象で営業職2件。キャリア枠との想定年収の違いと中途採用比率" },
  { href: "/knowledge/tedori-280man/", title: "年収280万円の手取り", desc: "令和8年の税制で約225.0万円。年収276万円で手取りが減る境目と、令和8年8月改定の基本手当日額による失業手当の目安" },
  { href: "/knowledge/tedori-950man/", title: "年収950万円の手取り", desc: "令和8年の税制で約694.4万円。所得税率23%に上がる年収と、総務省の計算式によるふるさと納税の控除上限の目安" },
  { href: "/knowledge/gesshu-17man-tedori/", title: "月給17万円の手取り", desc: "令和8年の税制で約14.0万円・所得税0円。月給17.5万円で手取りが減る境目と、厚生年金に40年加入した場合の年金額の目安" },
  { href: "/knowledge/gesshu-14man-tedori/", title: "月給14万円の手取り", desc: "令和8年の税制で約11.7万円・所得税0円。月給13.8万円・14.6万円で手取りが減る境目と、休業したときの傷病手当金・出産手当金の額" },
  { href: "/knowledge/tedori-24man-hitorigurashi/", title: "手取り24万円の一人暮らし", desc: "単身・34歳以下の会社員の平均支出なら月約6.1万円が残る。21大都市の1人世帯の平均家賃別に残る金額と、必要な額面（月30.1万円）" },
  { href: "/knowledge/olc-dai2-shinsotsu/", title: "オリエンタルランドに第二新卒で入れるか", desc: "新卒採用は2024年4月1日以降に卒業した既卒者も就業経験ありで応募可。キャリア採用15件の必須の経験年数と、スーパーバイザーの社会人経験2年以上" },
  { href: "/knowledge/jal-dai2-shinsotsu/", title: "JALに第二新卒で入れるか", desc: "業務企画職の新卒採用は既卒可だが「正社員としての就業経験のない方」が条件。キャリア採用20部門の状況、職種別の中途採用比率、ANAとの違い" },
  { href: "/knowledge/zangyo-shitakunai/", title: "残業したくないのはわがままか", desc: "初めての会社を辞めた理由の1位は労働時間・休日の条件（28.5%）。36協定と就業規則がある場合の残業義務（最高裁判決）と転職で確かめる点" },
  { href: "/knowledge/tedori-gesshu-23man/", title: "手取り23万円の年収", desc: "必要な額面は月約28.7万円・年収約344.4万円。勤続年数別の平均賃金で計算した手取りと額面28.9万円・29万円の逆転" },
  { href: "/knowledge/keyence-dai2-shinsotsu/", title: "キーエンスに第二新卒で入れるか", desc: "新卒採用の応募資格は卒業見込みの方で既卒者の扱いは記載なし。キャリア採用35件のうち職務経験を必須としない2件の条件と想定年収" },
  { href: "/knowledge/mensetsu-shitsumon-kotaekata/", title: "面接でよく聞かれる質問と答え方", desc: "労働局が挙げる13の質問ごとの答え方の要点、中途採用で重視される点、企業が尋ねてはいけない14事項と令和6年度の指摘854件" },
  { href: "/knowledge/gesshu-70man-tedori/", title: "月収70万円の手取り", desc: "令和8年の税制で約51.9万円。月収69.5万円・73万円で手取りが減る境目と、令和8年8月改定の上限で頭打ちになる失業手当（30〜44歳は1日8,270円）" },
  { href: "/knowledge/dena-dai2-shinsotsu/", title: "DeNAに第二新卒で入れるか", desc: "新卒採用は「卒業年次、就業経験期間による制約はございません」。キャリア採用67件の必須経験年数（3年以上33件）と新卒の標準年収600万円〜" },
  { href: "/knowledge/mitsubishi-estate-dai2-shinsotsu/", title: "三菱地所に第二新卒で入れるか", desc: "新卒採用は就業経験のある既卒者が対象外。キャリア採用は総合職・デジタル専任職が就業経験3年以上、業務職が4年以上。公開求人9件と新卒・中途の採用人数" },
  { href: "/knowledge/ajinomoto-dai2-shinsotsu/", title: "味の素に第二新卒で入れるか", desc: "新卒採用は既卒者も「就労経験の有無は問いません」。キャリア採用17件の必須経験と想定年収、キャリア採用比率40.5%（2025年度）" },
  { href: "/knowledge/kddi-dai2-shinsotsu/", title: "KDDIに第二新卒で入れるか", desc: "新卒採用は「既卒者も応募可。就業経験は問わない」。キャリア採用114件中71件が必須の経験年数あり・30歳未満の中途採用は52人（2025年度）" },
  { href: "/knowledge/shorai-sei-shigoto-ranking/", title: "将来性のある仕事ランキング", desc: "国勢調査で就業者が増えた職業トップ20（ソフトウェア作成者+49.8%）、JILPTの2040年推計、職業別の有効求人倍率" },
  { href: "/knowledge/jutaku-eigyo-yametoke/", title: "住宅営業はやめとけと言われる理由", desc: "持家の新設着工は10年で29.0%減。不動産セールス員を含む営業職の年収、大手ハウスメーカー3社の平均年間給与、離職率" },
  { href: "/knowledge/houmu-agent/", title: "法務の転職エージェント", desc: "法務の求人を扱う6社の公開求人数と許可番号を公式サイトで比較。法務部門の56.7%が中途採用を方針に（経営法友会 第12次調査）" },
  { href: "/knowledge/bizhou-kentei-tenshoku/", title: "ビジネス実務法務検定と転職", desc: "2級受験者のうち法務部門は14.4%、事務・営業が38.9%。受験者の職種・業種・年齢と試験回別の合格率を東京商工会議所の公表データで整理" },
  { href: "/knowledge/zeirishi-kamoku-goukaku-tenshoku/", title: "税理士の科目合格と転職", desc: "大手税理士法人の求人98件のうち34件が科目合格者を応募資格に記載、目安は2科目以上。令和8年度の年齢別・科目別の合格者数も掲載" },
  { href: "/knowledge/sogo-shosha-tenshoku-muzukashii/", title: "総合商社への転職の難しさ", desc: "6社のキャリア採用は2025年度に合計240人で2年前より34.2%減。会社別の人数の推移と応募条件を公式の資料で整理" },
  { href: "/knowledge/kekkon-tenshoku-timing/", title: "結婚と転職のタイミング", desc: "有給休暇は入社6か月、育児休業は1年未満の除外、失業給付は転居による特例の有無で比較。結婚前後の就業継続は79.8%" },
  { href: "/knowledge/12jikan-roudou/", title: "12時間労働は当たり前か", desc: "実働12時間は1日4時間の残業で、月20日なら80時間。違法になる場合と残業代の計算例を労働基準法で確認" },
  { href: "/knowledge/tedori-28man-seikatsu/", title: "手取り28万円の生活", desc: "単身は平均の支出で月約10万円が残り、2人世帯は約3.7万円の不足。世帯人数別の費目と家賃、必要な額面を試算" },
  { href: "/knowledge/bengoshi-tenshokusaki/", title: "弁護士の転職先", desc: "企業内弁護士は2026年6月に3,756人で登録弁護士の7.8%。採用の多い企業20社・業種・任期付公務員276人の省庁別内訳" },
  { href: "/knowledge/taxi-mensetsu-ochiru/", title: "タクシーの面接に落ちる理由", desc: "乗務に必要な第二種免許・視力・運転経歴と、会社が台帳に記録する事項。自動車運転の仕事は紹介2.4件につき1件が就職" },
  { href: "/knowledge/joushi-atari-ga-tsuyoi/", title: "上司の当たりが強いと感じるとき", desc: "指導とパワハラの境目を厚生労働省の指針の例で確認。パワハラの行為者は上司が65.7%、記録と相談の順番" },
  { href: "/knowledge/keiri-keiken-asai-tenshoku/", title: "経理の経験が浅い人の転職", desc: "会計事務の31.9%は経験5年未満。経験年数別・年齢別の給与と求人倍率0.53倍、職務経歴書で伝える内容" },
  { href: "/knowledge/highclass-tenshoku-muzukashii/", title: "ハイクラス転職は難しい？", desc: "管理職の就職は紹介9.7件につき1件、欠員率は0.7%。年収800万円超の割合と年代別の賃金の増減" },
  { href: "/knowledge/keiri-kara-eigyo-tenshoku/", title: "経理から営業への転職", desc: "有効求人倍率は会計事務0.53倍・営業2.17倍。経理を続けた場合と営業を始めた場合の月給を年齢別に比較" },
  { href: "/knowledge/soumu-agent/", title: "総務の転職エージェント", desc: "総務の公開求人数をマイナビ転職エージェント・リクルートエージェント・MS Agentの公式サイトで確認。一般事務の有効求人倍率0.29倍、総合事務員の年収は約541万円" },
  { href: "/knowledge/eigyo-agent/", title: "営業職の転職エージェント", desc: "マイナビ転職エージェントの営業職の公開求人39,690件を工業製品・不動産・IT営業など11分野で集計。営業職の有効求人倍率2.17倍、分野別の年収も掲載" },
  { href: "/knowledge/kouhou-agent/", title: "広報の転職エージェント", desc: "マイナビ転職エージェントの広報の公開求人382件を集計。広報専任は39.8%、年収の中央値は下限450万円・上限700万円" },
  { href: "/knowledge/keiei-kikaku-agent/", title: "経営企画の転職エージェント", desc: "経営企画の公開求人1,262件を年収・兼務する職種・勤務地で集計。約半数が年収の下限600万円以上、企画職の年齢別の年収も掲載" },
  { href: "/knowledge/sharoushi-agent/", title: "社労士の転職エージェント", desc: "社労士の求人数を4つの検索条件で比較。社労士事務所の公開求人118件の年収の中央値は下限400万円・上限611.5万円、第58回試験の合格率9.3%" },
  { href: "/knowledge/toushi-ginkou-agent/", title: "投資銀行の転職エージェント", desc: "投資銀行系業務の公開求人447件を募集企業の種類で集計。47.4%が国内の銀行・信託、外資系企業の条件は1.3%、年収上限の中央値1,100万円" },
  { href: "/knowledge/pe-fund-agent/", title: "PEファンドの転職エージェント", desc: "バイアウトファンドの求人228件を投資担当・管理部門・投資先企業に分類。投資担当は52.6%、年収の中央値は下限1,000万円・上限1,500万円" },
  { href: "/knowledge/infra-engineer-agent/", title: "インフラエンジニアの転職サイト・転職エージェント", desc: "インフラエンジニアの公開求人8,352件を職種・年収・働き方で集計。年収の中央値は下限500万円・上限800万円、在宅勤務の制度は73.4%" },
  { href: "/knowledge/venture-agent/", title: "ベンチャー企業の転職エージェント", desc: "「IPOをめざすベンチャー企業」の公開求人2,965件を職種・年収・条件で集計。年収の中央値は下限500万円・上限800万円、東京都が65.9%" },
  { href: "/knowledge/chiba-agent/", title: "千葉の転職エージェント", desc: "千葉県の公開求人4,616件を市・年収・職種で集計。年収の中央値は下限400万円・上限640万円、千葉市が37.2%、勤務地が東京都などから始まる求人が24.9%" },
  { href: "/knowledge/hiroshima-agent/", title: "広島の転職エージェント", desc: "広島県の公開求人3,600件を市・年収・職種で集計。年収の中央値は下限400万円・上限630万円、広島市が62.0%、勤務地限定が48.2%" },
  { href: "/knowledge/tochigi-agent/", title: "栃木の転職エージェント", desc: "栃木県の公開求人2,361件を市町・年収・職種で集計。機械・電気の設計・開発系が22.4%、宇都宮市39.4%・芳賀町20.5%、年収の中央値は下限400万円・上限644万円" },
  { href: "/knowledge/unsou-gaisha-miwakekata/", title: "入ってはいけない運送会社の見分け方", desc: "行政処分の検索方法、Gマークの認定状況、拘束時間の基準。監督指導を受けたトラック事業場の80.8%で法令違反（令和7年）" },
  { href: "/knowledge/shagai-torishimariyaku-matching/", title: "社外取締役のマッチング", desc: "上場会社の独立社外取締役は1社平均3.3人で約1.2万席。1名以下の会社364社の市場別内訳と、会社法の要件・選ばれる流れ" },
  { href: "/knowledge/tenshoku-shinai-hougaii-gyokai/", title: "転職しないほうがいい業界", desc: "転職先の15業界で前職より賃金が増えた人・減った人の割合を集計。教育・学習支援業など3業界で減少が増加を上回る" },
  { href: "/knowledge/tenshoku-nenshu-agaru/", title: "転職で年収は上がるのか", desc: "雇用動向調査 令和7年で賃金が増加した転職者は40.8%・減少31.0%。年齢別・令和2年からの推移・正社員/正社員以外の違い" },
  { href: "/knowledge/nenshu-ageru-houhou/", title: "年収を上げる方法", desc: "昇給・資格手当・昇進・転職・副業の5つを公的統計で比較。令和8年の昇給は平均月13,926円" },
  { href: "/knowledge/josei-hatarakiyasui-ranking/", title: "女性が働きやすい会社ランキング", desc: "厚労省データベースから5条件を満たす19社を集計。女性管理職比率トップ20と業種別の中央値" },
  { href: "/knowledge/yuryo-kigyo-list/", title: "優良企業リスト", desc: "プラチナくるみんとプラチナえるぼしの両方に認定された56社を、月平均残業時間つきで一覧" },
  { href: "/knowledge/kinzoku-nensu-ranking/", title: "平均勤続年数ランキング", desc: "厚労省データベースの登録値から、企業規模別に正社員の平均勤続年数を集計" },
  { href: "/knowledge/gyokai-nenshu-ranking/", title: "年収が高い業界ランキング", desc: "賃金構造基本統計調査の90業種を平均年収の順に掲載" },
  { href: "/knowledge/venture-shushoku/", title: "ベンチャー企業に就職する前に確かめたいこと", desc: "公的な定義は制度ごとに異なる。企業規模別の年収の目安・年間休日・退職給付制度・大卒3年以内離職率を厚生労働省の統計で比較" },
  { href: "/knowledge/tedori-550man/", title: "年収550万円の手取り", desc: "令和8年の税制で約428.5万円。年収546万円で社会保険料の区分が上がり、550万円は545.9万円より手取りが少ない" },
  { href: "/knowledge/gesshu-25man-tedori/", title: "月給25万円の手取り", desc: "令和8年の税制で約20.0万円。月給24.9万円より手取りが少ない理由と学歴別の初任給の手取り" },
  { href: "/knowledge/gesshu-75man-tedori/", title: "月収75万円の手取り", desc: "令和8年の税制で約55.1万円。月収70.9万円で基礎控除が下がる・賞与込みで年収900万円以上の職種" },
  { href: "/knowledge/annual-holidays-130/", title: "年間休日130日の水準", desc: "厚労省調査で130日以上の企業は2.0%。2027年の土日祝120日＋10日・企業規模別の割合と年間労働時間" },
  { href: "/knowledge/yamagata-heikin-nenshu/", title: "山形県の平均年収", desc: "令和7年 賃金構造基本統計調査から約423.8万円・47都道府県中44位・有効求人倍率は東北6県で最高。男女別・年齢別・産業別" },
  { href: "/knowledge/nagano-heikin-nenshu/", title: "長野県の平均年収", desc: "令和7年 賃金構造基本統計調査から約491.7万円・47都道府県中23位。隣接8県との比較・製造業の業種別・男女別・年齢別" },
  { href: "/knowledge/niigata-heikin-nenshu/", title: "新潟県の平均年収", desc: "令和7年 賃金構造基本統計調査から約462.7万円・47都道府県中31位。隣接5県・北陸4県との比較・製造業の業種別・男女別・年齢別" },
];

const compares = [
  { href: "/compare/agent-vs-site/", title: "エージェント vs 転職サイト", desc: "12項目で違いを比較します。向いているのはどちらか" },
  { href: "/compare/recruit-vs-doda/", title: "リクルート vs doda", desc: "2大エージェントを10項目で比較" },
  { href: "/compare/mynavi-vs-recruit/", title: "マイナビ vs リクルート", desc: "20代の定番2社を比較" },
  { href: "/compare/salary-up/", title: "年収アップ実績の比較", desc: "各社が公表する年収アップ率・アップ額を定義・対象期間つきで一覧にしました" },
];

export default function KnowledgeHub() {
  return (
    <>
      <Breadcrumb items={[{ name: "活用ガイド一覧" }]} />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-warm-gray rounded-2xl p-6 sm:p-8 mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight mb-3">
            転職エージェント活用ガイド一覧
          </h1>

          <div className="rounded-xl overflow-hidden my-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/column-img/ts-knowledge.jpg" alt="転職の情報収集をイメージした静物" className="w-full h-auto" />
          </div>
          <p className="text-text-secondary leading-relaxed">
            転職活動の期間は、おおむね3ヶ月が目安です。
            dodaの調査では活動開始から内定までの平均が約{DODA.avgMonths}ヶ月、
            厚生労働省の実態調査でも転職した人の{MHLW.under6mPct}%が6ヶ月未満で決めています。
            また、その3ヶ月のなかで<strong>つまずきやすい段階はある程度決まっています</strong>。
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {[
              { v: `約${DODA.avgMonths}ヶ月`, l: "活動開始から内定まで" },
              { v: `${DODA.avgApplications}社`, l: "転職成功者の平均応募社数" },
              { v: `約${DODA.docPassPct}%`, l: "書類選考の通過率" },
              { v: `${DODA.appsPerOffer}社`, l: "内定1社に必要な応募数" },
            ].map((x) => (
              <div key={x.l} className="glass-card p-4 text-center">
                <p className="text-lg font-extrabold text-teal">{x.v}</p>
                <p className="text-[11px] text-text-muted mt-1 leading-relaxed">{x.l}</p>
              </div>
            ))}
          </div>
          <p className="text-text-secondary leading-relaxed">
            書類選考の通過率が3割程度で、1社の内定に{DODA.appsPerOffer}社前後の応募が必要だとすると、
            時間がかかるのは面接ではなく<strong>応募を積み上げる段階</strong>です。
            そして応募が積み上がらない原因は、多くの場合
            <strong>①希望を言語化できていない ②書類を使い回している ③求人の母数が足りない</strong>の3つです。
            以下のガイドは、この3つの課題に順に対処できるよう構成しています。
          </p>
          <p className="text-xs text-text-muted mt-3">
            出典：{DODA.source}／{MHLW.source}（いずれも{STATS_CONFIRMED_AT}に当サイトで確認）。
          </p>
        </div>

        <h2 className="section-title">活用ガイド</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {guides.map((g) => (
            <Link key={g.href} href={g.href} className="card-hover p-5 block">
              <h3 className="font-bold text-navy mb-1">{g.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{g.desc}</p>
            </Link>
          ))}
        </div>

        <h2 className="section-title">年収・労働条件のデータ</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {dataGuides.map((g) => (
            <Link key={g.href} href={g.href} className="card-hover p-5 block">
              <h3 className="font-bold text-navy mb-1">{g.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{g.desc}</p>
            </Link>
          ))}
        </div>

        <h2 className="section-title">サービス比較記事</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {compares.map((g) => (
            <Link key={g.href} href={g.href} className="card-hover p-5 block">
              <h3 className="font-bold text-navy mb-1">{g.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{g.desc}</p>
            </Link>
          ))}
        </div>

        <div className="bg-teal/5 rounded-2xl border border-teal/15 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-extrabold text-navy text-lg mb-1">よくある質問</h2>
            <p className="text-sm text-text-secondary">費用・複数登録・断られた場合など、転職エージェントの疑問に回答しています。</p>
          </div>
          <Link href="/faq/" className="btn-primary text-sm px-6 py-3 whitespace-nowrap">FAQを見る</Link>
        </div>
      </div>
    </>
  );
}
