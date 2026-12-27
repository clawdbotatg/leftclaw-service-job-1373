import { SwitchTheme } from "~~/components/SwitchTheme";

export const Footer = () => {
  return (
    <div className="min-h-0 py-5 px-1 mb-11 lg:mb-0">
      <div className="fixed flex justify-end items-center w-full z-10 p-4 bottom-0 left-0 pointer-events-none">
        <SwitchTheme className="pointer-events-auto" />
      </div>
      <div className="w-full">
        <div className="flex justify-center items-center text-sm text-base-content/50 py-2">
          <span>Guestbook — deployed on Base</span>
        </div>
      </div>
    </div>
  );
};
