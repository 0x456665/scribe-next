import Markdown from "react-markdown";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { useEffect, useState } from "react";
import { FileText, Sparkles, Edit3, Save, X } from "lucide-react";
import { Button } from "../ui/button";
import { useUpdateSummaryMutation } from "@/store/api/transcriptionApi";
import { toast } from "sonner";

export default function Summary({ 
    summaryText, 
    transcriptionId 
}: { 
    summaryText: string;
    transcriptionId?: string;
}) {
    const [summary, setSummary] = useState("");
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState("");
    const [updateSummary, { isLoading: isUpdating }] = useUpdateSummaryMutation();

    useEffect(() => {
        setSummary(summaryText);
        setEditText(summaryText);
    }, [summaryText]);

    const handleEdit = () => {
        setIsEditing(true);
        setEditText(summary);
    };

    const handleSave = async () => {
        if (!transcriptionId) {
            toast.error("Cannot save: Transcription ID not available");
            return;
        }

        try {
            await updateSummary({ 
                id: transcriptionId, 
                summary: editText 
            }).unwrap();
            
            setSummary(editText);
            setIsEditing(false);
            toast.success("Summary updated successfully");
        } catch (error) {
            console.error("Failed to update summary:", error);
            toast.error("Failed to update summary");
        }
    };

    const handleCancel = () => {
        setEditText(summary);
        setIsEditing(false);
    };

    if (!summary) {
        return (
            <Card className="h-full border-0 shadow-lg">
            <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-xl text-slate-900 flex items-center gap-2">
                        {/*<Sparkles className="h-5 w-5 text-purple-500" />
                        AI Summary*/}
                        Summary
                    </CardTitle>
                    {summary && !isEditing && (
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={handleEdit}
                            className="flex items-center gap-2"
                        >
                            <Edit3 className="h-4 w-4" />
                            Edit
                        </Button>
                    )}
                </div>
            </CardHeader>
                <CardContent>
                    <div className="flex flex-col items-center justify-center py-16 text-center space-y-4">
                        <div className="w-20 h-20 bg-gradient-to-br from-purple-600 via-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                            <FileText className="h-10 w-10 text-white" />
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-lg font-semibold text-slate-900">
                                No summary available
                            </h3>
                            <p className="text-slate-600 max-w-sm">
                                The summary for this transcription is not available yet.
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="h-full border-0 shadow-lg">
            <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-xl text-slate-900 flex items-center gap-2">
                        <Sparkles className="h-5 w-5 text-purple-500" />
                        AI Summary
                    </CardTitle>
                    {!isEditing && (
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={handleEdit}
                            className="flex items-center gap-2"
                        >
                            <Edit3 className="h-4 w-4" />
                            Edit
                        </Button>
                    )}
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="p-6 bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl border border-purple-100">
                    {isEditing ? (
                        <div className="space-y-4">
                            <textarea
                                value={editText}
                                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setEditText(e.target.value)}
                                className="min-h-[200px] w-full resize-none border-0 bg-transparent p-0 text-slate-700 focus:ring-0 focus:border-0 focus:outline-none"
                                placeholder="Enter your summary..."
                            />
                            <div className="flex items-center gap-2">
                                <Button
                                    size="sm"
                                    onClick={handleSave}
                                    disabled={isUpdating}
                                    className="flex items-center gap-2"
                                >
                                    <Save className="h-4 w-4" />
                                    {isUpdating ? "Saving..." : "Save"}
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={handleCancel}
                                    className="flex items-center gap-2"
                                >
                                    <X className="h-4 w-4" />
                                    Cancel
                                </Button>
                            </div>
                        </div>
                    ) : (
                        <div className="prose prose-slate max-w-none prose-headings:text-slate-900 prose-p:text-slate-700 prose-strong:text-slate-900 prose-ul:text-slate-700 prose-ol:text-slate-700 prose-li:text-slate-700 prose-blockquote:text-slate-600 prose-code:text-purple-600 prose-pre:bg-slate-100">
                            <Markdown 
                                components={{
                                    h1: ({ children }) => <h1 className="text-2xl font-bold text-slate-900 mb-4 underline">{children}</h1>,
                                    h2: ({ children }) => <h2 className="text-xl font-semibold text-slate-900 mb-3 underline">{children}</h2>,
                                    h3: ({ children }) => <h3 className="text-lg font-medium text-slate-900 mb-2 underline">{children}</h3>,
                                    p: ({ children }) => <p className="text-slate-700 mb-3 leading-relaxed underline">{children}</p>,
                                    ul: ({ children }) => <ul className="list-disc list-inside text-slate-700 mb-3 space-y-1">{children}</ul>,
                                    ol: ({ children }) => <ol className="list-decimal list-inside text-slate-700 mb-3 space-y-1">{children}</ol>,
                                    li: ({ children }) => <li className="text-slate-700">{children}</li>,
                                    strong: ({ children }) => <strong className="font-semibold text-slate-900">{children}</strong>,
                                    em: ({ children }) => <em className="italic text-slate-700">{children}</em>,
                                    blockquote: ({ children }) => <blockquote className="border-l-4 border-purple-300 pl-4 italic text-slate-600 my-4">{children}</blockquote>,
                                    code: ({ children }) => <code className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-sm font-mono">{children}</code>,
                                }}
                            >
                                {summary}
                            </Markdown>
                        </div>
                    )}
                </div>
                <div className="flex items-center justify-between text-sm text-slate-500">
                    <div className="flex items-center gap-2">
                        <Sparkles className="h-4 w-4" />
                        <span>Generated by AI</span>
                    </div>
                    <span>{summary.split(" ").length} words</span>
                </div>
            </CardContent>
        </Card>
    );
}
