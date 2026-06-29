import { useLanguage } from "@/contexts/LanguageContext";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send, Loader2, MessageCircle, Link as LinkIcon } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  role: "user" | "assistant";
  content: string | any;
  timestamp: number;
}

export default function Chat() {
  const { t } = useLanguage();
  const [sessionId, setSessionId] = useState<string>("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [url, setUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const startSession = trpc.chat.startSession.useMutation();
  const sendMessage = trpc.chat.sendMessage.useMutation();
  const getHistory = trpc.chat.getHistory.useQuery(
    { sessionId },
    { enabled: !!sessionId }
  );

  // Initialize session
  useEffect(() => {
    startSession.mutate(undefined, {
      onSuccess: (data) => {
        setSessionId(data.sessionId);
      },
    });
  }, []);

  // Load history
  useEffect(() => {
    if (getHistory.data) {
      setMessages(getHistory.data as Message[]);
    }
  }, [getHistory.data]);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim() || !sessionId || isLoading) return;

    const userMessage = input;
    const userUrl = url;

    // Clear inputs
    setInput("");
    setUrl("");

    // Add user message to UI
    const newUserMessage: Message = {
      role: "user",
      content: userMessage,
      timestamp: Date.now(),
    };
    setMessages((prev) => [...prev, newUserMessage]);

    setIsLoading(true);

    try {
      sendMessage.mutate(
        {
          sessionId,
          message: userMessage,
          url: userUrl || undefined,
        },
        {
          onSuccess: (data) => {
            const assistantMessage: Message = {
              role: "assistant",
              content: data.response,
              timestamp: Date.now(),
            };
            setMessages((prev) => [...prev, assistantMessage]);
          },
          onError: (error) => {
            console.error("Error sending message:", error);
          },
          onSettled: () => {
            setIsLoading(false);
          },
        }
      );
    } catch (error) {
      console.error("Error:", error);
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">{t("chat.title")}</h1>
                <p className="text-muted-foreground">
                  Get AI-powered recommendations and tech guidance
                </p>
              </div>
            </div>
          </div>

          {/* Chat Container */}
          <Card className="flex flex-col h-[600px] overflow-hidden">
            {/* Messages Area */}
            <ScrollArea className="flex-1 p-6">
              <div className="space-y-4">
                {messages.length === 0 && (
                  <div className="h-full flex items-center justify-center text-center">
                    <div>
                      <MessageCircle className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                      <p className="text-muted-foreground">
                        Start a conversation! Ask me about tech topics, tools, or best practices.
                      </p>
                    </div>
                  </div>
                )}

                <AnimatePresence>
                  {messages.map((message, index) => {
                    const content = typeof message.content === 'string' ? message.content : JSON.stringify(message.content);
                    return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className={`flex ${
                        message.role === "user" ? "justify-end" : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-xs lg:max-w-md xl:max-w-lg px-4 py-3 rounded-lg ${
                          message.role === "user"
                            ? "bg-purple-600 text-white rounded-br-none"
                            : "bg-muted text-foreground rounded-bl-none"
                        }`}
                      >
                        <p className="text-sm leading-relaxed">{content}</p>
                        <span className="text-xs opacity-70 mt-1 block">
                          {new Date(message.timestamp).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </div>
                    </motion.div>
                  );
                  })}
                </AnimatePresence>

                {isLoading && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-start"
                  >
                    <div className="bg-muted px-4 py-3 rounded-lg rounded-bl-none flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span className="text-sm text-muted-foreground">Thinking...</span>
                    </div>
                  </motion.div>
                )}

                <div ref={scrollRef} />
              </div>
            </ScrollArea>

            {/* Input Area */}
            <div className="border-t border-border p-4 bg-card/50">
              <div className="space-y-3">
                {/* URL Input */}
                <div className="flex gap-2">
                  <div className="flex-1 relative">
                    <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Paste a URL (optional)"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      disabled={isLoading}
                      className="pl-10"
                    />
                  </div>
                </div>

                {/* Message Input */}
                <div className="flex gap-2">
                  <Input
                    placeholder={t("chat.placeholder")}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                    disabled={isLoading}
                    className="flex-1"
                  />
                  <Button
                    onClick={handleSendMessage}
                    disabled={!input.trim() || isLoading}
                    className="gap-2"
                  >
                    {isLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                    {t("chat.send")}
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Tips */}
          <div className="mt-6 grid md:grid-cols-3 gap-4">
            {[
              "Ask about tech stacks and best practices",
              "Share URLs for analysis and recommendations",
              "Get personalized learning paths",
            ].map((tip, i) => (
              <Card key={i} className="p-4">
                <p className="text-sm text-muted-foreground">{tip}</p>
              </Card>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
