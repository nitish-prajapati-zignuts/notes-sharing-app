"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Grid, Layers2, RefreshCcw, Settings, User, Search, X, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function HeaderComponent() {
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

  return (
    <div className="w-full h-20 flex items-center justify-between px-4 md:px-8 bg-white/90 backdrop-blur-md border-b border-yellow-100 shadow-sm sticky top-0 z-[100]">
      
      {/* --- MOBILE SEARCH OVERLAY --- */}
      <div className={cn(
        "absolute inset-0 bg-white z-50 flex items-center px-4 transition-all duration-200 md:hidden",
        isMobileSearchOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
      )}>
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => setIsMobileSearchOpen(false)}
          className="mr-2 h-12 w-12"
        >
          <ArrowLeft className="h-7 w-7" />
        </Button>
        <Input 
          autoFocus
          placeholder="Search..." 
          className="flex-1 h-12 bg-slate-100 border-none rounded-xl text-lg"
        />
      </div>

      <div className={cn(
        "flex items-center gap-2 min-w-fit transition-opacity",
        isMobileSearchOpen ? "opacity-0" : "opacity-100"
      )}>
        <div className="w-10 h-10 md:w-12 md:h-12 bg-yellow-400 rounded-xl flex items-center justify-center shadow-sm shrink-0">
          <span className="text-black font-black text-xl md:text-2xl">K</span>
        </div>
        <h1 className="text-xl md:text-2xl font-bold tracking-tight text-slate-800 hidden sm:block">Keep</h1>
      </div>

      <div className="hidden md:flex flex-1 max-w-2xl px-8">
        <div className="relative w-full group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-yellow-600 transition-colors" />
          <Input 
            placeholder="Search your notes..." 
            className="w-full h-12 pl-12 bg-slate-50 border-none focus-visible:ring-2 focus-visible:ring-yellow-400 text-base rounded-2xl"
          />
        </div>
      </div>

      <div className="flex items-center gap-1 sm:gap-2 justify-end">
        <Button 
          variant="ghost" 
          size="icon" 
          className="h-12 w-12 md:hidden hover:bg-yellow-50"
          onClick={() => setIsMobileSearchOpen(true)}
        >
          <Search className="h-7 w-7" />
        </Button>

        <div className=" sm:flex items-center gap-1 pr-2 border-r border-slate-200 mr-1 md:mr-2">
          <Button variant="ghost" size="icon" className="h-12 w-12 md:h-11 md:w-11">
            <RefreshCcw className="h-6 w-6 md:h-5 md:w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="h-12 w-12 md:h-11 md:w-11">
            <Grid className="h-6 w-6 md:h-5 md:w-5" />
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full">
            <Settings className="h-7 w-7 text-slate-600" />
          </Button>
          <Button 
            variant="outline" 
            size="icon" 
            className="h-12 w-12 md:h-14 md:w-14 rounded-full border-2 border-yellow-200 bg-yellow-50 shrink-0"
          >
            <User className="h-7 w-7 md:h-8 md:w-8 text-slate-700" />
          </Button>
        </div>
      </div>
    </div>
  );
}