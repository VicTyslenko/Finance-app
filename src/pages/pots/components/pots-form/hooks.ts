import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

import { useCreatePot, useUpdatePot } from "../../../../entities/pots/hooks";
import type { PotResponse } from "../../../../entities/pots/models";
import { useGetUser } from "../../../../entities/users/hooks";
import { useModalStore } from "../../../../shared/components/modals/modals-store";

import { DEFAULT_POT_THEME, defaultPotsValues, potThemes } from "./data";
import { validationPotSchema, type PotsValidationBody } from "./validation";

export const usePotsForm = ({
  selectedPot,
}: {
  selectedPot: PotResponse | null;
}) => {
  const { data: currentUser } = useGetUser();

  const mode = useModalStore((state) => state.formMode);

  const pickedValues: PotsValidationBody = {
    name: selectedPot?.name ?? "",
    target: selectedPot?.target ?? 1,
    theme: selectedPot?.theme ?? "",
  };

  const { handleSubmit, register, setValue, watch, formState } =
    useForm<PotsValidationBody>({
      defaultValues: mode === "new" ? defaultPotsValues : pickedValues,
      resolver: zodResolver(validationPotSchema),
    });

  const { errors } = formState;

  console.log(errors);
  const { mutate: createPot } = useCreatePot();
  const { mutate: updatePot } = useUpdatePot();

  const closeModal = useModalStore((state) => state.closeModal);

  const theme = watch("theme") || DEFAULT_POT_THEME.name;

  const currentColor =
    potThemes.find((p) => p.name === theme)?.value ?? DEFAULT_POT_THEME.value;

  const onSubmit = (values: PotsValidationBody) => {
    if (!currentUser) return;

    if (mode === "new") {
      createPot(
        { user_id: currentUser.user_id, body: values },
        {
          onSuccess: () => {
            toast.success("Pot created!");
            closeModal();
          },
        },
      );
    }
    if (mode === "edit" && selectedPot) {
      updatePot(
        {
          user_id: currentUser.user_id,
          pot_id: selectedPot.pot_id,
          body: values,
        },
        {
          onSuccess: () => {
            toast.success("Pot updated!");
            closeModal();
          },
        },
      );
    }
  };

  return {
    mode,
    closeModal,
    handleSubmit,
    onSubmit,
    register,
    errors,
    currentColor,
    setValue,
    theme,
    potThemes,
  };
};
