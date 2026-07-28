export interface MoratoriaPlan {
  id: string; nombre: string; cuotasMinimas: number; cuotasMaximas: number;
  descuentoIntereses: number; recargoFinanciacion: number; destacado?: boolean; descripcion: string;
}

// Único punto de edición de reglas. Los planes financiados permanecen en 0
// hasta que la ordenanza defina otros descuentos o recargos.
export const MORATORIA_CONFIG = {
  nombre: 'Moratoria Municipal', maximoCuotas: 18, maximoConceptos: 20,
  planes: [
    { id:'contado', nombre:'Pago contado', cuotasMinimas:1, cuotasMaximas:1, descuentoIntereses:.8, recargoFinanciacion:0, destacado:true, descripcion:'Reducción del 80% de los recargos e intereses.' },
    { id:'hasta-3', nombre:'Hasta 3 cuotas', cuotasMinimas:2, cuotasMaximas:3, descuentoIntereses:0, recargoFinanciacion:0, descripcion:'Plan de hasta tres cuotas sin interés de financiación.' },
    { id:'de-4-a-6', nombre:'De 4 a 6 cuotas', cuotasMinimas:4, cuotasMaximas:6, descuentoIntereses:0, recargoFinanciacion:0, descripcion:'Condiciones configurables según la ordenanza.' },
    { id:'de-7-a-12', nombre:'De 7 a 12 cuotas', cuotasMinimas:7, cuotasMaximas:12, descuentoIntereses:0, recargoFinanciacion:0, descripcion:'Condiciones configurables según la ordenanza.' },
    { id:'de-13-a-18', nombre:'De 13 a 18 cuotas', cuotasMinimas:13, cuotasMaximas:18, descuentoIntereses:0, recargoFinanciacion:0, descripcion:'Condiciones configurables según la ordenanza.' }
  ] satisfies MoratoriaPlan[]
} as const;

export const ACCOUNT_TYPES = ['Tasa por Servicio a la Propiedad','Servicio de Agua','Automotores','Otro concepto'] as const;
