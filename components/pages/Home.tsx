"use client";
import Footer from "../shared/Footer";
import Header from "../shared/Header";
import { FeaturesSection } from "../home/features";
import { CTASection } from "../home/cta-section";
import { HeroSection } from "../home/hero-section";
// import { Button } from "../ui/button";
// import { authAPI } from "@/axios/api";

function HomePage() {
  // async function Refresh() {
  //   const res = await authAPI.refresh();
  //   console.log(res);
  // }

  return (
    <>
      <Header />
      <HeroSection />
      <FeaturesSection />
      <CTASection />
      {/*<Button onClick={Refresh}>Refresh Me</Button>*/}
      {/*<section className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="max-w-3xl text-center relative z-5 backdrop-blur-sm p-8 rounded-xl">
          <h1 className="text-4xl font-bold text-white mb-4">
            <TextType
              text={["AI Scribe: Effortless Transcription Powered by AI"]}
              textColors={["black", "white"]}
              typingSpeed={60}
              pauseDuration={1500}
              showCursor={true}
              cursorCharacter="_"
            />
          </h1>
          <div className="flex flex-col items-center gap-5">
            <TextType
              text="Upload your audio files and get fast, accurate transcriptions with the power of AI. Designed for podcasters, journalists, students, and everyone in between."
              textColors={["gray", "white"]}
              typingSpeed={60}
              pauseDuration={1500}
              showCursor={true}
              cursorCharacter="_"
            />
            <Link
              href="/register"
              className="inline-block bg-gradient-to-br from-purple-600 via-purple-500 to-blue-500 text-white px-6 py-3 rounded-lg text-lg font-medium hover:bg-blue-700 transition"
            >
              Get Started
            </Link>
          </div>
        </div>
      </section>*/}
      <Footer />
    </>
  );
}

export default HomePage;
