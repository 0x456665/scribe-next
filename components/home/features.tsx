import { Section } from "@/components/ui/section"
import { Card, CardContent } from "@/components/ui/card"
import { Mic, History, Sparkles } from "lucide-react"

const features = [
  {
    icon: Mic,
    title: "AI-Powered Transcription",
    description: "Upload your audio files and get accurate text transcriptions powered by advanced AI technology.",
  },
  {
    icon: History,
    title: "Transcription History",
    description:
      "View and manage all your past transcriptions in one place. Easy access to your complete transcription library.",
  },
  {
    icon: Sparkles,
    title: "More Features Coming Soon",
    description:
      "We're constantly improving AI Scribe with new capabilities and features to enhance your transcription experience.",
  },
]

export function FeaturesSection() {
  return (
    <Section className="bg-white">
      <div className="text-center mb-16">
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-slate-900 mb-4">Why Choose AI Scribe?</h2>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Simple, accurate transcription with an intuitive interface designed for everyone.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
        {features.map((feature, index) => (
          <Card key={index} className="border-slate-200 hover:shadow-lg transition-shadow duration-300">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-600 via-purple-500 to-blue-500 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">{feature.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  )
}
