import { Trophy, Star, Heart, Zap } from "lucide-react";

const Rewards = () => {
  const badges = [
    { id: "1", name: "Punctual Pill Taker", icon: Heart, earned: true, color: "wellness-mint" },
    { id: "2", name: "Healthy Eater", icon: Star, earned: true, color: "wellness-peach" },
    { id: "3", name: "Happy Mind", icon: Zap, earned: false, color: "wellness-blue" },
    { id: "4", name: "Exercise Champion", icon: Trophy, earned: false, color: "wellness-lavender" }
  ];

  return (
    <div className="p-4 max-w-md mx-auto space-y-6">
      <div className="wellness-card text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-hero rounded-full animate-sparkle mb-4">
          <Trophy className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-2">Your Rewards</h1>
        <p className="text-muted-foreground">Celebrate your wellness journey!</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {badges.map((badge) => {
          const IconComponent = badge.icon;
          return (
            <div key={badge.id} className={`wellness-card text-center ${badge.earned ? 'animate-pulse-soft' : 'opacity-50'}`}>
              <div className={`inline-flex items-center justify-center w-12 h-12 ${badge.color} rounded-xl mb-3`}>
                <IconComponent className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-sm text-foreground">{badge.name}</h3>
              <p className="text-xs text-muted-foreground mt-1">
                {badge.earned ? "Earned! 🎉" : "Keep going!"}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Rewards;