export type TCustomExpense = {
  id: string;
  label: string;
  value: number;
};

export type TCustomExpensesStepProps = {
  customExpenses: TCustomExpense[];
};

export type TCustomExpensesStepEmits = {
  (event: 'update:customExpenses', value: TCustomExpense[]): void;
};
