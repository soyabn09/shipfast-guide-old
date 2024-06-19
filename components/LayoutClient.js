"use client";

import NextTopLoader from "nextjs-toploader";
import { Toaster } from "react-hot-toast";
import { Tooltip } from "react-tooltip";

const ClientLayout = ({ children }) => {
  return (
    <>
      <NextTopLoader color={"#ffbe1a"} height={3} />

      {children}

      <Toaster
        toastOptions={{
          duration: 3000,
        }}
      />

      <Tooltip
        id="tooltip"
        className="z-[60] max-w-sm !opacity-100 shadow-lg"
      />
    </>
  );
};

export default ClientLayout;
