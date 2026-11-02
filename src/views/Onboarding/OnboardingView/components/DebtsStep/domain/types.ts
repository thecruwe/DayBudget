
export type TDebts = {
  id: string;
  name: string;
  total: number;
  monthlyPayment: number;
};

export type TDebtsStepProps = {
  debts: TDebts[];
};

export type TDebtsStepEmits = {
  (event: 'update:debts', value: TDebts[]): void;
};

