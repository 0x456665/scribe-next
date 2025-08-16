import { Section } from "@/components/ui/section"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function CTASection() {
  return (
    <Section className="bg-gradient-to-br from-purple-600 via-purple-500 to-blue-500 text-white">
      <div className="text-center max-w-4xl mx-auto">
        <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">Ready to Start Transcribing?</h2>
        <p className="text-xl mb-8 text-blue-100">
          Experience the power of AI transcription. Upload your first audio file and see the magic happen.
        </p>

        <div className="flex justify-center mb-8">
          <Button
            asChild
            size="lg"
            variant="secondary"
            className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 text-lg"
          >
            <Link href="/transcribe" className="flex items-center gap-2">
              Get Started
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </div>

        <p className="text-blue-100">Simple, fast, and accurate transcription at your fingertips.</p>
      </div>
    </Section>
  )
}
