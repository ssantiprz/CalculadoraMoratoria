import { useMemo, useState } from 'react';
import { MORATORIA_CONFIG } from '../config/moratoriaConfig';
import { calculatePlan } from '../domain/calculations';
import type { DebtDraft, DebtItem } from '../domain/types';
import { parseLocalizedNumber } from '../utils/numberParser';
const newDraft=():DebtDraft=>({id:crypto.randomUUID(),accountType:'Tasa por Servicio a la Propiedad',capital:'',interest:''});
export function useMoratoriaSimulator(){
 const [drafts,setDrafts]=useState<DebtDraft[]>([newDraft()]); const [errors,setErrors]=useState<Record<string,string>>({}); const [calculated,setCalculated]=useState(false);
 const [installments,setInstallments]=useState<Record<string,number>>(()=>Object.fromEntries(MORATORIA_CONFIG.planes.map(p=>[p.id,p.cuotasMaximas])));
 const parsed=useMemo(()=>drafts.map(d=>({...d,capitalValue:parseLocalizedNumber(d.capital),interestValue:parseLocalizedNumber(d.interest)})),[drafts]);
 const items:DebtItem[]=parsed.map(d=>({id:d.id,accountType:d.accountType,capital:d.capitalValue,interest:d.interestValue}));
 const validate=()=>{const next:Record<string,string>={};parsed.forEach(d=>{if(!d.capital.trim())next[`${d.id}.capital`]='Ingresá el capital adeudado.';else if(!Number.isFinite(d.capitalValue)||d.capitalValue<=0)next[`${d.id}.capital`]='El capital debe ser un importe mayor que cero.';if(!d.interest.trim())next[`${d.id}.interest`]='Ingresá los intereses (pueden ser cero).';else if(!Number.isFinite(d.interestValue)||d.interestValue<0)next[`${d.id}.interest`]='Los intereses deben ser un importe igual o mayor que cero.'});setErrors(next);return !Object.keys(next).length};
 const calculate=()=>{if(validate())setCalculated(true)};
 const update=(id:string,key:keyof Pick<DebtDraft,'accountType'|'capital'|'interest'>,value:string)=>{setDrafts(ds=>ds.map(d=>d.id===id?{...d,[key]:value}:d));setCalculated(false);setErrors(e=>{const n={...e};delete n[`${id}.${key}`];return n})};
 const add=()=>{if(drafts.length>=MORATORIA_CONFIG.maximoConceptos){setErrors(e=>({...e,form:`No se pueden agregar más de ${MORATORIA_CONFIG.maximoConceptos} conceptos.`}));return}setDrafts(ds=>[...ds,newDraft()])};
 const remove=(id:string)=>{if(drafts.length>1)setDrafts(ds=>ds.filter(d=>d.id!==id));setCalculated(false)};
 const clear=()=>{setDrafts([newDraft()]);setErrors({});setCalculated(false)};
 const results=calculated?MORATORIA_CONFIG.planes.map(p=>calculatePlan(items,p,installments[p.id])):[];
 return {drafts,errors,calculated,items,results,installments,update,add,remove,clear,calculate,setInstallment:(id:string,n:number)=>setInstallments(s=>({...s,[id]:n}))};
}
