import {
  TIncome,
  TIncomeStepEmits,
  TIncomeStepProps
} from "@/views/Onboarding/OnboardingView/components/IncomeStep/domain/types.ts";

export const useView = (props: TIncomeStepProps, emit: TIncomeStepEmits) => {
  const updateIncome = (patch: Partial<TIncome>) => {
    emit('update:income', { ...props.income, ...patch });
  };

  const handleIncomeChange = (value: number | null): void => {
    updateIncome({ income: value });
  };

  const handleRaiseToggle = (value: boolean): void => {
    updateIncome({ isRaiseExpected: value });
  };

  const handleWhichMonthChange = (value: string | undefined): void => {
    updateIncome({ whichMonth: value || '' });
  };

  const handleNewIncomeChange = (value: number | null): void => {
    updateIncome({ newIncome: value });
  };

  return {
    updateIncome,
    handleIncomeChange,
    handleRaiseToggle,
    handleWhichMonthChange,
    handleNewIncomeChange,
  }
};
