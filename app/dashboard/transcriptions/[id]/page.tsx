import TranscriptionPage from "@/components/pages/Transcription";

export default async function Transcription({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    return <TranscriptionPage id={id} />;
}
