import { useState } from "react";

import { toast } from "react-toastify";

import { useDeletePot, useGetPots } from "../../entities/pots/hooks";
import { useGetUser } from "../../entities/users/hooks";
import {
  useModalStore,
  useWarnModalStore,
} from "../../shared/components/modals/modals-store";

export const usePotsPage = () => {
  const openModal = useModalStore((state) => state.openModal);
  const isOpen = useModalStore((state) => state.isOpen);
  const formMode = useModalStore((state) => state.formMode);
  const warningModal = useWarnModalStore((state) => state.isOpen);
  const closeWarnModal = useWarnModalStore((state) => state.closeWarnModal);

  const { data: currentUser } = useGetUser();

  const [selectedId, setSelectedId] = useState<number | null>(null);

  const { data: potsData = [] } = useGetPots();
  const currentPot = potsData.find((p) => p.pot_id === selectedId) ?? null;

  const { mutate: deletePot } = useDeletePot();

  const handleDelete = () => {
    if (!selectedId) return;
    const potName = currentPot?.name;

    deletePot(
      { user_id: currentUser?.user_id, pot_id: selectedId },
      {
        onSuccess: () => {
          toast.success(`Pot ${potName} deleted successfully`);
        },
      },
    );
    closeWarnModal();
  };

  const selectedPot = potsData.find((p) => p.pot_id === selectedId) ?? null;

  return {
    formMode,
    selectedPot,
    isOpen,
    potsData,
    warningModal,
    handleDelete,
    setSelectedId,
    openModal,
  };
};
