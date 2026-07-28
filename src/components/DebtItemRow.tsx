import { ACCOUNT_TYPES } from '../config/moratoriaConfig'; import type { DebtDraft } from '../domain/types'; import { formatCurrency } from '../utils/currency'; import { parseLocalizedNumber } from '../utils/numberParser';
export function DebtItemRow({item,index,errors,canRemove,onUpdate,onRemove}:{item:DebtDraft;index:number;errors:Record<string,string>;canRemove:boolean;onUpdate:(key:'accountType'|'capital'|'interest',v:string)=>void;onRemove:()=>void}){
 const subtotal=[item.capital,item.interest].map(parseLocalizedNumber).reduce((a,b)=>a+(Number.isFinite(b)?b:0),0);
 return <div className="debt-row">
  <div className="row-heading"><strong>Concepto {index+1}</strong>{canRemove&&<button type="button" className="remove" onClick={onRemove} aria-label={`Eliminar concepto ${index+1}`}>Eliminar</button>}</div>
  <label>Tipo de cuenta<select value={item.accountType} onChange={e=>onUpdate('accountType',e.target.value)}>{ACCOUNT_TYPES.map(x=><option key={x}>{x}</option>)}</select></label>
  <label>Capital adeudado<div className="money-input"><span>$</span><input inputMode="decimal" placeholder="0,00" value={item.capital} onChange={e=>onUpdate('capital',e.target.value)} aria-invalid={!!errors[`${item.id}.capital`]}/></div>{errors[`${item.id}.capital`]&&<small className="error">{errors[`${item.id}.capital`]}</small>}</label>
  <label>Recargos o intereses<div className="money-input"><span>$</span><input inputMode="decimal" placeholder="0,00" value={item.interest} onChange={e=>onUpdate('interest',e.target.value)} aria-invalid={!!errors[`${item.id}.interest`]}/></div>{errors[`${item.id}.interest`]&&<small className="error">{errors[`${item.id}.interest`]}</small>}</label>
  <div className="subtotal"><span>Subtotal</span><strong>{formatCurrency(subtotal)}</strong></div>
 </div>
}
