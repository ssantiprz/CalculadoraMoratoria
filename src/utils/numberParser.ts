export function parseLocalizedNumber(raw:string): number {
  const value=raw.trim().replace(/\s/g,'');
  if (!value || !/^\d[\d.,]*$/.test(value)) return Number.NaN;
  const lastComma=value.lastIndexOf(','), lastDot=value.lastIndexOf('.');
  let normalized:string;
  if(lastComma>=0 && lastDot>=0){ const decimal=lastComma>lastDot?',':'.'; normalized=value.replace(decimal==='.'?/,/g:/\./g,'').replace(decimal,'.'); }
  else if(lastComma>=0){ const parts=value.split(','); normalized=parts.length===2 && parts[1].length<=2?`${parts[0].replace(/\./g,'')}.${parts[1]}`:value.replace(/,/g,''); }
  else if(lastDot>=0){ const parts=value.split('.'); normalized=parts.length===2 && parts[1].length<=2?value:value.replace(/\./g,''); }
  else normalized=value;
  const result=Number(normalized); return Number.isFinite(result)?result:Number.NaN;
}
