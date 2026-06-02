import { countWords, countChars } from "@/lib/utils";

interface WordCounterProps {
  text: string;
  maxChars?: number;
}

export default function WordCounter({ text, maxChars = 5000 }: WordCounterProps) {
  const words = countWords(text);
  const chars = countChars(text);
  const pct = Math.min((chars / maxChars) * 100, 100);
  const isNearLimit = pct > 80;

  return (
    <div className="flex items-center gap-4 text-xs text-slate-400 dark:text-slate-500">
      <span>{words} palabras</span>
      <span className={isNearLimit ? "text-amber-500 font-medium" : ""}>
        {chars}/{maxChars} caracteres
      </span>
      {isNearLimit && (
        <div className="flex-1 max-w-20 h-1.5 bg-surface-200 dark:bg-surface-700 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all"
            style={{ width: `${pct}%`, background: pct > 95 ? "#ef4444" : "#f59e0b" }}
          />
        </div>
      )}
    </div>
  );
}
