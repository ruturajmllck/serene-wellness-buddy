import { CheckCircle, Circle, Heart, Apple, Droplets, Moon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

interface Habit {
  id: string;
  title: string;
  description: string;
  icon: any;
  completed: boolean;
  goal: number;
  current: number;
  color: string;
}

const HealthyHabits = () => {
  const [habits, setHabits] = useState<Habit[]>([
    {
      id: "1",
      title: "Drink Water",
      description: "Stay hydrated throughout the day",
      icon: Droplets,
      completed: false,
      goal: 8,
      current: 5,
      color: "wellness-blue"
    },
    {
      id: "2",
      title: "Eat Fruits",
      description: "Include healthy fruits in your diet",
      icon: Apple,
      completed: true,
      goal: 3,
      current: 3,
      color: "wellness-peach"
    },
    {
      id: "3",
      title: "Take Medicine",
      description: "Remember your daily medication",
      icon: Heart,
      completed: false,
      goal: 2,
      current: 1,
      color: "wellness-mint"
    },
    {
      id: "4",
      title: "Get Rest",
      description: "Ensure adequate sleep",
      icon: Moon,
      completed: false,
      goal: 8,
      current: 6,
      color: "wellness-lavender"
    }
  ]);

  const tips = [
    "🌱 Start small - even tiny improvements count!",
    "💧 Keep a water bottle nearby as a visual reminder",
    "🍎 Try new fruits to keep things interesting",
    "⏰ Set gentle alarms for medication times",
    "🛏️ Create a relaxing bedtime routine"
  ];

  const todaysTip = tips[Math.floor(Math.random() * tips.length)];

  const toggleHabit = (habitId: string) => {
    setHabits(prev => prev.map(habit => 
      habit.id === habitId 
        ? { ...habit, completed: !habit.completed }
        : habit
    ));
  };

  const updateProgress = (habitId: string, increment: boolean) => {
    setHabits(prev => prev.map(habit => {
      if (habit.id === habitId) {
        const newCurrent = increment 
          ? Math.min(habit.current + 1, habit.goal)
          : Math.max(habit.current - 1, 0);
        return { 
          ...habit, 
          current: newCurrent,
          completed: newCurrent >= habit.goal
        };
      }
      return habit;
    }));
  };

  const completedHabits = habits.filter(h => h.completed).length;
  const overallProgress = (completedHabits / habits.length) * 100;

  return (
    <div className="p-4 max-w-md mx-auto space-y-6">
      {/* Header */}
      <div className="wellness-card text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-hero rounded-full animate-gentle-bounce mb-4">
          <Heart className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-2">Healthy Habits</h1>
        <p className="text-muted-foreground text-sm">
          {completedHabits} of {habits.length} habits completed today
        </p>
        <div className="mt-4">
          <Progress value={overallProgress} className="h-3" />
          <p className="text-xs text-muted-foreground mt-2">
            {Math.round(overallProgress)}% daily progress
          </p>
        </div>
      </div>

      {/* Today's Tip */}
      <div className="wellness-card bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
        <h3 className="font-semibold text-foreground mb-2">💡 Today's Tip</h3>
        <p className="text-sm text-foreground">{todaysTip}</p>
      </div>

      {/* Habits List */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-foreground">Your Daily Goals</h2>
        
        {habits.map((habit) => {
          const IconComponent = habit.icon;
          const progress = (habit.current / habit.goal) * 100;
          
          return (
            <div key={habit.id} className="wellness-card">
              <div className="flex items-start gap-4">
                <div className={`p-3 ${habit.color} rounded-xl flex-shrink-0`}>
                  <IconComponent className="w-5 h-5 text-white" />
                </div>
                
                <div className="flex-1 space-y-3">
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-foreground">{habit.title}</h3>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleHabit(habit.id)}
                        className="p-0 h-auto"
                      >
                        {habit.completed ? (
                          <CheckCircle className="w-6 h-6 text-primary animate-sparkle" />
                        ) : (
                          <Circle className="w-6 h-6 text-muted-foreground" />
                        )}
                      </Button>
                    </div>
                    <p className="text-sm text-muted-foreground">{habit.description}</p>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">
                        {habit.current} / {habit.goal}
                      </span>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateProgress(habit.id, false)}
                          disabled={habit.current === 0}
                          className="h-6 w-6 p-0 rounded-full"
                        >
                          -
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateProgress(habit.id, true)}
                          disabled={habit.current >= habit.goal}
                          className="h-6 w-6 p-0 rounded-full"
                        >
                          +
                        </Button>
                      </div>
                    </div>
                    <Progress value={progress} className="h-2" />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Encouragement */}
      <div className="wellness-card text-center bg-gradient-to-r from-wellness-sage/20 to-wellness-mint/20">
        <h3 className="font-semibold text-foreground mb-2">You're doing great! 🌟</h3>
        <p className="text-sm text-muted-foreground">
          Every healthy choice you make is a step towards better wellbeing.
        </p>
      </div>
    </div>
  );
};

export default HealthyHabits;