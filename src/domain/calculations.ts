import type { MoratoriaPlan } from '../config/moratoriaConfig';
import { MORATORIA_CONFIG } from '../config/moratoriaConfig';
import type { DebtItem, PlanSimulation } from './types';
import { roundMoney } from '../utils/rounding';

export function validatePlan(plan:MoratoriaPlan, installments:number):void {
  if(plan.cuotasMinimas<1 || plan.cuotasMaximas<plan.cuotasMinimas || plan.cuotasMaximas>MORATORIA_CONFIG.maximoCuotas || installments<plan.cuotasMinimas || installments>plan.cuotasMaximas || plan.descuentoIntereses<0 || plan.descuentoIntereses>1 || plan.recargoFinanciacion<0) throw new Error('La regla de moratoria o la cantidad de cuotas no es válida.');
}
export function totalDebts(items:DebtItem[]){ return items.reduce((t,i)=>({capital:roundMoney(t.capital+i.capital),interest:roundMoney(t.interest+i.interest)}),{capital:0,interest:0}); }
export function calculatePlan(items:DebtItem[],plan:MoratoriaPlan,installments:number):PlanSimulation {
  validatePlan(plan,installments); const {capital,interest}=totalDebts(items); const originalDebt=roundMoney(capital+interest);
  const discount=roundMoney(interest*plan.descuentoIntereses), remaining=roundMoney(interest-discount), subtotal=roundMoney(capital+remaining);
  const financing=roundMoney(subtotal*plan.recargoFinanciacion), finalAmount=roundMoney(subtotal+financing), base=roundMoney(finalAmount/installments);
  const installmentValues=Array.from({length:installments},(_,i)=>i===installments-1?roundMoney(finalAmount-base*(installments-1)):base);
  const savings=roundMoney(originalDebt-finalAmount);
  return {planId:plan.id,planName:plan.nombre,installments,originalCapital:capital,originalInterest:interest,originalDebt,interestDiscountRate:plan.descuentoIntereses,interestDiscountAmount:discount,remainingInterest:remaining,financingCharge:financing,finalAmount,installmentAmount:base,installmentValues,totalSavings:savings,savingsPercentage:originalDebt?roundMoney(savings/originalDebt*100):0};
}
