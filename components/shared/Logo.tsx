import { Mic } from "lucide-react";
import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      className="group flex items-center space-x-3 hover:scale-105 transition-all duration-200 ease-out"
    >
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-purple-600 via-purple-500 to-blue-500 group-hover:scale-110 transition-transform duration-300 shadow-lg">
        <Mic className="h-4 w-4 text-white" />
      </div>
      <span className="text-lg font-bold bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
        SteadCare AI Scribe
      </span>
    </Link>
  );
}
