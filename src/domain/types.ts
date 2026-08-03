export interface DebtItem { id:string; accountType:string; capital:number; interest:number; }
export interface SimulationInput { items:DebtItem[] }
export interface PlanSimulation {
  planId:string; planName:string; installments:number; originalCapital:number; originalInterest:number;
  originalDebt:number; interestDiscountRate:number; interestDiscountAmount:number; remainingInterest:number;
  financingCharge:number; finalAmount:number; installmentAmount:number; installmentValues:number[];
  totalSavings:number; savingsPercentage:number;
}
export interface DebtDraft { id:string; accountType:string; capital:string; interest:string }
