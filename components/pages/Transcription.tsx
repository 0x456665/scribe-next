"use client";
import { AlertCircle, FileAudio } from "lucide-react";
import Summary from "../dashboard/Summary";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import LoadingSpinner from "../ui/loading-spinner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Alert, AlertDescription } from "../ui/alert";
import { Separator } from "@radix-ui/react-separator";
import { useGetTranscriptionQuery } from "@/store/api/transcriptionApi";
import type { RTKQueryError } from "@/types/error";

export default function TranscriptionPage({ id }: { id: string }) {
    const {
        data: transcriptionData,
        isLoading: loading,
        error: queryError,
    } = useGetTranscriptionQuery(id, {
        skip: !id,
    });

    const error = queryError
        ? (queryError as RTKQueryError)?.data?.message ||
          (queryError as RTKQueryError)?.message ||
          "Failed to load transcription. Please try again."
        : "";

    return (
        <div className="px-10 py-10 lg:py-20 lg:px-20 ">
            <Tabs defaultValue="transcription">
                <TabsList>
                    <TabsTrigger value="transcription">Transcription</TabsTrigger>
                    <TabsTrigger value="summary">Summary</TabsTrigger>
                </TabsList>

                <TabsContent value="transcription">
                    <Card className="h-full border-0 shadow-lg">
                        <CardHeader className="pb-4">
                            <CardTitle className="text-xl text-slate-900">
                                Transcription Result
                            </CardTitle>
                            <CardDescription className="text-base">
                                {transcriptionData?.filename &&
                                    `File: ${transcriptionData.filename}`}
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {loading && (
                                <div className="flex flex-col items-center justify-center py-16 space-y-4">
                                    <LoadingSpinner size="lg" />
                                    <div className="text-center">
                                        <p className="text-slate-700 font-medium">
                                            Loading transcription...
                                        </p>
                                        <p className="text-sm text-slate-500 mt-1">
                                            This may take a few moments
                                        </p>
                                    </div>
                                </div>
                            )}

                            {error && (
                                <Alert variant="destructive" className="border-red-200 bg-red-50">
                                    <AlertCircle className="h-4 w-4" />
                                    <AlertDescription className="text-red-800">
                                        {error}
                                    </AlertDescription>
                                </Alert>
                            )}

                            {transcriptionData?.transcription && !loading && (
                                <div className="space-y-4">
                                    <div className="p-6 bg-slate-50 rounded-xl border max-h-96 overflow-y-auto">
                                        <p className="text-slate-700 leading-relaxed whitespace-pre-wrap text-sm">
                                            {transcriptionData.transcription}
                                        </p>
                                    </div>
                                    <Separator />
                                    <div className="flex items-center justify-between">
                                        <div className="space-y-1">
                                            <p className="text-sm font-medium text-slate-700">
                                                {transcriptionData.transcription.split(" ").length}{" "}
                                                words transcribed
                                            </p>
                                            {transcriptionData?.duration && (
                                                <p className="text-sm text-slate-500">
                                                    Duration:{" "}
                                                    {Math.round(transcriptionData.duration)}s
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {!transcriptionData?.transcription && !loading && !error && (
                                <div className="flex flex-col items-center justify-center py-16 text-center space-y-4">
                                    <div className="w-20 h-20 bg-gradient-to-br from-purple-600 via-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                                        <FileAudio className="h-10 w-10 text-white" />
                                    </div>
                                    <div className="space-y-2">
                                        <h3 className="text-lg font-semibold text-slate-900">
                                            No transcription found
                                        </h3>
                                        <p className="text-slate-600 max-w-sm">
                                            The transcription you&apos;re looking for doesn&apos;t
                                            exist or hasn&apos;t been processed yet.
                                        </p>
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="summary">
                    <Summary 
                        summaryText={transcriptionData?.summary || ""} 
                        transcriptionId={transcriptionData?.id}
                    />
                </TabsContent>
            </Tabs>
        </div>
    );
}
