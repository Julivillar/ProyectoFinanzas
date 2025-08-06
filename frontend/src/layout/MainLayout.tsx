// src/layout/MainLayout.tsx
import { type ReactNode } from "react";
import Header from "./Header";

type Props = {
  children: ReactNode;
};

export default function MainLayout({ children }: Props) {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <div className="flex flex-col flex-1">
        <Header />
        <main className="flex justify-center px-6 py-8">
          <div className="w-full max-w-screen-xl">{children}</div>
        </main>

      </div>
    </div>
  );
}
