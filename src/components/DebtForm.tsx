import type { ReturnTypeSimulator } from './shared'; import { DebtItemRow } from './DebtItemRow';
export function DebtForm({sim,date}:{sim:ReturnTypeSimulator;date:string}){return <section className="panel form-panel no-print"><div className="section-title"><div><span className="eyebrow">PASO 1</span><h2>Cargá tus obligaciones</h2><p>Podés combinar hasta 20 conceptos en una misma simulación.</p></div><div className="date"><span>Fecha de simulación</span><strong>{date}</strong></div></div>
 <div className="debt-list">{sim.drafts.map((d,i)=><DebtItemRow key={d.id} item={d} index={i} errors={sim.errors} canRemove={sim.drafts.length>1} onUpdate={(k,v)=>sim.update(d.id,k,v)} onRemove={()=>sim.remove(d.id)}/>)}</div>
 {sim.errors.form&&<p className="error form-error">{sim.errors.form}</p>}
 <button className="add" type="button" onClick={sim.add}>＋ Agregar otra deuda</button>
 <div className="form-actions"><button className="primary" type="button" onClick={sim.calculate}>Calcular alternativas <span>→</span></button><button className="secondary" type="button" onClick={sim.clear}>Limpiar simulación</button></div>
 </section>}
