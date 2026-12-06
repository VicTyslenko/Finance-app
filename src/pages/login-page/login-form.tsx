import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link } from "react-router";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";

import { useUserLogin } from "../../entities/users/hooks";
import { ApiError } from "../../shared/client";
import { DefaultButton } from "../../shared/components/buttons/default-button/default-button";
import { DefaultInput } from "../../shared/components/form/default-input";
import { ERROR_CLASS, LABEL_BASE } from "../data";

import { loginValidationSchema, type LoginValues } from "./validation";

export const LoginForm = () => {
  const { register, formState, handleSubmit } = useForm({
    defaultValues: { email: "", password: "" },
    resolver: zodResolver(loginValidationSchema),
  });

  const navigate = useNavigate();

  const { mutateAsync: loginUser } = useUserLogin();

  const { errors } = formState;

  const onSubmit = async (values: LoginValues) => {
    try {
      await loginUser(values);
      navigate("/");
      toast.success("User logged in successfully!");
    } catch (error) {
      toast.error(
        error instanceof ApiError ? error?.message : "Something went wrong.",
      );
    }
  };
  return (
    <section className="w-full bg-inherit flex items-center justify-center">
      {/* Form wrapp */}
      <div className="rounded-lg bg-white p-8 min-w-140 shadow">
        <h1 className="text-black text-2xl font-bold mb-6">Login</h1>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <label htmlFor="email" className={`${LABEL_BASE}`}>
              Email
            </label>
            <DefaultInput id="email" {...register("email")} />
            {errors.email && (
              <div className={ERROR_CLASS}>{errors.email?.message}</div>
            )}
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="password" className={`${LABEL_BASE}`}>
              Password
            </label>
            <DefaultInput
              id="password"
              withIcon
              {...register("password")}
              autoComplete="current-password"
            />
            {errors.password && (
              <div className={ERROR_CLASS}>{errors.password?.message}</div>
            )}
          </div>
          <DefaultButton type="submit" customClass="mt-4" variant="secondary">
            Login
          </DefaultButton>
        </form>
        <div className="flex items-center gap-2 justify-center mt-4">
          <p className="text-[#696868] text-[14px] font-medium">
            Need to create an account?
          </p>
          <Link
            className="text-[#201F24] text-[14px] font-bold underline cursor-pointer"
            to="/sign-up"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </section>
  );
};
