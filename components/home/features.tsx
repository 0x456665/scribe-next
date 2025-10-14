import { Section } from "@/components/ui/section"
import { Card, CardContent } from "@/components/ui/card"
import { FileAudio, Clock, Zap } from "lucide-react"

const features = [
  {
    icon: FileAudio,
    title: "Audio Transcription",
    description: "Convert your audio recordings into text. Support for multiple audio formats with fast processing.",
  },
  {
    icon: Clock,
    title: "Your Library",
    description:
      "Access all your transcriptions anytime. Search, organize, and export your work whenever you need it.",
  },
  {
    icon: Zap,
    title: "Fast Processing",
    description:
      "Get your transcriptions ready in minutes. Built for speed and accuracy without the wait.",
  },
]

export function FeaturesSection() {
  return (
    <Section className="bg-white">
      <div className="text-center mb-12">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-slate-900 mb-3">
          Everything you need to transcribe
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Professional transcription made simple.
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {features.map((feature, index) => (
          <Card key={index} className="border-slate-200 bg-white hover:border-purple-200 transition-colors">
            <CardContent className="p-8">
              <div className="w-14 h-14 bg-gradient-to-br from-purple-600 via-purple-500 to-blue-500 rounded-xl flex items-center justify-center mb-5">
                <feature.icon className="w-7 h-7 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="font-semibold text-lg text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-slate-600 text-[15px] leading-relaxed">{feature.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  )
}