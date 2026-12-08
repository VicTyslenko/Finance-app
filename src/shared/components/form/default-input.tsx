import { useState, type InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  withIcon?: boolean;
}
export const DefaultInput = ({
  withIcon,
  type = "text",
  ...props
}: InputProps) => {
  const [showPassword, setShowPassword] = useState(false);

  const inputType = withIcon ? (showPassword ? "text" : "password") : type;

  return (
    <div className="border bg-transparent rounded-md shadow-md">
      <div className="flex items-center">
        <input
          type={inputType}
          className="w-full p-2 h-full outline-none placeholder:text-sm text-gray-600 text-sm"
          {...props}
        />
        {withIcon && (
          <button
            className="cursor-pointer p-3 hover:bg-gray-100 rounded-full"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            type="button"
          >
            <img
              src="/assets/images/icon-show-password.svg"
              alt="show password"
            />
          </button>
        )}
      </div>
    </div>
  );
};
