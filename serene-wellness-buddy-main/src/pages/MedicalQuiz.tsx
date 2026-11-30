import { Brain, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const MedicalQuiz = () => {
  const question = {
    text: "How many glasses of water should you drink daily?",
    options: ["4-6 glasses", "8-10 glasses", "12+ glasses", "Only when thirsty"],
    correct: 1
  };

  return (
    <div className="p-4 max-w-md mx-auto space-y-6">
      <div className="wellness-card text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-hero rounded-full animate-gentle-bounce mb-4">
          <Brain className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-2">Medical Quiz</h1>
        <p className="text-muted-foreground">Test your health knowledge</p>
      </div>

      <div className="wellness-card">
        <h3 className="font-semibold text-foreground mb-4">{question.text}</h3>
        <div className="space-y-3">
          {question.options.map((option, index) => (
            <Button key={index} variant="outline" className="w-full text-left justify-start">
              {option}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MedicalQuiz;