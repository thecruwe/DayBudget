import {
  TDebts,
  TDebtsStepEmits,
  TDebtsStepProps
} from "@/views/Onboarding/OnboardingView/components/DebtsStep/domain/types.ts";
import { uniqueId } from "lodash";

export const useView = (props: TDebtsStepProps, emit: TDebtsStepEmits) => {
  const createDebt = (): TDebts => ({
    id: uniqueId('debt-'),
    name: '',
    total: 0,
    monthlyPayment: 0,
  });

  const findDebts = (id: string) => props.debts.find((debt) => debt.id === id);

  const updateDebt = (id: string, patch: Partial<TDebts>) => props.debts.map((debt) => debt.id === id
    ? { ...debt, ...patch }
    : debt,
  );

  const handleDebtAdd = (): void => {
    emit('update:debts', [...props.debts, createDebt()]);
  };

  const handleDebtDelete = (id: string): void => {
    emit('update:debts', props.debts.filter((debt: TDebts) => debt.id !== id));
  };

  const getDebtName = (id: string) => findDebts(id)?.name;

  const getDebtTotalAmount = (id: string) => findDebts(id)?.total;

  const getDebtMonthlyPayment = (id: string) => findDebts(id)?.monthlyPayment;

  const handleDebtNameChange = (debtName: string | undefined, id: string): void => {
    emit('update:debts', updateDebt(id, { name: debtName || '' }));
  };

  const handleDebtTotalAmountChange = (debtTotalAmount: number | null, id: string): void => {
    emit('update:debts', updateDebt(id, { total: debtTotalAmount || 0 }));
  };

  const handleDebtMonthlyPaymentChange = (debtMonthlyPayment: number | null, id: string): void => {
    emit('update:debts', updateDebt(id, { monthlyPayment: debtMonthlyPayment || 0 }));
  };

  return {
    getDebtName,
    getDebtTotalAmount,
    getDebtMonthlyPayment,
    handleDebtAdd,
    handleDebtDelete,
    handleDebtNameChange,
    handleDebtTotalAmountChange,
    handleDebtMonthlyPaymentChange,
  }
};
