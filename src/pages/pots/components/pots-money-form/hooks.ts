import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

import { usePotDeposit, usePotWithdraw } from "../../../../entities/pots/hooks";
import type { PotResponse } from "../../../../entities/pots/models";
import { useModalStore } from "../../../../shared/components/modals/modals-store";
import { parseErrorMessage } from "../../../../shared/lib/parse-error-message";

import { potsValidationSchema, type DepositBody } from "./validation";

export const usePotsMoneyForm = ({
  selectedPot,
}: {
  selectedPot: PotResponse | null;
}) => {
  const target = selectedPot?.target || 1;
  const total = selectedPot?.total || 0;

  const progress = (total * 100) / target;

  const { handleSubmit, register, watch, formState, setError } =
    useForm<DepositBody>({
      defaultValues: { amount: 1 },
      resolver: zodResolver(potsValidationSchema),
    });

  const { errors } = formState;
  // Mutation functions from Tanstack
  const { mutate: setPotDeposit } = usePotDeposit();
  const { mutate: potWithdraw } = usePotWithdraw();

  const closeModal = useModalStore((state) => state.closeModal);
  const mode = useModalStore((state) => state.formMode);

  const initialAmount = selectedPot?.total ?? 0;
  const inputValue = watch("amount") || 0;

  //   Display the amount when user typing
  const resultAmount = (): number => {
    let result = 0;
    if (mode === "add money") {
      result = initialAmount + inputValue;
    }
    if (mode === "withdraw") {
      result = initialAmount - inputValue;
    }
    return result;
  };

  //   Submit form function
  const onSubmit = async (values: DepositBody) => {
    if (!selectedPot) return;

    if (mode === "add money") {
      if (inputValue > target || resultAmount() > target) {
        setError("amount", { message: "You reached the target" });
        return;
      } else {
        setPotDeposit(
          {
            pot_id: selectedPot?.pot_id,
            amount: values.amount,
          },
          {
            onSuccess: () => {
              toast.success(`Pot ${selectedPot.name} deposit is set.`);
              closeModal();
            },
            onError: (err) =>
              setError("amount", { message: parseErrorMessage(err) }),
          },
        );
      }
    } else if (mode === "withdraw") {
      if (resultAmount() < 0) {
        setError("amount", {
          message: "You can't withdraw more than this pot holds.",
        });
        return;
      }
      potWithdraw(
        {
          pot_id: selectedPot.pot_id,
          body: { amount: values.amount },
        },
        {
          onSuccess: () => {
            toast.success(`Pot ${selectedPot.name} has withdrawn.`);
            closeModal();
          },
          onError: (err) =>
            setError("amount", { message: parseErrorMessage(err) }),
        },
      );
    }
  };

  // Styles constants
  const headerText =
    mode === "add money" ? "Add to ‘Savings’" : "Withdraw from ‘Savings’";
  const progressTheme = mode === "add money" ? "green" : "brown";

  return {
    onSubmit,
    resultAmount,
    headerText,
    progressTheme,
    handleSubmit,
    register,
    closeModal,
    mode,
    errors,
    progress,
  };
};
