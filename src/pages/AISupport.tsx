import { useState, useRef, useEffect } from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Send, 
  Bot, 
  User,
  Sparkles,
  RotateCw,
  Copy,
  ThumbsUp,
  ThumbsDown
} from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const AISupport = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hello! I'm your AI business assistant. I can help you with inventory management, financial queries, business insights, and troubleshooting common issues. How can I assist you today?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const suggestedQuestions = [
    "What's my current inventory status?",
    "Show me this month's revenue breakdown",
    "Which products need restocking?",
    "Analyze my cash flow trends",
  ];

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const responses: Record<string, string> = {
        inventory: "Based on my analysis, you have 3,456 items in inventory across 12 categories. Electronics are performing well, but I notice that Tablets are running low at only 45 units (56% of optimal level). I recommend placing a reorder of at least 35 units to meet projected demand for the next 30 days.",
        revenue: "Your revenue for this month stands at $67,420, which is 12.5% higher than last month. The Electronics category contributes 45% of total revenue, followed by Furniture at 28%. I notice that weekends show 23% higher sales volume - consider running targeted promotions during weekdays to balance the distribution.",
        restock: "Here are the products that need immediate restocking:\n\n1. **Tablets** - Current: 45 units, Optimal: 80 units (Urgent)\n2. **Wireless Earbuds** - Current: 28 units, Optimal: 50 units\n3. **Smart Watches** - Current: 15 units, Optimal: 30 units\n\nI recommend prioritizing Tablets as they have the highest turnover rate.",
        cash: "Your cash flow analysis shows:\n\n• **Inflow this month:** $78,500\n• **Outflow this month:** $52,300\n• **Net cash flow:** +$26,200\n\nPositive trend! Your receivables are collected within an average of 12 days, which is excellent. Consider negotiating longer payment terms with suppliers to improve working capital further.",
      };

      let response = "I understand you're asking about your business. Let me analyze that for you...\n\nBased on your current data, I can see that your business is performing well overall. Would you like me to provide more specific insights about inventory, revenue, or cash flow?";

      const lowerInput = input.toLowerCase();
      if (lowerInput.includes("inventory") || lowerInput.includes("stock")) {
        response = responses.inventory;
      } else if (lowerInput.includes("revenue") || lowerInput.includes("sales")) {
        response = responses.revenue;
      } else if (lowerInput.includes("restock") || lowerInput.includes("need")) {
        response = responses.restock;
      } else if (lowerInput.includes("cash") || lowerInput.includes("flow")) {
        response = responses.cash;
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <DashboardLayout activeTab="ai-support">
      <div className="h-[calc(100vh-140px)] flex flex-col">
        <Card className="flex-1 flex flex-col shadow-soft border-border/50 overflow-hidden">
          <CardHeader className="border-b border-border">
            <CardTitle className="font-display text-xl flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-accent" />
              AI Business Assistant
            </CardTitle>
          </CardHeader>
          
          <CardContent className="flex-1 flex flex-col p-0">
            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-4 ${message.role === "user" ? "flex-row-reverse" : ""}`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      message.role === "assistant"
                        ? "bg-secondary text-card"
                        : "bg-primary text-primary-foreground"
                    }`}
                  >
                    {message.role === "assistant" ? (
                      <Bot className="w-5 h-5" />
                    ) : (
                      <User className="w-5 h-5" />
                    )}
                  </div>
                  <div
                    className={`max-w-[70%] ${
                      message.role === "user" ? "text-right" : ""
                    }`}
                  >
                    <div
                      className={`rounded-2xl px-5 py-4 ${
                        message.role === "assistant"
                          ? "bg-muted text-foreground"
                          : "bg-primary text-primary-foreground"
                      }`}
                    >
                      <p className="whitespace-pre-wrap text-[15px] leading-relaxed">
                        {message.content}
                      </p>
                    </div>
                    {message.role === "assistant" && (
                      <div className="flex items-center gap-2 mt-2 text-muted-foreground">
                        <button className="p-1.5 hover:bg-muted rounded-lg transition-colors">
                          <Copy className="w-4 h-4" />
                        </button>
                        <button className="p-1.5 hover:bg-muted rounded-lg transition-colors">
                          <ThumbsUp className="w-4 h-4" />
                        </button>
                        <button className="p-1.5 hover:bg-muted rounded-lg transition-colors">
                          <ThumbsDown className="w-4 h-4" />
                        </button>
                        <button className="p-1.5 hover:bg-muted rounded-lg transition-colors">
                          <RotateCw className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-secondary text-card flex items-center justify-center">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div className="bg-muted rounded-2xl px-5 py-4">
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Suggested Questions */}
            {messages.length === 1 && (
              <div className="px-6 pb-4">
                <p className="text-sm text-muted-foreground mb-3">Try asking:</p>
                <div className="flex flex-wrap gap-2">
                  {suggestedQuestions.map((question) => (
                    <button
                      key={question}
                      onClick={() => setInput(question)}
                      className="px-4 py-2 rounded-full bg-muted text-sm text-foreground hover:bg-muted/80 transition-colors"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Area */}
            <div className="p-6 border-t border-border bg-card">
              <div className="flex items-center gap-4">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask me anything about your business..."
                  className="flex-1 h-12 text-base"
                />
                <Button onClick={handleSend} variant="hero" size="icon" className="h-12 w-12">
                  <Send className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default AISupport;
