import { useState } from "react";

import { Tabs } from "./components/tabs";
import { UserCard } from "./components/user-card";

export const Navbar = () => {
  const [minimized, setMinimized] = useState(false);

  return (
    <div
      className={`relative ${minimized ? "flex-0" : "flex-1"} flex flex-col bg-gray-900 pt-5 rounded-r-lg`}
    >
      <nav className="flex flex-1 flex-col">
        {!minimized && (
          <div className="pl-4">
            <img
              src="/assets/images/logo-large.svg"
              alt="finance"
              className="h-4"
            />
          </div>
        )}

        <Tabs minimized={minimized} />

        {/* Footer: mt-auto pushes it to the bottom of the sidebar */}
        <div className="mt-auto flex flex-col gap-2 pb-4">
          <button
            type="button"
            onClick={() => setMinimized((prev) => !prev)}
            className="flex items-center gap-3 cursor-pointer pl-4 pb-2 border-b"
          >
            <img src="/assets/images/icon-minimize-menu.svg" alt="" />
            {!minimized && <span>Minimize menu</span>}
          </button>
          <UserCard minimized={minimized} />
        </div>
      </nav>
    </div>
  );
};
