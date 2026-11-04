import { reactive } from "vue";
import { ETrackMode, TPresetExpense } from "@/views/Onboarding/OnboardingView/components/ExpensesStep/domain/types.ts";
import { TCustomExpense } from "@/views/Onboarding/OnboardingView/components/CustomExpensesStep/domain/types.ts";
import { TDebts } from "@/views/Onboarding/OnboardingView/components/DebtsStep/domain/types.ts";
import { TIncome } from "@/views/Onboarding/OnboardingView/components/IncomeStep/domain/types.ts";

export const useOnboardingForm = () => {
  const formData = reactive({
    goals: [] as string[],
    income: {
      income: null,
      isRaiseExpected: false,
      whichMonth: '',
      newIncome: null
    } as TIncome,
    // raise: null as { month: string; amount: number } | null,
    trackMode: ETrackMode.know,
    presetExpenses: [] as TPresetExpense[],
    customExpenses: [] as TCustomExpense[],
    debts: [] as TDebts[],
    leftover: null as number | null,
  });

  return {
    formData,
  }
};
