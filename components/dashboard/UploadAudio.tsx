"use state";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Upload } from "lucide-react";

interface AudioFileUploaderProps {
    onFileUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function AudioFileUploader({ onFileUpload }: AudioFileUploaderProps) {
    const [fileName, setFileName] = useState<string>("");
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleButtonClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setFileName(file.name);
        }
        onFileUpload(event);
    };

    return (
        <div className="flex items-center space-x-3">
            <Button
                onClick={handleButtonClick}
                variant="outline"
                className="bg-gradient-to-br from-purple-600 via-purple-500 to-blue-500 bg-clip-text"
            >
                <Upload className="mr-2 h-12 w-4" />
                Upload Audio
            </Button>

            {fileName && (
                <span className="text-sm text-muted-foreground truncate max-w-48">{fileName}</span>
            )}

            <input
                ref={fileInputRef}
                type="file"
                accept="audio/*"
                onChange={handleFileChange}
                className="hidden"
            />
        </div>
    );
}
