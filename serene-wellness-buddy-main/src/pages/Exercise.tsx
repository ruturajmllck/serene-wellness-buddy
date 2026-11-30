import { Play, Heart, Music, Dumbbell } from "lucide-react";

const Exercise = () => {
  const tabs = ["Physio", "Motivation", "Mood Music"];
  
  return (
    <div className="p-4 max-w-md mx-auto space-y-6">
      <div className="wellness-card text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-hero rounded-full animate-float mb-4">
          <Dumbbell className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-2">Exercise & Motivation</h1>
        <p className="text-muted-foreground">Stay active and inspired</p>
      </div>

      <div className="flex gap-2 mb-4">
        {tabs.map((tab, index) => (
          <button key={tab} className={`flex-1 py-2 px-3 rounded-xl text-sm font-medium ${index === 0 ? 'wellness-button' : 'bg-muted text-muted-foreground'}`}>
            {tab}
          </button>
        ))}
      </div>

      <div className="wellness-card">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-wellness-mint rounded-xl flex items-center justify-center">
            <Play className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-foreground">Gentle Stretches</h3>
            <p className="text-sm text-muted-foreground">5-minute routine</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Exercise;