import { Button } from "@/components/ui/button";
import { ArrowRight, Mic, FileText, Zap } from "lucide-react";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-purple-100 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10" />

      <div className="max-w-6xl mx-auto px-4 text-center relative z-10">
        {/* Badge */}
        {/*<div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-8">
          <Zap className="w-4 h-4" />
          AI-Powered Transcription
        </div>*/}

        {/* Main heading */}
        <h1 className="font-heading text-5xl md:text-7xl font-bold text-slate-900 mb-6 leading-tight">
          Transform Your Audio into{" "}
          <span className="bg-gradient-to-r from-purple-600 via-purple-500 to-blue-500 bg-clip-text text-transparent group-hover:from-purple-500">Accurate Text</span>,{" "}
          <span className="text-sky-500">Instantly</span>
        </h1>

        {/* Subheading */}
        <p className="text-xl md:text-2xl text-slate-600 mb-8 max-w-3xl mx-auto leading-relaxed">
          AI Scribe empowers podcasters, journalists, students, and
          professionals to focus on what matters—your content. Get
          lightning-fast, accurate transcriptions powered by advanced AI.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button
            asChild
            size="lg"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg"
          >
            <Link href="/authentication/register" className="flex items-center gap-2 bg-gradient-to-br from-purple-600 via-purple-500 to-blue-500">
              Try It Free
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
          {/*<Button
            variant="outline"
            size="lg"
            className="px-8 py-4 text-lg border-slate-300 hover:bg-slate-50 bg-transparent"
          >
            Watch Demo
          </Button>*/}
        </div>

        {/* Feature icons */}
        <div className="flex justify-center items-center gap-8 text-slate-500">
          <div className="flex items-center gap-2">
            <Mic className="w-5 h-5" />
            <span className="text-sm">Audio Upload</span>
          </div>
          <div className="w-px h-6 bg-slate-300" />
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5" />
            <span className="text-sm">AI Processing</span>
          </div>
          <div className="w-px h-6 bg-slate-300" />
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            <span className="text-sm">Text Output</span>
          </div>
        </div>
      </div>

      {/* Floating elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-blue-200 rounded-full opacity-20 animate-pulse" />
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-sky-200 rounded-full opacity-20 animate-pulse delay-1000" />
    </section>
  );
}
