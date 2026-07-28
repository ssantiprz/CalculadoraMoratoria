import { describe,expect,it } from 'vitest';
import { MORATORIA_CONFIG } from '../config/moratoriaConfig';
import { calculatePlan,totalDebts,validatePlan } from './calculations';
const contado=MORATORIA_CONFIG.planes[0];
const item=(capital:number,interest:number,id='1')=>({id,accountType:'Otro',capital,interest});
describe('motor de moratoria',()=>{
 it('calcula pago contado con 80% de reducción',()=>{const r=calculatePlan([item(100000,50000)],contado,1);expect(r.interestDiscountAmount).toBe(40000);expect(r.remainingInterest).toBe(10000);expect(r.finalAmount).toBe(110000);expect(r.totalSavings).toBe(40000)});
 it('admite intereses en cero',()=>{const r=calculatePlan([item(100000,0)],contado,1);expect(r.originalDebt).toBe(100000);expect(r.finalAmount).toBe(100000);expect(r.totalSavings).toBe(0)});
 it('suma varias deudas',()=>expect(totalDebts([item(100,20),item(50,10,'2')])).toEqual({capital:150,interest:30}));
 it('ajusta la última cuota',()=>{const r=calculatePlan([item(100,0)],MORATORIA_CONFIG.planes[1],3);expect(r.installmentValues.reduce((a,b)=>a+b,0)).toBe(r.finalAmount);expect(r.installmentValues).toEqual([33.33,33.33,33.34])});
 it('rechaza más de 18 cuotas',()=>expect(()=>validatePlan({...MORATORIA_CONFIG.planes[4],cuotasMaximas:19},19)).toThrow());
});
