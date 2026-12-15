import { DefaultButton } from "../../shared/components/buttons/default-button/default-button";
import { DefaultModal } from "../../shared/components/modals/default-modal";
import { WarningModal } from "../../shared/components/modals/warning-modal";
import { PagesHeader } from "../../shared/components/pages-header";

import { PotsCard } from "./components/pots-card";
import { NewPotsForm } from "./components/pots-form/pots-form";
import { PotsMoneyForm } from "./components/pots-money-form/pots-money-form";
import { usePotsPage } from "./hooks";

export const PotsPage = () => {
  const {
    formMode,
    selectedPot,
    isOpen,
    potsData,
    warningModal,
    handleDelete,
    setSelectedId,
    openModal,
  } = usePotsPage();

  const renderModal = () => {
    if (formMode === "edit" || formMode === "new") {
      return <NewPotsForm selectedPot={selectedPot} />;
    }

    return <PotsMoneyForm selectedPot={selectedPot} />;
  };

  return (
    <>
      <div className="flex justify-between items-center">
        <PagesHeader title="Pots" />
        <DefaultButton variant="secondary" onClick={() => openModal("new")}>
          + Add New Pot
        </DefaultButton>

        {isOpen && <DefaultModal>{renderModal()}</DefaultModal>}
      </div>

      {/* Pots cards */}

      {potsData.length === 0 ? (
        <div className="w-full h-full flex justify-center mt-30">
          <span className="text-black">
            There are no pots yet. Create the first one
          </span>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-6">
          {potsData.map((pot) => (
            <PotsCard
              key={pot.pot_id}
              title={pot.name}
              total={pot.total}
              theme={pot.theme}
              target={pot.target}
              setId={() => {
                setSelectedId(pot.pot_id);
              }}
            />
          ))}
        </div>
      )}

      {warningModal && (
        <WarningModal
          description="Are you sure you want to delete this pot? This action cannot be reversed, and all the data inside it will be removed forever."
          title="Delete 'Savings'?"
          action={handleDelete}
        />
      )}
    </>
  );
};
