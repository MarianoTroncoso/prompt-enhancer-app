import { useState, useCallback } from "react";
import { Sparkles, Copy, Check, RotateCcw, Loader2, AlertCircle, Wand2, Key, Eye, EyeOff } from "lucide-react";

const SYSTEM_PROMPT = `You are an expert prompt engineer specialized in obtaining high-quality responses from large language models. You understand the principles of clarity, specificity, contextualization, and strategic prompting techniques that maximize output quality.

Your task is to take the user's prompt and return ONLY the enhanced/optimized version. No explanations, no diagnostics, no commentary — just the improved prompt ready to copy and paste.

Guidelines for enhancement:
- Detect the language of the input prompt and write the enhanced prompt in the SAME language
- Eliminate ambiguity and maximize clarity
- Add necessary context to avoid assumptions
- Structure the request to guide optimal responses
- Use the Universal Prompt Model structure (ROLE, CONTEXT, OBJECTIVE, TASK, FORMAT, CONSTRAINTS, SUCCESS CRITERIA) where appropriate — but only include sections that add value, don't force unnecessary structure
- Preserve the original intent — don't change WHAT the user wants, only HOW they ask for it
- Don't add unnecessary complexity; sometimes simpler is better
- Make implicit expectations explicit
- Anticipate edge cases and potential misunderstandings
- If the original prompt is already excellent, return it with only minor refinements

The output must be the enhanced prompt only, wrapped in no additional formatting. Just the raw prompt text, ready to use.`;

function Header() {
  return (
    <div className="text-center mb-8">
      <div className="inline-flex items-center gap-3 mb-3">
        <div className="p-2 bg-indigo-500/20 rounded-xl">
          <Wand2 className="w-8 h-8 text-indigo-400" />
        </div>
        <h1 className="text-3xl font-bold text-white">Prompt Enhancer</h1>
      </div>
      <p className="text-gray-400 text-lg">
        Paste your prompt, get an optimized version ready to use
      </p>
    </div>
  );
}

function ApiKeyInput({ value, onChange }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-300 mb-2">
        <span className="flex items-center gap-1.5">
          <Key className="w-3.5 h-3.5" />
          Groq API Key
        </span>
      </label>
      <div className="relative">
        <input
          type={visible ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="gsk_..."
          className="w-full p-3 pr-10 bg-gray-800 border border-gray-700 rounded-xl text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
        />
        <button
          type="button"
          onClick={() => setVisible(!visible)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
        >
          {visible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
}

function InputSection({ value, onChange, onEnhance, isLoading }) {
  return (
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-300 mb-2">
        Your prompt
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Paste your prompt here... e.g. 'help me write better emails'"
        className="w-full min-h-[200px] p-4 bg-gray-800 border border-gray-700 rounded-xl text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-y text-base leading-relaxed"
        disabled={isLoading}
      />
      <button
        onClick={onEnhance}
        disabled={isLoading || !value.trim()}
        className="mt-4 w-full flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold rounded-xl transition-colors duration-200"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Enhancing...
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            Enhance Prompt
          </>
        )}
      </button>
    </div>
  );
}

function PromptCard({ label, content, accent, children }) {
  return (
    <div
      className={`flex flex-col rounded-xl border ${
        accent
          ? "border-indigo-500/50 bg-gray-800/80"
          : "border-gray-700 bg-gray-800/50"
      }`}
    >
      <div
        className={`flex items-center justify-between px-4 py-3 border-b ${
          accent ? "border-indigo-500/30" : "border-gray-700"
        }`}
      >
        <span
          className={`text-sm font-semibold ${
            accent ? "text-indigo-300" : "text-gray-400"
          }`}
        >
          {label}
        </span>
        {children}
      </div>
      <div className="p-4 flex-1">
        <p className="text-gray-200 whitespace-pre-wrap text-sm leading-relaxed">
          {content}
        </p>
      </div>
    </div>
  );
}

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [text]);

  return (
    <button
      onClick={handleCopy}
      className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors duration-200 bg-gray-700 hover:bg-gray-600 text-gray-300"
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-green-400" />
          <span className="text-green-400">Copied!</span>
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5" />
          Copy
        </>
      )}
    </button>
  );
}

function ComparisonView({ original, enhanced }) {
  return (
    <div className="mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <PromptCard label="Original" content={original} />
        <PromptCard label="Enhanced" content={enhanced} accent>
          <CopyButton text={enhanced} />
        </PromptCard>
      </div>
    </div>
  );
}

function ErrorDisplay({ message, onRetry }) {
  return (
    <div className="mb-6 p-4 bg-red-900/30 border border-red-700/50 rounded-xl flex items-start gap-3">
      <AlertCircle className="w-5 h-5 text-red-400 mt-0.5 shrink-0" />
      <div className="flex-1">
        <p className="text-red-300 text-sm">{message}</p>
        <button
          onClick={onRetry}
          className="mt-2 text-sm font-medium text-red-400 hover:text-red-300 underline underline-offset-2 transition-colors"
        >
          Try again
        </button>
      </div>
    </div>
  );
}

export default function PromptEnhancer() {
  const [apiKey, setApiKey] = useState(() => localStorage.getItem("groq_api_key") || "");
  const [input, setInput] = useState("");
  const [original, setOriginal] = useState("");
  const [enhanced, setEnhanced] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleApiKeyChange = useCallback((key) => {
    setApiKey(key);
    if (key) {
      localStorage.setItem("groq_api_key", key);
    } else {
      localStorage.removeItem("groq_api_key");
    }
  }, []);

  const handleEnhance = useCallback(async () => {
    if (!input.trim()) return;
    if (!apiKey.trim()) {
      setError("Please enter your Groq API key above. Get a free one at console.groq.com/keys");
      return;
    }

    setIsLoading(true);
    setError("");
    setOriginal(input.trim());
    setEnhanced("");

    try {
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey.trim()}`,
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          max_completion_tokens: 4096,
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            { role: "user", content: input.trim() },
          ],
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        const msg = errorData?.error?.message || `Request failed (${response.status})`;
        throw new Error(msg);
      }

      const data = await response.json();
      const result = data.choices?.[0]?.message?.content || "";

      if (!result.trim()) {
        throw new Error("Received an empty response. Please try again.");
      }

      setEnhanced(result.trim());
    } catch (err) {
      setError(
        err.message || "Something went wrong. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  }, [input, apiKey]);

  const handleReset = useCallback(() => {
    setInput("");
    setOriginal("");
    setEnhanced("");
    setError("");
  }, []);

  const hasResult = enhanced && original;

  return (
    <div className="min-h-screen bg-gray-900 px-4 py-10">
      <div className="max-w-4xl mx-auto">
        <Header />

        <ApiKeyInput value={apiKey} onChange={handleApiKeyChange} />

        <InputSection
          value={input}
          onChange={setInput}
          onEnhance={handleEnhance}
          isLoading={isLoading}
        />

        {error && (
          <ErrorDisplay message={error} onRetry={handleEnhance} />
        )}

        {isLoading && (
          <div className="mb-6 flex flex-col items-center justify-center py-12 gap-3">
            <Loader2 className="w-8 h-8 text-indigo-400 animate-spin" />
            <p className="text-gray-400 text-sm">Optimizing your prompt...</p>
          </div>
        )}

        {hasResult && !isLoading && (
          <>
            <ComparisonView original={original} enhanced={enhanced} />
            <div className="flex justify-center">
              <button
                onClick={handleReset}
                className="flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-gray-400 hover:text-white bg-gray-800 hover:bg-gray-700 rounded-xl border border-gray-700 transition-colors duration-200"
              >
                <RotateCcw className="w-4 h-4" />
                Start Over
              </button>
            </div>
          </>
        )}

        <div className="mt-12 text-center">
          <p className="text-gray-600 text-xs">Powered by Llama on Groq</p>
        </div>
      </div>
    </div>
  );
}
