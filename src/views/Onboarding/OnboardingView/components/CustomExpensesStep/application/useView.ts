import { uniqueId } from "lodash";
import {
  TCustomExpense,
  TCustomExpensesStepEmits,
  TCustomExpensesStepProps,
} from "../domain/types.ts";

export const useView = (props: TCustomExpensesStepProps, emit: TCustomExpensesStepEmits) => {
  const createCustomExpense = (): TCustomExpense => ({
    id: uniqueId('custom-expense-'),
    label: '',
    value: 0,
  });

  const findCustomExpense = (id: string) => props.customExpenses.find((customExpense) => customExpense.id === id);

  const updateCustomExpense = (id: string, patch: Partial<TCustomExpense>) => props.customExpenses.map((customExpense) => customExpense.id === id
    ? { ...customExpense, ...patch }
    : customExpense,
  );

  const handleCustomExpenseStepAdd = (): void => {
    emit('update:customExpenses', [...props.customExpenses, createCustomExpense()]);
  };

  const handleCustomExpenseStepDelete = (id: string): void => {
    emit('update:customExpenses', props.customExpenses.filter((customExpense) => customExpense.id !== id));
  };

  const handleExpenseLabelChange = (expenseLabel: string | undefined, id: string): void => {
    emit('update:customExpenses', updateCustomExpense(id, { label: expenseLabel || '' }));
  };

  const handleExpenseValueChange = (expenseValue: number, id: string): void => {
    emit('update:customExpenses', updateCustomExpense(id, { value: expenseValue }));
  };

  const getCustomExpenseLabel = (id: string) => findCustomExpense(id)?.label;

  const getCustomExpenseValue = (id: string) => findCustomExpense(id)?.value;

  return {
    handleCustomExpenseStepAdd,
    handleCustomExpenseStepDelete,
    handleExpenseLabelChange,
    handleExpenseValueChange,
    getCustomExpenseLabel,
    getCustomExpenseValue,
  };
};
