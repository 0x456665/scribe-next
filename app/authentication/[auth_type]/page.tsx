"use client";

import AuthenticationClient from "./client";
import DotGrid from "@/components/backgrounds/DotGrid/DotGrid";
import { Mic } from "lucide-react";
import Link from "next/link";
import { use } from "react";

export default function Authentication({
  params,
}: {
  params: Promise<{ auth_type: string }>;
}) {
  const { auth_type } = use(params);

  return (
    <section className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      <div className="relative bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-8">
        <div className="absolute inset-0">
          <DotGrid dotSize={2} gap={12} className="opacity-30" />
        </div>
        <Link href="/" className="relative z-10 text-center max-w-md">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-600 via-purple-500 to-blue-500 rounded-2xl mx-auto mb-6 flex items-center justify-center">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 via-purple-500 to-blue-500 shadow-lg group-hover:shadow-purple-500/25 transition-all duration-200">
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/20 to-transparent"></div>
              <Mic className="h-5 w-5 text-white relative z-10" />
            </div>
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-purple-600 via-purple-500 to-blue-500 bg-clip-text text-transparent group-hover:from-purple-500 group-hover:to-blue-400 transition-all duration-200">
            SteadCare AI Scribe
          </span>
          <p className="text-gray-600 leading-relaxed">
            Transform your audio into accurate text with the power of AI
            transcription
          </p>
        </Link>
      </div>

      <div className="flex items-center justify-center p-6 lg:p-8">
        <div className="w-full max-w-md">
          <AuthenticationClient auth_type={auth_type} />
        </div>
      </div>
    </section>
  );
}
