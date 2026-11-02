import { reactive } from "vue";
import { ETrackMode, TPresetExpense } from "@/views/Onboarding/OnboardingView/components/ExpensesStep/domain/types.ts";
import { TCustomExpense } from "@/views/Onboarding/OnboardingView/components/CustomExpensesStep/domain/types.ts";

export const useOnboardingForm = () => {
  const formData = reactive({
    goals: [] as string[],
    // income: 0,
    // raise: null as { month: string; amount: number } | null,
    trackMode: ETrackMode.know,
    presetExpenses: [] as TPresetExpense[],
    customExpenses: [] as TCustomExpense[],
    // debts: [] as { name: string; total: number; monthlyPayment: number }[],
    // leftover: 0,
  });

  return {
    formData,
  }
};
