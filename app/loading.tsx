import { Loader2Icon } from "lucide-react";

export function Loading() {
  return (
    <div className="h-full w-full">
      <Loader2Icon className="animate-spin h-10 w-10 text-white" />
    </div>
  );
}

export default Loading;
