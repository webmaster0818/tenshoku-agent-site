// 賞与がある場合の手取り試算（月給と賞与を分けて社会保険料を計算する）
// 前提は take-home.ts と同じ（東京都・協会けんぽ・独身で扶養なし・一般の事業・40歳未満）
// 標準賞与額：1,000円未満切り捨て。健康保険は年度累計573万円、厚生年金は1か月150万円が上限（日本年金機構）
import { RATES, basicDeduction, incomeTaxRaw, residentBasicDeduction, salaryDeduction, standardMonthly } from "@/data/take-home";

export const BONUS_SOURCE = {
  label: "日本年金機構「従業員に賞与を支給したときの手続き」（標準賞与額の上限）",
  url: "https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20141203.html",
};

export type BonusTakeHome = {
  monthly: number; bonus: number; annual: number;
  socialMonthly: number; socialBonus: number; social: number;
  incomeTax: number; residentTax: number; net: number; rate: number; payNet: number;
};

// monthly：額面月給、bonus：年間の賞与総額、times：賞与の支給回数（均等に支給）
export function calcWithBonus(monthly: number, bonus: number, times = 2): BonusTakeHome {
  const annual = monthly * 12 + bonus;
  const hRate = RATES.health / 2 + RATES.childSupport / 2;
  const grade = standardMonthly(monthly);
  const socialMonthly =
    Math.round(grade * hRate) + Math.round(Math.min(grade, RATES.pensionCap) * (RATES.pension / 2)) + Math.round(monthly * RATES.employment);
  let healthLeft = 5730000;
  let socialBonus = 0;
  for (let i = 0; i < times && bonus > 0; i++) {
    const std = Math.floor(bonus / times / 1000) * 1000;
    const h = Math.min(std, healthLeft);
    healthLeft -= h;
    socialBonus += Math.round(h * hRate) + Math.round(Math.min(std, 1500000) * (RATES.pension / 2)) + Math.round((bonus / times) * RATES.employment);
  }
  const social = socialMonthly * 12 + socialBonus;
  const income = annual - salaryDeduction(annual);
  const taxable = Math.max(0, Math.floor((income - social - basicDeduction(income)) / 1000) * 1000);
  const incomeTax = Math.floor((incomeTaxRaw(taxable) * 1.021) / 100) * 100;
  const rTaxable = Math.max(0, Math.floor((income - social - residentBasicDeduction(income)) / 1000) * 1000);
  const adjust = income <= 25000000 ? 2500 : 0;
  const residentTax = Math.max(0, Math.floor((rTaxable * 0.1 - adjust) / 100) * 100) + 5000;
  const net = annual - social - incomeTax - residentTax;
  // 毎月の手取り：所得税は年額を支給額の割合で月給分に割り振り、住民税は12等分
  const payNet = monthly - socialMonthly - (incomeTax * ((monthly * 12) / annual)) / 12 - residentTax / 12;
  return { monthly, bonus, annual, socialMonthly, socialBonus, social, incomeTax, residentTax, net, rate: net / annual, payNet };
}

// 毎月の手取りが target 以上になる最小の額面月給（1,000円刻み）。months：賞与の年間支給月数
export function monthlyForNet(target: number, months: number): BonusTakeHome {
  for (let m = target; m < target * 2; m += 1000) {
    const r = calcWithBonus(m, m * months);
    if (r.payNet >= target) return r;
  }
  throw new Error("not found");
}
