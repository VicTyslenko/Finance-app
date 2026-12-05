import { useState } from "react";

import { useUserLogout } from "../../../entities/users/hooks";

type UserCardProps = {
  minimized: boolean;
};
export const UserCard = ({ minimized }: UserCardProps) => {
  const [expand, setExpand] = useState(false);

  const { logout } = useUserLogout();

  return (
    <div className="relative">
      <button
        type="button"
        aria-label="Account menu"
        className="flex w-fit items-center gap-3 px-4 py-2 cursor-pointer text-left hover:bg-gray-800"
        onClick={() => setExpand((prev) => !prev)}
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
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5 shrink-0"
            aria-hidden="true"
          >
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          <span>Sign Out</span>
        </button>
      )}
    </div>
  );
};
