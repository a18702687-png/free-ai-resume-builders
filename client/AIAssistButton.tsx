import { useState } from "react";
import { Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useGenerateContent } from "@/hooks/use-resumes";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";

interface AIAssistButtonProps {
  currentText?: string;
  type: "summary" | "experience" | "skills";
  onApply: (content: string) => void;
  context?: string; // e.g. job title for experience
}

export function AIAssistButton({ currentText, type, onApply, context }: AIAssistButtonProps) {
  const [open, setOpen] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const { mutate: generate, isPending } = useGenerateContent();

  const handleGenerate = () => {
    // Construct a rich prompt based on available data
    const fullPrompt = context 
      ? `Context: ${context}. User instruction: ${prompt}` 
      : prompt;

    generate(
      { prompt: fullPrompt, type, currentText },
      {
        onSuccess: (data) => {
          setResult(data.content);
        },
      }
    );
  };

  const handleApply = () => {
    if (result) {
      onApply(result);
      setOpen(false);
      setResult(null);
      setPrompt("");
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button 
          variant="outline" 
          size="sm" 
          className="gap-2 text-indigo-600 border-indigo-200 bg-indigo-50 hover:bg-indigo-100 hover:text-indigo-700 hover:border-indigo-300 transition-all shadow-sm"
        >
          <Sparkles className="w-4 h-4" />
          AI Magic
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl font-display">
            <Sparkles className="w-5 h-5 text-indigo-500" />
            Enhance with AI
          </DialogTitle>
          <DialogDescription>
            Use Gemini AI to write a professional {type}. Describe what you want or just click generate to improve existing text.
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid gap-4 py-4">
          <Textarea
            placeholder="E.g. 'Make it more professional', 'Focus on leadership', or 'Write a summary for a Senior React Developer'"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="h-24 resize-none"
          />

          {isPending && (
            <div className="flex items-center justify-center p-8 bg-slate-50 rounded-lg border border-dashed border-slate-200">
              <Loader2 className="w-6 h-6 animate-spin text-indigo-500 mr-2" />
              <span className="text-sm text-slate-500">Gemini is writing...</span>
            </div>
          )}

          {result && !isPending && (
            <div className="space-y-2 animate-in fade-in zoom-in-95 duration-200">
              <label className="text-xs font-semibold uppercase text-slate-500">AI Suggestion</label>
              <div className="p-4 bg-indigo-50/50 border border-indigo-100 rounded-lg text-sm text-slate-800 max-h-[200px] overflow-y-auto">
                {result}
              </div>
            </div>
          )}
        </div>

        <DialogFooter className="gap-2 sm:gap-0">
          <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
          {!result ? (
            <Button 
              onClick={handleGenerate} 
              disabled={isPending || (!prompt && !currentText)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white"
            >
              {isPending ? "Generating..." : "Generate"}
            </Button>
          ) : (
            <div className="flex gap-2 w-full sm:w-auto">
              <Button 
                variant="outline" 
                onClick={handleGenerate}
                disabled={isPending}
              >
                Try Again
              </Button>
              <Button 
                onClick={handleApply}
                className="bg-green-600 hover:bg-green-700 text-white flex-1 sm:flex-none"
              >
                Apply to Resume
              </Button>
            </div>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
