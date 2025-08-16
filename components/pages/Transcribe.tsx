"use client";

import type React from "react";

import { useState } from "react";
import AudioRecorder from "@/components/dashboard/AudioRecorder";
import { transcriptionAPI } from "@/axios/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import LoadingSpinner from "@/components/ui/loading-spinner";
import {
  Upload,
  Copy,
  FileAudio,
  AlertCircle,
  CheckCircle,
  Mic,
} from "lucide-react";
import { toast } from "sonner";

function TranscribePage() {
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [transcription, setTranscription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleRecordingComplete = (blob: Blob, mimeType: string) => {
    // Convert Blob to File for consistent handling
    const file = new File(
      [blob],
      `recording.${mimeType.split("/")[1].split(";")[0]}`,
      {
        type: mimeType,
      },
    );
    setAudioFile(file);
    setTranscription("");
    setError("");

    toast.success("Recording Complete", {
      description: "Your audio is ready for transcription",
    });
  };

  const handleTranscribe = async () => {
    if (!audioFile) return;

    setLoading(true);
    setError("");

    try {
      const response = await transcriptionAPI.transcribe(audioFile);
      setTranscription(response.data.transcription);

      // Save to local storage
      const savedTranscriptions = JSON.parse(
        localStorage.getItem("transcriptions") || "[]",
      );
      savedTranscriptions.unshift({
        id: Date.now(),
        filename: audioFile.name,
        transcription: response.data.transcription,
        timestamp: new Date().toISOString(),
      });
      localStorage.setItem(
        "transcriptions",
        JSON.stringify(savedTranscriptions),
      );

      toast("Transcription Complete", {
        description: "Audio has been successfully transcribed",
      });
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      setError("Transcription failed. Please try again.");
      toast.error("Transcription Error", {
        description: "Failed to transcribe audio",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith("audio/")) {
      setAudioFile(file);
      setTranscription("");
      setError("");
      toast("File Uploaded", {
        description: `${file.name} is ready for transcription`,
      });
    } else {
      setError("Please select a valid audio file.");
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
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-600 via-purple-500 to-blue-500 rounded-xl mb-4">
            <Mic className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-purple-600 via-purple-500 to-blue-500 bg-clip-text text-transparent group-hover:from-purple-500">
            Audio Transcription
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Transform your audio into accurate text with AI-powered
            transcription
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-600 via-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                    <Mic className="h-4 w-4 text-white" />
                  </div>
                  Record Audio
                </CardTitle>
                <CardDescription className="text-base">
                  Click the microphone to start recording your audio
                </CardDescription>
              </CardHeader>
              <CardContent>
                <AudioRecorder onRecordingComplete={handleRecordingComplete} />
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-600 via-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                    <Upload className="h-4 w-4 text-white" />
                  </div>
                  Upload Audio File
                </CardTitle>
                <CardDescription className="text-base">
                  Or choose an existing audio file from your device
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Label
                  htmlFor="audio-upload"
                  className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-blue-200 rounded-xl cursor-pointer bg-blue-50/50 hover:bg-blue-50 transition-colors group"
                >
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Upload className="w-8 h-8 mb-2 text-blue-400 group-hover:text-blue-500" />
                    <p className="text-sm font-medium text-slate-700 group-hover:text-slate-900">
                      Click to upload audio file
                    </p>
                    <p className="text-xs text-slate-500">
                      MP3, WAV, M4A, FLAC, WEBM
                    </p>
                  </div>
                  <Input
                    id="audio-upload"
                    type="file"
                    accept="audio/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </Label>

                {audioFile && (
                  <div className="p-4 bg-slate-50 rounded-lg border">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <FileAudio className="h-5 w-5 text-blue-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-900 truncate">
                          {audioFile.name}
                        </p>
                        <p className="text-xs text-slate-500">
                          {(audioFile.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {audioFile && (
              <Button
                onClick={handleTranscribe}
                disabled={loading}
                size="lg"
                className="w-full h-12 bbg-gradient-to-br from-purple-600 via-purple-500 to-blue-500  hover:bg-blue-700 text-white font-medium shadow-lg hover:shadow-xl transition-all"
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

                {error && (
                  <Alert
                    variant="destructive"
                    className="border-red-200 bg-red-50"
                  >
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription className="text-red-800">
                      {error}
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
                          {transcription.split(" ").length} words transcribed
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
                            <span className="text-green-600">Copied!</span>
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

                {!transcription && !loading && !error && (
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
