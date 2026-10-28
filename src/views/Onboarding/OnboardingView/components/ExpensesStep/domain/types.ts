export enum ETrackMode {
  know = 'know',
  observe = 'observe',
}

export enum EExpenseCategory {
  housing = 'housing',           // Жильё (аренда/ипотека)
  utilities = 'utilities',       // Коммунальные платежи
  groceries = 'groceries',       // Продукты
  transport = 'transport',       // Транспорт (бензин/проезд)
  communication = 'communication', // Связь и интернет
  subscriptions = 'subscriptions', // Подписки
}

export type TPresetExpense = {
  category: EExpenseCategory;
  amount: number;
  isRequired: boolean;
};

export type TExpensesStepEmits = {
  (event: 'update:trackMode', value: ETrackMode): void;
  (event: 'update:presetExpenses', value: TPresetExpense[]): void;
};

export type TExpensesStepProps = {
  trackMode: ETrackMode;
  presetExpenses: TPresetExpense[];
};
