"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Mic, Square, Play, Pause } from "lucide-react";

interface AudioRecorderProps {
	onRecordingComplete: (blob: Blob, mimeType: string) => void;
}

export default function AudioRecorder({ onRecordingComplete }: AudioRecorderProps) {
	const [isRecording, setIsRecording] = useState(false);
	const [isPaused, setIsPaused] = useState(false);
	const [recordingTime, setRecordingTime] = useState(0);
	const [audioURL, setAudioURL] = useState("");
	const [isPlaying, setIsPlaying] = useState(false);
	const [audioReady, setAudioReady] = useState(false);

	const mediaRecorderRef = useRef<MediaRecorder | null>(null);
	const audioChunksRef = useRef<Blob[]>([]);
	const timerRef = useRef<NodeJS.Timeout | null>(null);
	const audioRef = useRef<HTMLAudioElement | null>(null);
	const mediaStreamRef = useRef<MediaStream | null>(null);

	// Cleanup on unmount
	useEffect(() => {
		return () => {
			if (timerRef.current) clearInterval(timerRef.current);
			if (mediaStreamRef.current) {
				mediaStreamRef.current.getTracks().forEach((track) => track.stop());
			}
			if (audioURL) URL.revokeObjectURL(audioURL);
		};
	}, [audioURL]);

	const startRecording = async () => {
		try {
			const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
			mediaStreamRef.current = stream;

			const options = { mimeType: "audio/webm;codecs=opus" };
			mediaRecorderRef.current = new MediaRecorder(stream, options);
			audioChunksRef.current = [];

			mediaRecorderRef.current.ondataavailable = (event) => {
				if (event.data.size > 0) {
					audioChunksRef.current.push(event.data);
				}
			};

			mediaRecorderRef.current.onstop = () => {
				const mimeType = mediaRecorderRef.current?.mimeType || "audio/webm";
				const audioBlob = new Blob(audioChunksRef.current, { type: mimeType });

				const url = URL.createObjectURL(audioBlob);
				setAudioURL(url);
				setAudioReady(true);
				onRecordingComplete(audioBlob, mimeType);
			};

			mediaRecorderRef.current.start();
			setIsRecording(true);
			setIsPaused(false);
			setRecordingTime(0);

			timerRef.current = setInterval(() => {
				setRecordingTime((prev) => prev + 1);
			}, 1000);
		} catch (error) {
			console.error("Error accessing microphone:", error);
			alert("Microphone access denied. Please check permissions.");
		}
	};

	const pauseRecording = () => {
		if (mediaRecorderRef.current && isRecording && !isPaused) {
			mediaRecorderRef.current.pause();
			setIsPaused(true);
			if (timerRef.current) {
				clearInterval(timerRef.current);
				timerRef.current = null;
			}
		}
	};

	const resumeRecording = () => {
		if (mediaRecorderRef.current && isRecording && isPaused) {
			mediaRecorderRef.current.resume();
			setIsPaused(false);
			timerRef.current = setInterval(() => {
				setRecordingTime((prev) => prev + 1);
			}, 1000);
		}
	};

	const stopRecording = () => {
		if (mediaRecorderRef.current && isRecording) {
			mediaRecorderRef.current.stop();
			setIsRecording(false);
			setIsPaused(false);
			if (timerRef.current) {
				clearInterval(timerRef.current);
				timerRef.current = null;
			}
		}
	};



	const formatTime = (seconds: number) => {
		const mins = Math.floor(seconds / 60);
		const secs = seconds % 60;
		return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
	};

	const togglePlayback = () => {
		if (audioRef.current) {
			if (isPlaying) {
				audioRef.current.pause();
			} else {
				audioRef.current.play().catch((e) => console.error("Playback failed:", e));
			}
			setIsPlaying(!isPlaying);
		}
	};

	return (
		<div className="flex items-center justify-end space-x-4 p-4">
			{/* Recording indicator */}
			{(isRecording || isPaused) && (
				<div className="flex items-center space-x-2">
					<div className={`w-3 h-3 rounded-full ${
						isRecording && !isPaused ? 'bg-red-500 animate-pulse' : 'bg-yellow-500'
					}`} />
					<span className="font-mono text-lg">{formatTime(recordingTime)}</span>
				</div>
			)}

			{/* Controls */}
			{!isRecording ? (
				<Button onClick={startRecording} className="bg-gradient-to-br from-purple-600 via-purple-500 to-blue-500">
					<Mic className="h-12 w-4" />
				</Button>
			) : (
				<div className="flex items-center space-x-2">
					{!isPaused ? (
						<Button onClick={pauseRecording} variant="outline">
							<Pause className="h-12 w-4" />
						</Button>
					) : (
                                <Button onClick={resumeRecording}>
							<Play className="h-12 w-4" />
						</Button>
					)}
					
					<Button onClick={stopRecording} variant="destructive">
						<Square className="h-12 w-4" />
					</Button>
				</div>
			)}

			{/* Playback control */}
			{audioReady && (
				<div className="flex items-center space-x-2">
					<span className="font-mono text-sm text-muted-foreground">{formatTime(recordingTime)}</span>
					<Button onClick={togglePlayback} variant="outline" >
						{isPlaying ? <Pause className="h-12 w-4" /> : <Play className="h-12 w-4" />}
					</Button>
				</div>
			)}

			{/* Hidden audio element for playback */}
			{audioReady && (
				<audio
					ref={audioRef}
					src={audioURL}
					onEnded={() => setIsPlaying(false)}
					className="hidden"
				/>
			)}
		</div>
	);
}