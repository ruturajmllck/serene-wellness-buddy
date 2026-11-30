import { useState } from "react";
import { Send, Heart, BookOpen, Smile, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

const BotAssistant = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hello! I'm your wellness buddy! 😊 How can I help you today?",
      isBot: true,
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState("");

  const quickActions = [
    { icon: Heart, text: "Remind Me", color: "wellness-mint" },
    { icon: BookOpen, text: "Teach Me", color: "wellness-lavender" },
    { icon: Smile, text: "Cheer Me Up", color: "wellness-peach" }
  ];

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");

    // Simulate bot response
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: generateBotResponse(inputValue),
        isBot: true,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  const generateBotResponse = (userInput: string): string => {
    const responses = {
      remind: "I'll help you set up reminders! 💊 When would you like me to remind you about your medication?",
      teach: "Here's something interesting! 🧠 Did you know that drinking water first thing in the morning can boost your metabolism by 30%?",
      cheer: "You're doing amazing! 🌟 Every step you take towards better health is a victory worth celebrating!",
      default: "That's great to hear! I'm here to support you on your wellness journey. How else can I help? 💫"
    };

    const input = userInput.toLowerCase();
    if (input.includes("remind") || input.includes("medication")) return responses.remind;
    if (input.includes("teach") || input.includes("learn")) return responses.teach;
    if (input.includes("cheer") || input.includes("sad") || input.includes("down")) return responses.cheer;
    return responses.default;
  };

  const handleQuickAction = (action: string) => {
    setInputValue(action);
    handleSendMessage();
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] max-w-md mx-auto p-4">
      {/* Bot Avatar Header */}
      <div className="wellness-card text-center mb-4">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-hero rounded-full animate-float mb-3">
          <Bot className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-xl font-bold text-foreground">Wellness Bot</h1>
        <p className="text-sm text-muted-foreground">Your caring AI companion</p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.isBot ? "justify-start" : "justify-end"}`}
          >
            <div
              className={`max-w-[80%] p-3 rounded-2xl ${
                message.isBot
                  ? "bg-gradient-to-r from-primary/10 to-accent/10 text-foreground"
                  : "bg-gradient-to-r from-primary to-accent text-white"
              }`}
            >
              <p className="text-sm">{message.text}</p>
              <span className="text-xs opacity-70 mt-1 block">
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="flex gap-2 mb-4">
        {quickActions.map((action) => {
          const IconComponent = action.icon;
          return (
            <Button
              key={action.text}
              variant="outline"
              size="sm"
              onClick={() => handleQuickAction(action.text)}
              className="flex-1 rounded-xl border-primary/20 hover:bg-primary/10"
            >
              <IconComponent className="w-4 h-4 mr-2" />
              {action.text}
            </Button>
          );
        })}
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <Input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 rounded-xl border-primary/20 focus:border-primary"
          onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
        />
        <Button
          onClick={handleSendMessage}
          className="wellness-button p-3 rounded-xl"
          disabled={!inputValue.trim()}
        >
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};

export default BotAssistant;