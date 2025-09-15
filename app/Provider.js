"use client";

// import { SessionProvider } from "next-auth/react";
// import { ReduxProvider } from "@/redux/provider";
import { ReduxProvider } from "@/app/redux/provider";


export const AuthProvider = ({ children }) => {
  return (
    <ReduxProvider>
     {children}
    </ReduxProvider>
  );
};
