import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link } from "react-router";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";

import { useCreateUser } from "../../entities/users/hooks";
import { ApiError } from "../../shared/client";
import { DefaultButton } from "../../shared/components/buttons/default-button/default-button";
import { DefaultInput } from "../../shared/components/form/default-input";
import { ERROR_CLASS, LABEL_BASE } from "../data";

import { signupValidation, type SignUpValues } from "./signupValidation";

export const SignUpForm = () => {
  const { register, formState, handleSubmit } = useForm<SignUpValues>({
    defaultValues: { name: "", email: "", password: "" },
    resolver: zodResolver(signupValidation),
  });

  const navigate = useNavigate();

  const { mutateAsync: createUser, error } = useCreateUser();
  const { errors } = formState;

  const onSubmit = async (values: SignUpValues) => {
    try {
      await createUser(values);
      navigate("/");
      toast.success("User created successfully!");
    } catch (error) {
      toast.error(
        error instanceof ApiError ? error.message : "Somethin went wrong",
      );
    }
  };

  return (
    <section className="w-full bg-inherit flex items-center justify-center">
      {/* Form wrapp */}
      <div className="rounded-lg bg-white p-8 min-w-140 shadow">
        <h1 className="text-black text-2xl font-bold mb-6">Sign Up</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <label htmlFor="name" className={`${LABEL_BASE}`}>
              Name
            </label>
            <DefaultInput id="name" {...register("name")} />
            {errors.name && (
              <div className={ERROR_CLASS}>{errors.name?.message}</div>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="email" className={`${LABEL_BASE}`}>
              Email
            </label>
            <DefaultInput id="email" {...register("email")} />
            {errors.email && (
              <p className={ERROR_CLASS}>{errors.email?.message}</p>
            )}
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="password" className={`${LABEL_BASE}`}>
              Create Password
            </label>
            <DefaultInput id="password" withIcon {...register("password")} />
            {errors.password && (
              <p className={ERROR_CLASS}>{errors.password?.message}</p>
            )}
          </div>
          <DefaultButton type="submit" customClass="mt-4" variant="secondary">
            Create Account
          </DefaultButton>
        </form>
        <div className="flex items-center gap-2 justify-center mt-4">
          <p className="text-[#696868] text-[14px] font-medium">
            Already have an account?
          </p>
          <Link
            className="text-[#201F24] text-[14px] font-bold underline cursor-pointer"
            to="/login"
          >
            Login
          </Link>
        </div>
        {error?.message && (
          <p className="text-red-500 text-sm flex justify-center mt-4">
            {error.message}
          </p>
        )}
      </div>
    </section>
  );
};
