export type TIncome = {
  income: number | null;
  isRaiseExpected: boolean;
  whichMonth: string;
  newIncome: number | null;
};

export type TIncomeStepProps = {
  income: TIncome;
};

export type TIncomeStepEmits = {
  (event: 'update:income', value: TIncome): void;
};
