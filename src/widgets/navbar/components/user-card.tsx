import { useEffect, useState, useRef } from "react";

import { useUserLogout } from "../../../entities/users/hooks";

import { SignOutImage } from "./signout-image";

type UserCardProps = {
  minimized: boolean;
};
export const UserCard = ({ minimized }: UserCardProps) => {
  const [expand, setExpand] = useState(false);

  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const { logout } = useUserLogout();

  useEffect(() => {
    if (!expand) return;

    const handler = (event: MouseEvent) => {
      if (triggerRef.current?.contains(event.target as Node)) return;
      setExpand(false);
    };

    document.addEventListener("click", handler);

    return () => document.removeEventListener("click", handler);
  }, [expand]);

  return (
    <div className="relative">
      <button
        type="button"
        aria-label="Account menu"
        className="flex w-fit items-center gap-3 px-4 py-2 cursor-pointer text-left hover:bg-gray-800"
        onClick={() => setExpand((prev) => !prev)}
        ref={triggerRef}
      >
        {/* Avatar */}
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-600 text-sm font-bold text-white">
          VT
        </div>

        {!minimized && (
          <>
            <div className="flex min-w-0 flex-1 flex-col">
              <p className="truncate text-sm font-semibold text-white">
                Victor Tyslenko
              </p>
              <p className="truncate text-xs text-gray-400">
                victor.tyslenko@example.com
              </p>
            </div>
            <img
              src="/assets/images/icon-caret-down.svg"
              alt=""
              className="shrink-0"
            />
          </>
        )}
      </button>
      {expand && (
        <button
          type="button"
          onClick={() => logout()}
          className="absolute bottom-full left-4 z-50 flex items-center gap-3 rounded-lg border border-gray-400 bg-gray-950 py-2 pr-20 pl-2 text-white font-light cursor-pointer hover:bg-gray-800"
        >
          <SignOutImage />
          <span>Sign Out</span>
        </button>
      )}
    </div>
  );
};
