"use client";
import { useState, useEffect } from "react";
import { Search, Bell, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { transcriptionAPI } from "@/axios/api";
import { useUserStore } from "@/store/userStore";
import { useRouter } from "next/navigation";

interface Transcription {
  id: number;
  transcription: string;
  created_at: string;
  duration: number;
}

export default function DashboardHeader() {
  const [searchQuery, setSearchQuery] = useState("");
  const [transcriptions, setTranscriptions] = useState<Transcription[]>([]);
  const [searchResults, setSearchResults] = useState<Transcription[]>([]);
  const [showResults, setShowResults] = useState(false);
  const { email, accessToken } = useUserStore();
  const [user, setUser] = useState<{ email?: string; accessToken?: string }>({
    email: "",
    accessToken: "",
  });

  const router = useRouter();

  useEffect(() => {
    setUser({ email, accessToken });
  }, [email, accessToken]);

  // Load transcriptions
  useEffect(() => {
    const loadTranscriptions = async () => {
      try {
        const response = await transcriptionAPI.getTranscriptions();
        setTranscriptions(response.data || []);
      } catch (error) {
        console.error("Failed to load transcriptions:", error);
      }
    };
    loadTranscriptions();
  }, []);

  // Search transcriptions
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      setShowResults(false);
      return;
    }

    const results = transcriptions.filter((item) =>
      item.transcription.toLowerCase().includes(searchQuery.toLowerCase()),
    );

    setSearchResults(results);
    setShowResults(true);
  }, [searchQuery, transcriptions]);

  const getInitials = (email: string = "you@domain.com") => {
    if (!email) return "??"; // fallback

    const [name] = email.split("@");
    if (!name) return "??";

    const parts = name.split(".");
    if (parts.length > 1) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }

    return name.slice(0, 2).toUpperCase();
  };

  const clearSearch = () => {
    setSearchQuery("");
    setShowResults(false);
  };

  return (
    <header className="flex items-center justify-between px-6 py-4 bg-white border-b">
      {/*<h1 className="text-xl font-semibold">Dashboard</h1>*/}

      {/* Search */}
      <div className="flex-1 max-w-md mx-8 relative">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Search transcriptions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-10"
          />
          {searchQuery && (
            <Button
              variant="ghost"
              size="icon"
              onClick={clearSearch}
              className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>

        {/* Results */}
        {showResults && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white border rounded-lg shadow-lg max-h-80 overflow-y-auto z-50">
            {searchResults.length === 0 ? (
              <div className="p-4 text-gray-500 text-center">
                No results found
              </div>
            ) : (
              <div>
                <div className="p-2 text-sm text-gray-600 border-b">
                  {searchResults.length} result
                  {searchResults.length !== 1 ? "s" : ""}
                </div>
                {searchResults.map((result) => (
                  <div
                    key={result.id}
                    className="p-3 hover:bg-gray-50 cursor-pointer border-b last:border-b-0"
                    onClick={() => {
                      console.log("Selected:", result);
                      setShowResults(false);
                      router.push(`/transcriptions#${result.id}`);
                    }}
                  >
                    <div className="text-xs text-gray-500 mb-1">
                      Date: {new Date(result.created_at).toLocaleString()}
                      {"  "} Duration:{" "}
                      {(result.duration % 60).toString().padStart(2, "0")}
                    </div>
                    <div className="text-sm line-clamp-2">
                      {result.transcription}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* User Section */}
      <div className="flex items-center space-x-4">
        <Button variant="ghost" size="icon">
          <Bell className="h-5 w-5" />
        </Button>
        <Avatar className="h-8 w-8">
          <AvatarFallback className="bg-blue-500 text-white">
            {getInitials(user?.email)}
          </AvatarFallback>
        </Avatar>
        <span className="text-sm text-gray-600 hidden sm:inline">
          {user?.email}
        </span>
      </div>
    </header>
  );
}
