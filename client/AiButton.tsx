import { Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAiGenerate } from "@/hooks/use-resumes";
import { useToast } from "@/hooks/use-toast";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface AiButtonProps {
  type: "summary" | "experience" | "skills";
  context: string;
  onGenerate: (content: string) => void;
  className?: string;
}

export function AiButton({ type, context, onGenerate, className }: AiButtonProps) {
  const { mutate, isPending } = useAiGenerate();
  const { toast } = useToast();

  const handleGenerate = () => {
    if (!context || context.length < 5) {
      toast({
        title: "Input required",
        description: "Please enter some text first so the AI has something to work with.",
        variant: "destructive",
      });
      return;
    }

    mutate(
      { prompt: context, type, currentText: context },
      {
        onSuccess: (data) => {
          onGenerate(data.content);
          toast({
            title: "✨ Magic applied!",
            description: "Your content has been enhanced by AI.",
          });
        },
        onError: () => {
          toast({
            title: "Error",
            description: "Failed to generate AI content. Please try again.",
            variant: "destructive",
          });
        },
      }
    );
  };

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={handleGenerate}
          disabled={isPending}
          className={`text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 ${className}`}
        >
          {isPending ? (
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <Sparkles className="w-4 h-4 mr-2" />
          )}
          {isPending ? "Generating..." : "AI Enhance"}
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        <p>Use AI to improve this section</p>
      </TooltipContent>
    </Tooltip>
  );
}
