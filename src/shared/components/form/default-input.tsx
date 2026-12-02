import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  withIcon?: boolean;
  iconAction?: () => void;
}
export const DefaultInput = ({
  withIcon,
  iconAction,
  ...props
}: InputProps) => {
  return (
    <div className="border bg-transparent rounded-md shadow-md relative">
      <input
        type="text"
        className="w-full p-2 h-full outline-none placeholder:text-sm text-gray-600 text-sm"
        {...props}
      />
      {withIcon && (
        <button
          type="button"
          onClick={iconAction}
          className="absolute right-3 bottom-3.5 cursor-pointer"
        >
          <img
            src="/assets/images/icon-show-password.svg"
            alt="show password"
          />
        </button>
      )}
    </div>
  );
};
