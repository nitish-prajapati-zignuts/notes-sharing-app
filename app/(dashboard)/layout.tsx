"use client";

import { Dock } from "../_components/DockItem";
import HeaderComponent from "../_components/Header";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div 
      className="relative flex min-h-screen w-full flex-col bg-white"
     
    >
      <header className="z-10 w-full">
        <HeaderComponent />
      </header>

      {/* Main Content Area */}
      <main className="flex-grow p-4">
        {children}
      </main>

      {/* Bottom Floating Dock */}
      <footer className="fixed bottom-6 left-0 right-0 z-50 flex justify-center pointer-events-none">
        <div className="pointer-events-auto">
          <Dock />
        </div>
      </footer>
    </div>
  );
}