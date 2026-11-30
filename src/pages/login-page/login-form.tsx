import { DefaultButton } from "../../shared/components/buttons/default-button/default-button";
import { DefaultInput } from "../../shared/components/form/default-input";

const LABEL_BASE = "text-[12px] text-[#696868] font-bold";
export const LoginForm = () => {
  return (
    <section className="w-full bg-inherit flex items-center justify-center">
      {/* Form wrapp */}
      <div className="rounded-lg bg-white p-8 min-w-140 shadow">
        <h1 className="text-black text-2xl font-bold mb-6">Login</h1>
        <form className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <label htmlFor="email" className={`${LABEL_BASE}`}>
              Email
            </label>
            <DefaultInput id="email" />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="password" className={`${LABEL_BASE}`}>
              Password
            </label>
            <DefaultInput id="password" withIcon />
          </div>
          <DefaultButton type="submit" customClass="mt-4" variant="secondary">
            Login
          </DefaultButton>
        </form>
        <div className="flex items-center gap-2 justify-center mt-4">
          <p className="text-[#696868] text-[14px] font-medium">
            Need to create an account?
          </p>
          <button
            type="button"
            className="text-[#201F24] text-[14px] font-bold underline cursor-pointer"
          >
            Sign Up
          </button>
        </div>
      </div>
    </section>
  );
};
