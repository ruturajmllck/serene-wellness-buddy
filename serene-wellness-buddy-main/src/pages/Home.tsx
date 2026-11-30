import { Heart, Brain, Building2, Gamepad2, Trophy, FileQuestion } from "lucide-react";
import { Link } from "react-router-dom";

const Home = () => {
  const menuItems = [
    {
      icon: Heart,
      title: "Healthy Habits",
      description: "Daily wellness tips & goals",
      path: "/habits",
      color: "wellness-mint"
    },
    {
      icon: Building2,
      title: "Hospital Explorer",
      description: "Virtual tour & info",
      path: "/hospital",
      color: "wellness-lavender"
    },
    {
      icon: Brain,
      title: "Games",
      description: "Fun stress-busting activities",
      path: "/games",
      color: "wellness-peach"
    },
    {
      icon: Trophy,
      title: "Rewards",
      description: "Your achievements & badges",
      path: "/rewards",
      color: "wellness-blue"
    },
    {
      icon: FileQuestion,
      title: "Medical Quiz",
      description: "Test your health knowledge",
      path: "/quiz",
      color: "wellness-sage"
    }
  ];

  const quotes = [
    "Every small step forward is progress! 🌱",
    "You're stronger than you know! 💪",
    "Healing happens one day at a time 🌸",
    "Your wellness journey matters ✨",
    "Taking care of yourself is an act of love 💕"
  ];

  const todaysQuote = quotes[Math.floor(Math.random() * quotes.length)];

  return (
    <div className="p-4 max-w-md mx-auto space-y-6">
      {/* Welcome Section */}
      <div className="wellness-card text-center space-y-4">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-hero rounded-full animate-float">
          <Heart className="w-8 h-8 text-white" />
        </div>
        
        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-foreground">
            Hello there! 👋
          </h1>
          <p className="text-muted-foreground">
            Welcome back to your wellness journey
          </p>
        </div>
        
        {/* Quote of the day */}
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-4 border border-primary/20">
          <p className="text-sm text-foreground font-medium">
            {todaysQuote}
          </p>
        </div>
      </div>

      {/* Main Menu Grid */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-foreground px-2">
          What would you like to do today?
        </h2>
        
        <div className="grid grid-cols-2 gap-4">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className="wellness-card group text-center space-y-3 hover:scale-105 transition-transform duration-300"
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 ${item.color} rounded-xl group-hover:animate-gentle-bounce`}>
                  <IconComponent className="w-6 h-6 text-white" />
                </div>
                
                <div className="space-y-1">
                  <h3 className="font-semibold text-sm text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="wellness-card">
        <h3 className="font-semibold text-foreground mb-3">Quick Actions</h3>
        <div className="flex gap-3">
          <Link
            to="/bot"
            className="flex-1 bg-gradient-to-r from-primary to-accent text-white rounded-xl p-3 text-center text-sm font-medium hover:scale-105 transition-transform"
          >
            💬 Chat with Bot
          </Link>
          <Link
            to="/exercise"
            className="flex-1 bg-gradient-to-r from-secondary to-wellness-lavender text-white rounded-xl p-3 text-center text-sm font-medium hover:scale-105 transition-transform"
          >
            🏃‍♀️ Exercise
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;