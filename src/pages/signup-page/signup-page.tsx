import { SignUpForm } from "./signup-form";

export const SignUpPage = () => {
  return (
    <div className="flex gap-10 p-4 h-screen">
      {/*Picture section */}
      <section className="relative h-full shrink-0">
        <img
          className="rounded-xl h-full w-auto"
          src="/assets/images/illustration-authentication.svg"
          alt=""
        />
        <div className="flex flex-col gap-5 absolute bottom-10 left-8 max-w-100">
          <h1 className="text-white text-[32px] leading-[1.2] font-bold">
            Keep track of your money and save for your future
          </h1>
          <p className="text-[14px] text-white font-normal leading-normal">
            Personal finance app puts you in control of your spendings. Track
            transactions, set budgets, and add to savings pots easily.
          </p>
        </div>
        <img
          className="absolute left-8 top-8"
          src="/assets/images/logo-large.svg"
          alt="finance"
        />
      </section>

      {/* Login form section */}
      {<SignUpForm />}
    </div>
  );
};
