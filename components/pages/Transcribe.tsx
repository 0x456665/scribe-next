"use client";

import type React from "react";
import { useState } from "react";
import AudioRecorder from "@/components/dashboard/AudioRecorder";
import { useTranscribeMutation } from "@/store/api/transcriptionApi";
import type { RTKQueryError } from "@/types/error";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import LoadingSpinner from "@/components/ui/loading-spinner";
import { Copy, FileAudio, AlertCircle, CheckCircle } from "lucide-react";
import { toast } from "sonner";
import AudioFileUploader from "../dashboard/UploadAudio";

function TranscribePage() {
    const [audioFile, setAudioFile] = useState<File | null>(null);
    const [transcription, setTranscription] = useState("");
    const [copied, setCopied] = useState(false);
    const [transcribe, { isLoading: loading, error: transcribeError }] = useTranscribeMutation();

    const handleRecordingComplete = (blob: Blob, mimeType: string) => {
        // Convert Blob to File for consistent handling
        const file = new File([blob], `recording.${mimeType.split("/")[1].split(";")[0]}`, {
            type: mimeType,
        });
        setAudioFile(file);
        setTranscription("");

        toast.success("Recording Complete", {
            description: "Your audio is ready for transcription",
        });
    };

    const handleTranscribe = async () => {
        if (!audioFile) return;

        try {
            const response = await transcribe({ file: audioFile }).unwrap();
            setTranscription(response.transcription);

            toast.success("Transcription Complete", {
                description: "Audio has been successfully transcribed",
            });
        } catch (err: unknown) {
            console.error("Transcription error:", err);
            const rtkError = err as RTKQueryError;
            toast.error("Transcription Error", {
                description: rtkError?.data?.message || rtkError?.message || "Failed to transcribe audio",
            });
        }
    };

    const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file && file.type.startsWith("audio/")) {
            setAudioFile(file);
            setTranscription("");
            toast("File Uploaded", {
                description: `${file.name} is ready for transcription`,
            });
        } else {
            toast.error("Invalid File", {
                description: "Please select an audio file (MP3, WAV, etc.)",
            });
        }
    };

    const copyToClipboard = async () => {
        try {
            await navigator.clipboard.writeText(transcription);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
            toast.success("Copied to Clipboard", {
                description: "Transcription copied successfully",
            });
        } catch (err) {
            console.error("Failed to copy text:", err);
            toast.error("Copy Failed", {
                description: "Failed to copy to clipboard",
            });
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50/30">
            <div className="container mx-auto px-4 py-8 max-w-7xl">
                {/*<div className="grid lg:grid-cols-2 gap-8">*/}
                <div className="flex flex-col">
                    <div className="space-y-6">
                        <div className="flex flex-row justify-between items-center">
                            <AudioFileUploader onFileUpload={handleFileUpload} />
                            <div className="flex flex-row items-center">
                                <AudioRecorder onRecordingComplete={handleRecordingComplete} />
                                {audioFile && (
                                    <Button
                                        onClick={handleTranscribe}
                                        disabled={loading}
                                        size="lg"
                                        className="bg-gradient-to-br from-purple-600 via-purple-500 to-blue-500  hover:bg-blue-700 text-white font-medium shadow-lg hover:shadow-xl transition-all"
                                    >
                                        {loading ? (
                                            <LoadingSpinner size="sm" text="Transcribing..." />
                                        ) : (
                                            <>
                                                <FileAudio className="w-5 h-5 mr-2" />
                                                Transcribe Audio
                                            </>
                                        )}
                                    </Button>
                                )}
                            </div>
                        </div>
                    </div>

                    <div>
                        <Card className="h-full border-0 shadow-lg">
                            <CardHeader className="pb-4">
                                <CardTitle className="text-xl text-slate-900">
                                    Transcription Result
                                </CardTitle>
                                <CardDescription className="text-base">
                                    Your transcribed text will appear here
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {loading && (
                                    <div className="flex flex-col items-center justify-center py-16 space-y-4">
                                        <LoadingSpinner size="lg" />
                                        <div className="text-center">
                                            <p className="text-slate-700 font-medium">
                                                Processing your audio...
                                            </p>
                                            <p className="text-sm text-slate-500 mt-1">
                                                This may take a few moments
                                            </p>
                                        </div>
                                    </div>
                                )}

                                {transcribeError && (
                                    <Alert
                                        variant="destructive"
                                        className="border-red-200 bg-red-50"
                                    >
                                        <AlertCircle className="h-4 w-4" />
                                        <AlertDescription className="text-red-800">
                                            {(transcribeError as RTKQueryError)?.data?.message || (transcribeError as RTKQueryError)?.message || "Transcription failed"}
                                        </AlertDescription>
                                    </Alert>
                                )}

                                {transcription && !loading && (
                                    <div className="space-y-4">
                                        <div className="p-6 bg-slate-50 rounded-xl border max-h-96 overflow-y-auto">
                                            <p className="text-slate-700 leading-relaxed whitespace-pre-wrap text-sm">
                                                {transcription}
                                            </p>
                                        </div>
                                        <Separator />
                                        <div className="flex items-center justify-between">
                                            <div className="space-y-1">
                                                <p className="text-sm font-medium text-slate-700">
                                                    {transcription.split(" ").length} words
                                                    transcribed
                                                </p>
                                                {audioFile && (
                                                    <p className="text-xs text-slate-500">
                                                        From: {audioFile.name}
                                                    </p>
                                                )}
                                            </div>
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={copyToClipboard}
                                                className="flex items-center gap-2 border-slate-200 hover:bg-slate-50 bg-transparent"
                                            >
                                                {copied ? (
                                                    <>
                                                        <CheckCircle className="h-4 w-4 text-green-600" />
                                                        <span className="text-green-600">
                                                            Copied!
                                                        </span>
                                                    </>
                                                ) : (
                                                    <>
                                                        <Copy className="h-4 w-4" />
                                                        <span>Copy</span>
                                                    </>
                                                )}
                                            </Button>
                                        </div>
                                    </div>
                                )}

                                {!transcription && !loading && !transcribeError && (
                                    <div className="flex flex-col items-center justify-center py-16 text-center space-y-4">
                                        <div className="w-20 h-20 bg-gradient-to-br from-purple-600 via-purple-500 to-blue-500  rounded-full flex items-center justify-center">
                                            <FileAudio className="h-10 w-10 text-white" />
                                        </div>
                                        <div className="space-y-2">
                                            <h3 className="text-lg font-semibold text-slate-900">
                                                Ready to transcribe
                                            </h3>
                                            <p className="text-slate-600 max-w-sm">
                                                Record or upload an audio file to get started with
                                                AI-powered transcription
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default TranscribePage;


