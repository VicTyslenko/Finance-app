export const DropdownItem = ({
  text,
  onSelect,
  isSelected,
  color,
}: {
  text: string;
  onSelect: (value: string) => void;
  isSelected: boolean;
  color?: string;
}) => {
  return (
    <div
      className={`text-sm ${isSelected ? "text-black" : "text-gray-500"} border-b hover:bg-gray-300 rounded-md last:border-b-0 border-b-gray-200 p-1.5 cursor-pointer`}
    >
      <button
        type="button"
        onClick={() => onSelect(text)}
        className="flex items-center justify-items-end w-full cursor-pointer gap-2"
      >
        {color ? (
          <>
            <span
              className={`w-3 h-3 rounded-full`}
              style={{ backgroundColor: color }}
            />
            {text}
          </>
        ) : (
          text
        )}
      </button>
    </div>
  );
};
