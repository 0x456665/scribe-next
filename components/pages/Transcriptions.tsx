"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { transcriptionAPI } from "@/axios/api";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import LoadingSpinner from "@/components/ui/loading-spinner";
import {
  Copy,
  FileAudio,
  Plus,
  Clock,
  CheckCircle,
  AlertCircle,
  Trash2,
} from "lucide-react";

interface Transcription {
  id: number;
  transcription: string;
  created_at: string;
  duration: number;
}

export default function TranscriptionsPage() {
  const [transcriptions, setTranscriptions] = useState<Transcription[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  useEffect(() => {
    loadTranscriptions();
  }, []);

  const loadTranscriptions = async () => {
    try {
      const response = await transcriptionAPI.getTranscriptions();
      setTranscriptions(response.data);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars
    } catch (err: any) {
      setError("Failed to load transcriptions");
    } finally {
      setLoading(false);
    }
  };

  const deleteTranscription = async (id: number) => {
    setDeletingId(id);
    try {
      await transcriptionAPI.deleteTranscription(id);
      setTranscriptions((prev) => prev.filter((t) => t.id !== id));
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      setError("Failed to delete transcription");
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const copyToClipboard = async (text: string, id: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error("Failed to copy text:", err);
    }
  };

  if (loading) {
    return (
      <div>
        <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
          <LoadingSpinner size="lg" />
          <p className="text-muted-foreground">
            Loading your transcriptions...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen container mx-auto px-4 py-8">
      <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between mb-8">
        <div className="flex flex-col">
          <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-purple-600 via-purple-500 to-blue-500 bg-clip-text text-transparent group-hover:from-purple-500">
            Transcription History
          </h1>
          <p className="text-muted-foreground">
            View and manage all your transcribed audio files
          </p>
        </div>
        <Button asChild className="bg-gradient-to-br from-purple-600 via-purple-500 to-blue-500  hover:bg-blue-700">
          <Link href="/transcribe" className="flex items-center space-x-2">
            <Plus className="h-4 w-4" />
            <span>New Transcription</span>
          </Link>
        </Button>
      </div>

      {error && (
        <Alert variant="destructive" className="mb-6">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {transcriptions.length === 0 ? (
        <Card className="text-center py-12 border border-blue-200">
          <CardContent className="space-y-6">
            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto">
              <FileAudio className="h-8 w-8 text-blue-600" />
            </div>
            <div className="space-y-2">
              <CardTitle>No transcriptions yet</CardTitle>
              <CardDescription className="max-w-sm mx-auto">
                Start by creating your first transcription. Upload an audio file
                or record directly in your browser.
              </CardDescription>
            </div>
            <Button asChild className="bg-blue-600 hover:bg-blue-700">
              <Link href="/transcribe" className="flex items-center space-x-2">
                <Plus className="h-4 w-4" />
                <span>Create First Transcription</span>
              </Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {transcriptions.length} transcription
              {transcriptions.length !== 1 ? "s" : ""} found
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {transcriptions.map((transcription) => (
              <Card
                key={transcription.id}
                id={`transcription-${transcription.id}`}
                className="transition-all duration-200 hover:shadow-md border border-blue-100 hover:border-blue-200"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>{formatDate(transcription.created_at)}</span>
                        {transcription.duration && (
                          <>
                            <span>•</span>
                            <Badge variant="secondary" className="text-xs">
                              {transcription.duration}s
                            </Badge>
                          </>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          copyToClipboard(
                            transcription.transcription,
                            transcription.id,
                          )
                        }
                        className="flex items-center space-x-1"
                      >
                        {copiedId === transcription.id ? (
                          <>
                            <CheckCircle className="h-4 w-4 text-green-500" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" />
                            <span>Copy</span>
                          </>
                        )}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => deleteTranscription(transcription.id)}
                        disabled={deletingId === transcription.id}
                        className="flex items-center space-x-1 text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        {deletingId === transcription.id ? (
                          <LoadingSpinner size="sm" />
                        ) : (
                          <>
                            <Trash2 className="h-4 w-4" />
                            <span>Delete</span>
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground leading-relaxed line-clamp-4">
                    {transcription.transcription}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
