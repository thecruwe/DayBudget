import { computed, onMounted } from "vue";
import tt from "@/i18n/utils/translateText.ts";
import {
  EExpenseCategory,
  ETrackMode,
  TExpensesStepEmits,
  TExpensesStepProps,
  TPresetExpense,
} from "../domain/types.ts";

export const useView = (props: TExpensesStepProps, emit: TExpensesStepEmits) => {
  const tabsConfig = computed(() => [
    {
      label: tt('onboardingView.expensesStep.know'),
      value: ETrackMode.know,
    },
    {
      label: tt('onboardingView.expensesStep.observe'),
      value: ETrackMode.observe,
    }
  ]);

  const presetCategories = computed(() => [
    {
      value: EExpenseCategory.housing,
      label: tt('onboardingView.expensesStep.categories.housing'),
      defaultRequired: true,
    },
    {
      value: EExpenseCategory.utilities,
      label: tt('onboardingView.expensesStep.categories.utilities'),
      defaultRequired: true,
    },
    {
      value: EExpenseCategory.groceries,
      label: tt('onboardingView.expensesStep.categories.groceries'),
      defaultRequired: true,
    },
    {
      value: EExpenseCategory.transport,
      label: tt('onboardingView.expensesStep.categories.transport'),
      defaultRequired: true,
    },
    {
      value: EExpenseCategory.communication,
      label: tt('onboardingView.expensesStep.categories.communication'),
      defaultRequired: true,
    },
    {
      value: EExpenseCategory.subscriptions,
      label: tt('onboardingView.expensesStep.categories.subscriptions'),
      defaultRequired: false,
    },
  ]);

  const isKnowMode = computed(() => props.trackMode === ETrackMode.know);

  const isTrackModeSelected = (mode: ETrackMode) => props.trackMode === mode;

  const findPresetExpense = (category: EExpenseCategory) => props.presetExpenses.find((presetExpense) => presetExpense.category === category);

  const updatePresetExpense = (category: EExpenseCategory, patch: Partial<TPresetExpense>) => props.presetExpenses.map((presetExpense) => presetExpense.category === category
    ? { ...presetExpense, ...patch }
    : presetExpense,
  );

  const isCategoryRequired = (category: EExpenseCategory) => findPresetExpense(category)?.isRequired ?? false;

  const getCategoryAmount = (category: EExpenseCategory) => findPresetExpense(category)?.amount ?? 0;

  const handleTrackModeClick = (mode: ETrackMode): void => {
    emit('update:trackMode', mode);
  };

  const handleRequiredToggle = (category: EExpenseCategory): void => {
    emit('update:presetExpenses', updatePresetExpense(category, { isRequired: !isCategoryRequired(category) }));
  };

  const handleAmountChange = (amount: number | null, category: EExpenseCategory): void => {
    emit('update:presetExpenses', updatePresetExpense(category, { amount: amount ?? 0 }));
  };

  onMounted(() => {
    if (!props.presetExpenses.length) {
      emit('update:presetExpenses', presetCategories.value.map((presetCategory) => ({
        category: presetCategory.value,
        amount: 0,
        isRequired: presetCategory.defaultRequired,
      })));
    }
  });

  return {
    tabsConfig,
    presetCategories,
    isKnowMode,

    isTrackModeSelected,
    isCategoryRequired,
    getCategoryAmount,
    handleTrackModeClick,
    handleRequiredToggle,
    handleAmountChange,
  }
};
