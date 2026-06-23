import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  MessageSquare, X, Send, Mic, MicOff, Volume2, VolumeX, 
  ChevronDown, MessageCircle, AlertCircle, Sparkles, HelpCircle,
  User, GraduationCap, FolderGit2, Database, Briefcase, Bot, 
  Layers, Cpu, Play, Check, ShieldCheck, HelpCircle as HelpIcon, ArrowUpRight
} from "lucide-react";
import VirtualAssistant3D from "../canvas/VirtualAssistant3D";

type Message = {
  id: string;
  role: "user" | "model";
  content: string;
  timestamp: Date;
};

type AssistantState = 
  | "idle" 
  | "listening" 
  | "thinking" 
  | "speaking" 
  | "excited" 
  | "happy" 
  | "surprised" 
  | "greeting";

const SUGGESTIONS = [
  "Who is Chit Naing? Tell me his profile.",
  "Which university does he attend?",
  "What projects has Chit Naing done?",
  "Can you tell me details of 'Nimbus Chat'?",
  "What database and backend skills does he have?",
  "What services does Chit Naing provide?"
];

// Helper to assign meaningful icons to initial quick actions
const getSuggestionIcon = (text: string) => {
  const t = text.toLowerCase();
  if (t.includes("who is") || t.includes("profile")) return <User className="w-3.5 h-3.5 text-secondary" />;
  if (t.includes("university") || t.includes("attend")) return <GraduationCap className="w-3.5 h-3.5 text-primary" />;
  if (t.includes("projects") || t.includes("done")) return <FolderGit2 className="w-3.5 h-3.5 text-pink-400" />;
  if (t.includes("nimbus") || t.includes("details")) return <Bot className="w-3.5 h-3.5 text-secondary" />;
  if (t.includes("database") || t.includes("backend")) return <Database className="w-3.5 h-3.5 text-primary" />;
  if (t.includes("services")) return <Briefcase className="w-3.5 h-3.5 text-pink-400" />;
  return <HelpCircle className="w-3.5 h-3.5 text-white/50" />;
};

// Animated Audio Waveform representing state feedbacks
function AudioWaveform({ state }: { state: AssistantState }) {
  const count = 20;
  return (
    <div className="flex items-center justify-center gap-[3px] h-6 px-4 py-2 bg-white/[0.02] border-y border-white/5 relative overflow-hidden">
      {/* Decorative ambient backdrop */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5" />
      
      <div className="flex items-end justify-center gap-[3px] h-3.5 relative z-10 w-full max-w-[200px]">
        {Array.from({ length: count }).map((_, idx) => {
          let delay = idx * 0.05;
          let duration = 0.8;
          let color = "bg-primary";
          let maxHeight = "24px";

          // Modulate heights, timings and color streams based on state
          if (state === "idle") {
            duration = 1.6;
            delay = idx * 0.12;
            color = "bg-white/20";
            maxHeight = "4px";
          } else if (state === "listening") {
            duration = 0.5;
            delay = (idx % 5) * 0.08;
            color = "bg-secondary";
            maxHeight = "20px";
          } else if (state === "thinking") {
            duration = 0.95;
            delay = idx * 0.04;
            color = "bg-primary/60";
            maxHeight = "12px";
          } else if (state === "speaking") {
            duration = 0.45;
            delay = (idx % 6) * 0.07;
            color = "bg-gradient-to-t from-primary to-secondary";
            maxHeight = "22px";
          } else if (state === "excited") {
            duration = 0.3;
            delay = (idx % 4) * 0.05;
            color = "bg-gradient-to-t from-[#ff007f] to-fuchsia-400";
            maxHeight = "26px";
          } else if (state === "happy") {
            duration = 0.6;
            delay = idx * 0.05;
            color = "bg-emerald-400";
            maxHeight = "16px";
          } else if (state === "surprised") {
            duration = 0.8;
            delay = 0;
            color = "bg-amber-400";
            maxHeight = "24px";
          } else if (state === "greeting") {
            duration = 1.0;
            delay = idx * 0.08;
            color = "bg-pink-400";
            maxHeight = "14px";
          }

          return (
            <motion.div
              key={idx}
              className={`w-[2.5px] rounded-full ${color}`}
              initial={{ height: "2px" }}
              animate={state !== "idle" ? {
                height: ["2px", maxHeight, "2px"],
              } : {
                height: ["1px", "4px", "1px"]
              }}
              transition={{
                duration: duration,
                repeat: Infinity,
                delay: delay,
                ease: "easeInOut"
              }}
              style={{
                height: "2px"
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "model",
      content: "Hello! I am Chit's AI representative. Ask me anything about his technical background, university coursework, side projects, or commercial software engineering capabilities.",
      timestamp: new Date()
    }
  ]);
  const [inputVal, setInputVal] = useState("");
  const [assistantState, setAssistantState] = useState<AssistantState>("idle");
  const [isRecording, setIsRecording] = useState(false);
  const [ttsEnabled, setTtsEnabled] = useState(true);
  const [isSpeechSupported, setIsSpeechSupported] = useState(false);
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const speechRecognitionRef = useRef<any>(null);
  const currentUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Core welcome animation greeting lifecycle
  useEffect(() => {
    setAssistantState("greeting");
    const t = setTimeout(() => {
      setAssistantState("idle");
    }, 3800);
    return () => clearTimeout(t);
  }, []);

  // Initialize Speech Recognition & Synthesis references
  useEffect(() => {
    const SpeechRecognitionClass = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognitionClass) {
      setIsSpeechSupported(true);
      const rec = new SpeechRecognitionClass();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = "en-US";

      rec.onstart = () => {
        setAssistantState("listening");
        setIsRecording(true);
      };

      rec.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          setInputVal(transcript);
          sendMessage(transcript);
        }
      };

      rec.onerror = (e: any) => {
        console.error("Speech Recognition Error:", e);
        setIsRecording(false);
        setAssistantState("idle");
      };

      rec.onend = () => {
        setIsRecording(false);
        if (assistantState === "listening") {
          setAssistantState("idle");
        }
      };

      speechRecognitionRef.current = rec;
    }

    return () => {
      cancelTTS();
    };
  }, [assistantState]);

  // Scroll to bottom whenever messages list grows
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, assistantState]);

  // Microphone toggle triggering Speech Recognition
  const toggleRecording = () => {
    if (!speechRecognitionRef.current) return;
    if (isRecording) {
      speechRecognitionRef.current.stop();
    } else {
      cancelTTS(); // Stop talking first
      setAssistantState("surprised");
      setTimeout(() => {
        try {
          speechRecognitionRef.current.start();
        } catch (err) {
          console.warn("Active mic registry retry:", err);
          setAssistantState("listening");
        }
      }, 700);
    }
  };

  // Text-To-Speech function
  const speakTTS = (textString: string) => {
    if (!ttsEnabled || !window.speechSynthesis) {
      // Direct high-fidelity simulated mouth fallback in mute/unsupported modes
      setAssistantState("speaking");
      const duration = Math.max(1600, Math.min(4800, textString.length * 40));
      setTimeout(() => {
        setAssistantState("idle");
      }, duration);
      return;
    }

    cancelTTS();

    const speechText = textString
      .replace(/[#*`_~]/g, "")
      .replace(/\[.*?\]\(.*?\)/g, "");

    const utterance = new SpeechSynthesisUtterance(speechText);
    utterance.lang = "en-US";
    utterance.rate = 1.05;

    const voices = window.speechSynthesis.getVoices();
    const desiredVoice = voices.find(v => 
      v.lang.startsWith("en") && (v.name.includes("Google") || v.name.includes("Natural"))
    ) || voices.find(v => v.lang.startsWith("en"));

    if (desiredVoice) {
      utterance.voice = desiredVoice;
    }

    utterance.onstart = () => {
      setAssistantState("speaking");
    };

    utterance.onend = () => {
      setAssistantState("idle");
    };

    utterance.onerror = () => {
      setAssistantState("idle");
    };

    currentUtteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  const cancelTTS = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    if (assistantState === "speaking") {
      setAssistantState("idle");
    }
  };

  // Main sending handler
  const sendMessage = async (textToSend?: string) => {
    const rawVal = textToSend || inputVal;
    const cleanText = rawVal.trim();
    if (!cleanText) return;

    if (!textToSend) setInputVal("");

    cancelTTS();

    const userMessage: Message = {
      id: Math.random().toString(),
      role: "user",
      content: cleanText,
      timestamp: new Date()
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setAssistantState("thinking");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          messages: updatedMessages.slice(-12).map(m => ({
            role: m.role,
            content: m.content
          }))
        }),
      });

      if (!response.ok) {
        throw new Error("Portfolio AI Core failed to reply.");
      }

      const data = await response.json();
      const assistantReply: Message = {
        id: Math.random().toString(),
        role: "model",
        content: data.response || "I parsed your query but couldn't sync the verbal lines.",
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantReply]);
      setAssistantState("excited");
      setTimeout(() => {
        speakTTS(assistantReply.content);
      }, 1400);

    } catch (err: any) {
      console.error(err);
      const errorReply: Message = {
        id: Math.random().toString(),
        role: "model",
        content: "System connection delay: I'm currently unable to retrieve a response from my AI core. Check your connectivity index or retry shortly.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorReply]);
      setAssistantState("idle");
    }
  };

  // Helper markdown visualizer
  const renderFormattedMarkdown = (text: string) => {
    const lines = text.split("\n");
    return lines.map((line, idx) => {
      let cleanLine = line.trim();
      if (cleanLine.startsWith("###")) {
        return (
          <h4 key={idx} className="text-xs font-bold text-secondary mt-3 mb-1 uppercase tracking-wider font-display flex items-center gap-1.5 border-b border-white/5 pb-1">
            <Sparkles className="w-3.5 h-3.5 text-secondary" />
            {cleanLine.replace("###", "").trim()}
          </h4>
        );
      }
      if (cleanLine.startsWith("####")) {
        return <h5 key={idx} className="text-[11px] font-bold text-white/95 mt-2.5 mb-1 uppercase tracking-tight">{cleanLine.replace("####", "").trim()}</h5>;
      }
      if (cleanLine.startsWith("-") || cleanLine.startsWith("*")) {
        const content = cleanLine.substring(1).trim();
        return (
          <li key={idx} className="ml-3 list-none text-white/80 my-1 text-[11px] leading-relaxed font-sans flex items-start gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-1.5" />
            <span>{parseMarkdownInLine(content)}</span>
          </li>
        );
      }
      if (cleanLine === "") return <div key={idx} className="h-2" />;
      return (
        <p key={idx} className="text-white/85 my-1.5 text-[11.5px] leading-relaxed font-sans">
          {parseMarkdownInLine(line)}
        </p>
      );
    });
  };

  const parseMarkdownInLine = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*|`.*?`)/g);
    return parts.map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={i} className="text-white font-semibold">{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith("`") && part.endsWith("`")) {
        return <code key={i} className="font-mono bg-white/10 text-secondary px-1.5 py-0.5 rounded text-[10px] tracking-wide border border-white/5">{part.slice(1, -1)}</code>;
      }
      return part;
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-[200]">
      <AnimatePresence>
        {!isOpen ? (
          // Minimised Launcher Base
          <motion.button
            key="launcher"
            initial={{ scale: 0.8, opacity: 0, y: 15 }}
            animate={{ 
              scale: 1, 
              opacity: 1, 
              y: [0, -6, 0] 
            }}
            exit={{ scale: 0.8, opacity: 0, y: 15 }}
            transition={{
              type: "spring",
              stiffness: 150,
              damping: 18,
              y: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }}
            onClick={() => setIsOpen(true)}
            className="group relative flex items-center justify-center w-[84px] h-[84px] cursor-pointer"
            role="button"
            aria-label="Open Representative Terminal"
          >
            {/* Glowing Orb Aura Backlighting */}
            <div className="absolute inset-2 rounded-full bg-gradient-to-tr from-primary via-purple-600 to-secondary opacity-65 blur-lg group-hover:opacity-90 group-hover:blur-xl transition-all duration-500 animate-pulse" />

            {/* Futuristic Orbit Ring (Rotating outer deck) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none select-none transition-transform duration-500 group-hover:scale-105" viewBox="0 0 100 100">
              <circle 
                cx="50" 
                cy="50" 
                r="44" 
                fill="none" 
                stroke="url(#orb-grad)" 
                strokeWidth="1.5" 
                strokeDasharray="24 16" 
                className="animate-[spin_16s_linear_infinite]"
              />
              <defs>
                <linearGradient id="orb-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8b5cf6" />
                  <stop offset="50%" stopColor="#ff007f" />
                  <stop offset="100%" stopColor="#00F0FF" />
                </linearGradient>
              </defs>
            </svg>

            {/* Capsule core housing 3D Canvas */}
            <div className="absolute inset-[6px] rounded-full overflow-hidden bg-black/90 border border-white/10 group-hover:border-white/20 transition-all duration-300 flex items-center justify-center shadow-inner">
              <VirtualAssistant3D state={assistantState} />
            </div>

            {/* Compact state ping indicator badge */}
            <div className="absolute bottom-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-black border border-white/15 shadow-md">
              <span className={`h-2.5 w-2.5 rounded-full ${
                assistantState === "listening" ? "bg-red-500 animate-ping" :
                assistantState === "thinking" ? "bg-primary animate-pulse" :
                assistantState === "speaking" ? "bg-secondary" :
                "bg-emerald-500"
              }`} />
            </div>

            {/* Modern floating elegant tooltip */}
            <div className="absolute -top-12 right-0 bg-black/95 backdrop-blur-md border border-white/15 px-3 py-1.5 rounded-xl text-[10px] font-mono uppercase tracking-widest text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap z-50 flex items-center gap-1.5 shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
              <Sparkles className="w-3 h-3 text-secondary animate-pulse" />
              <span>AI Representative</span>
            </div>
          </motion.button>
        ) : (
          // Expanded Ultra-Glassmorphic Chat Terminal
          <motion.div
            key="chat-window"
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ type: "spring", damping: 24, stiffness: 220 }}
            className="w-[360px] md:w-[430px] h-[610px] bg-black/95 md:bg-bg/95 backdrop-blur-3xl border border-white/10 rounded-[32px] overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.85)] border-primary/10 flex flex-col relative"
          >
            {/* Background cyber grid mesh overlay */}
            <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-repeat" 
                 style={{ backgroundImage: 'radial-gradient(circle, white 1.5px, transparent 1.5px)', backgroundSize: '16px 16px' }} 
            />

            {/* Glowing top accent light bar */}
            <div className="absolute top-0 left-12 right-12 h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent blur-[1px] opacity-70" />

            {/* 1. FUTURISTIC HEADER */}
            <div className="relative bg-gradient-to-b from-[#111] via-black/[0.9] to-transparent border-b border-white/5 flex flex-col p-5 pb-4 z-10">
              <div className="flex justify-between items-center">
                
                {/* 3D Core with info side alignment */}
                <div className="flex gap-4 items-center">
                  <div className="relative w-[68px] h-[68px] rounded-2xl border border-white/10 overflow-hidden bg-black/40 flex-shrink-0 shadow-[inset_0_4px_10px_rgba(0,0,0,0.8)] ring-1 ring-white/5">
                    <VirtualAssistant3D state={assistantState} />
                    
                    {/* Corner accents */}
                    <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/25 pointer-events-none" />
                    <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/25 pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white/25 pointer-events-none" />
                    <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/25 pointer-events-none" />
                  </div>

                  <div className="space-y-0.5">
                    <h3 className="text-sm font-semibold text-white tracking-widest uppercase font-display flex items-center gap-2">
                      <span className="bg-gradient-to-r from-white via-white to-secondary text-transparent bg-clip-text">Chit_AI_v3.5</span>
                      <span className="relative flex h-1.5 w-1.5">
                        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                          assistantState === "listening" ? "bg-red-400" :
                          assistantState === "thinking" ? "bg-primary" :
                          assistantState === "speaking" ? "bg-secondary" :
                          "bg-emerald-400"
                        }`} />
                        <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${
                          assistantState === "listening" ? "bg-red-500" :
                          assistantState === "thinking" ? "bg-primary" :
                          assistantState === "speaking" ? "bg-secondary" :
                          "bg-emerald-500"
                        }`} />
                      </span>
                    </h3>
                    
                    <p className="text-[9px] font-mono tracking-widest text-white/50 uppercase flex items-center gap-1">
                      <span className="opacity-40">// REPRESENTATIVE:</span> 
                      <span className="text-secondary font-bold">
                        {assistantState === "listening" ? "Awaiting Speech" :
                         assistantState === "thinking" ? "Analyzing API" :
                         assistantState === "speaking" ? "Active Speech" :
                         "ONLINE / RESPONSIVE"}
                      </span>
                    </p>
                  </div>
                </div>

                {/* Right controls */}
                <div className="flex gap-2 items-center">
                  <button
                    onClick={() => {
                      cancelTTS();
                      setTtsEnabled(!ttsEnabled);
                    }}
                    className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                      ttsEnabled
                        ? "bg-secondary/10 border-secondary/20 text-secondary hover:bg-secondary/15"
                        : "bg-white/5 border-white/5 text-white/40 hover:bg-white/10 hover:text-white"
                    }`}
                    title={ttsEnabled ? "Mute automatic speech back" : "Unmute automatic speech back"}
                  >
                    {ttsEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => {
                      cancelTTS();
                      setIsOpen(false);
                    }}
                    className="p-2.5 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-all cursor-pointer"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </div>

              </div>
            </div>

            {/* Real-time Dynamic Waveform Line Indicator */}
            <AudioWaveform state={assistantState} />

            {/* 2. CHAT SCROLL VIEWPORT */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-5 space-y-5 scroll-smooth relative"
              style={{ scrollbarWidth: "thin" }}
            >
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 15, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`max-w-[85%] rounded-[20px] p-4.5 border text-left shadow-[0_4px_16px_rgba(0,0,0,0.3)] relative group ${
                    m.role === "user"
                      ? "bg-white/[0.04] border-white/10 border-r-secondary/40 border-r-2 rounded-tr-none text-white font-sans"
                      : "bg-primary/[0.03] border-white/5 border-l-primary/40 border-l-2 rounded-tl-none"
                  }`}>
                    {/* Mini Sender Tag */}
                    <div className="flex items-center gap-1.5 mb-1.5 text-[8.5px] font-mono tracking-widest text-white/30 uppercase font-bold select-none">
                      {m.role === "user" ? (
                        <>
                          <User className="w-2.5 h-2.5 text-secondary" />
                          <span>VISITOR</span>
                        </>
                      ) : (
                        <>
                          <Bot className="w-2.5 h-2.5 text-primary" />
                          <span>REPRESENTATIVE</span>
                        </>
                      )}
                    </div>

                    <div className="space-y-1 z-10 relative">
                      {m.role === "model" ? (
                        renderFormattedMarkdown(m.content)
                      ) : (
                        <p className="text-white text-[11.5px] leading-relaxed font-sans">{m.content}</p>
                      )}
                    </div>

                    {/* Timestamp badge */}
                    <span className="text-[7.5px] font-mono tracking-wider text-white/20 uppercase block text-right mt-2 bg-black/30 px-2 py-0.5 rounded-md inline-block ml-auto">
                      {m.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </motion.div>
              ))}

              {/* Loader Dot Pulsing indicator */}
              {assistantState === "thinking" && (
                <div className="flex justify-start">
                  <div className="bg-primary/[0.02] border border-white/5 border-l-primary/30 border-l-2 rounded-2xl rounded-tl-none p-4 max-w-[150px]">
                    <div className="flex gap-1.5 items-center justify-start py-0.5">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]" />
                      <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]" />
                      <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" />
                      <span className="text-[8.5px] font-mono text-white/30 uppercase tracking-widest ml-1 animate-pulse">syncing...</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 3. SUGGESTIONS ACTION DECK (Horizontal carousel) */}
            <div className="p-3 bg-black/40 border-t border-white/5 flex flex-nowrap gap-2 overflow-x-auto scroll-smooth no-scrollbar select-none z-10">
              {SUGGESTIONS.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => sendMessage(s)}
                  onMouseEnter={() => {
                    if (assistantState === "idle") setAssistantState("happy");
                  }}
                  onMouseLeave={() => {
                    if (assistantState === "happy") setAssistantState("idle");
                  }}
                  className="flex-shrink-0 text-[10.5px] font-mono tracking-wider text-slate-300 bg-white/[0.02] hover:bg-white/[0.08] hover:text-white border border-white/5 hover:border-secondary/30 px-4 py-2 rounded-full transition-all duration-300 cursor-pointer whitespace-nowrap flex items-center gap-1.5 hover:shadow-[0_0_15px_rgba(0,240,255,0.08)] hover:-translate-y-0.5"
                >
                  {getSuggestionIcon(s)}
                  <span>{s}</span>
                </button>
              ))}
            </div>

            {/* 4. UTILITY INPUT TERMINAL BOARD */}
            <div className="p-4 bg-gradient-to-t from-[#080808] to-black border-t border-white/5 flex flex-col gap-3 z-10">
              <div className="flex gap-3.5 items-center">
                
                {/* Micro dictation launcher input */}
                {isSpeechSupported && (
                  <button
                    onClick={toggleRecording}
                    className={`p-3 rounded-2xl border flex-shrink-0 transition-all duration-300 cursor-pointer hover:scale-105 ${
                      isRecording
                        ? "bg-red-500/20 border-red-500/40 text-red-400 animate-pulse shadow-[0_0_15px_rgba(239,68,68,0.25)]"
                        : "bg-white/5 border-white/5 hover:bg-white/10 text-white/40 hover:text-white"
                    }`}
                    title={isRecording ? "Mute listening voice deck" : "Trigger microphone voice input"}
                    aria-label={isRecording ? "Mute" : "Unmute"}
                  >
                    {isRecording ? <MicOff className="w-[15px] h-[15px]" /> : <Mic className="w-[15px] h-[15px]" />}
                  </button>
                )}

                {/* Input frame capsule wrapper */}
                <div className="flex-1 relative flex items-center">
                  <span className="absolute left-3.5 text-white/20 text-xs font-mono select-none">&gt;</span>
                  <input
                    type="text"
                    placeholder={isRecording ? "Listening closely..." : "Message Chit's Core Assistant..."}
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") sendMessage();
                    }}
                    disabled={isRecording}
                    className="w-full bg-white/[0.03] hover:bg-white/[0.05] focus:bg-white/[0.04] border border-white/10 rounded-2xl pl-8 pr-4 py-3 text-[11.5px] text-white placeholder-white/20 focus:outline-none focus:border-primary/50 hover:border-white/20 transition-all font-sans"
                  />
                </div>

                {/* Action trigger button */}
                <button
                  onClick={() => sendMessage()}
                  disabled={isRecording || !inputVal.trim()}
                  className="p-3 bg-gradient-to-r from-primary to-purple-600 hover:from-primary-hover hover:to-purple-700 border border-primary/20 rounded-2xl flex items-center justify-center text-white disabled:bg-white/5 disabled:border-transparent disabled:text-white/20 transition-all duration-300 cursor-pointer hover:scale-105 shadow-[0_4px_15px_rgba(139,92,246,0.25)]"
                >
                  <Send className="w-[15px] h-[15px]" />
                </button>
              </div>
              
              {/* Privacy compliance informational deck footer */}
              <div className="flex justify-between items-center px-1 text-[8px] font-mono text-white/25 uppercase tracking-widest leading-none">
                <span>Model index: Gemini-3.5-Flash</span>
                <span className="flex items-center gap-1"><Sparkles className="w-2.5 h-2.5 text-secondary animate-pulse" /> security verified</span>
              </div>
            </div>
            
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
