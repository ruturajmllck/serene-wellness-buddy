import { Puzzle, Brain, Palette, Music, Play, Star } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const Games = () => {
  const [musicEnabled, setMusicEnabled] = useState(false);
  const [selectedGame, setSelectedGame] = useState<string | null>(null);

  const games = [
    {
      id: "memory",
      title: "Memory Match",
      description: "Match pairs of cards to improve memory",
      icon: Brain,
      color: "wellness-mint",
      difficulty: "Easy",
      duration: "5-10 min"
    },
    {
      id: "puzzle",
      title: "Jigsaw Puzzle",
      description: "Piece together beautiful images",
      icon: Puzzle,
      color: "wellness-lavender",
      difficulty: "Medium",
      duration: "10-15 min"
    },
    {
      id: "drawing",
      title: "Drawing Pad",
      description: "Express yourself with colors",
      icon: Palette,
      color: "wellness-peach",
      difficulty: "Any",
      duration: "Unlimited"
    },
    {
      id: "breathing",
      title: "Breathing Game",
      description: "Guided relaxation exercise",
      icon: Star,
      color: "wellness-blue",
      difficulty: "Easy",
      duration: "3-5 min"
    }
  ];

  const startGame = (gameId: string) => {
    setSelectedGame(gameId);
    // In a real app, this would navigate to the actual game
  };

  const MemoryGameDemo = () => {
    const [flipped, setFlipped] = useState<number[]>([]);
    const cards = Array.from({ length: 8 }, (_, i) => i % 4);

    return (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Memory Match</h3>
        <div className="grid grid-cols-4 gap-2">
          {cards.map((card, index) => (
            <button
              key={index}
              onClick={() => setFlipped(prev => 
                prev.includes(index) 
                  ? prev.filter(i => i !== index)
                  : [...prev, index]
              )}
              className={`aspect-square rounded-lg border-2 transition-all duration-300 ${
                flipped.includes(index)
                  ? "bg-primary text-white border-primary"
                  : "bg-white border-border hover:border-primary"
              }`}
            >
              {flipped.includes(index) ? (
                <span className="text-2xl">
                  {["🌸", "🌟", "🦋", "🌈"][card]}
                </span>
              ) : (
                <span className="text-2xl">❓</span>
              )}
            </button>
          ))}
        </div>
        <Button 
          onClick={() => setSelectedGame(null)}
          variant="outline" 
          className="w-full"
        >
          Back to Games
        </Button>
      </div>
    );
  };

  if (selectedGame === "memory") {
    return (
      <div className="p-4 max-w-md mx-auto">
        <div className="wellness-card">
          <MemoryGameDemo />
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 max-w-md mx-auto space-y-6">
      {/* Header */}
      <div className="wellness-card text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-hero rounded-full animate-gentle-bounce mb-4">
          <Puzzle className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-2">Stress-Busting Games</h1>
        <p className="text-muted-foreground">
          Relax and have fun with calming activities
        </p>
      </div>

      {/* Music Toggle */}
      <div className="wellness-card">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Music className="w-5 h-5 text-primary" />
            <div>
              <h3 className="font-semibold text-foreground">Background Music</h3>
              <p className="text-sm text-muted-foreground">Calming sounds</p>
            </div>
          </div>
          <Button
            variant={musicEnabled ? "default" : "outline"}
            size="sm"
            onClick={() => setMusicEnabled(!musicEnabled)}
            className="rounded-full"
          >
            {musicEnabled ? "On" : "Off"}
          </Button>
        </div>
      </div>

      {/* Games Grid */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-foreground">Choose Your Game</h2>
        
        <div className="grid gap-4">
          {games.map((game) => {
            const IconComponent = game.icon;
            
            return (
              <div
                key={game.id}
                className="wellness-card hover:scale-102 transition-transform duration-300"
              >
                <div className="flex items-center gap-4">
                  <div className={`p-3 ${game.color} rounded-xl flex-shrink-0`}>
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{game.title}</h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      {game.description}
                    </p>
                    <div className="flex gap-4 text-xs text-muted-foreground">
                      <span>📊 {game.difficulty}</span>
                      <span>⏱️ {game.duration}</span>
                    </div>
                  </div>
                  
                  <Button
                    onClick={() => startGame(game.id)}
                    size="sm"
                    className="wellness-button h-10 px-4"
                  >
                    <Play className="w-4 h-4 mr-1" />
                    Play
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Benefits */}
      <div className="wellness-card bg-gradient-to-r from-wellness-sage/20 to-wellness-mint/20">
        <h3 className="font-semibold text-foreground mb-3">🎮 Game Benefits</h3>
        <div className="space-y-2 text-sm text-foreground">
          <div className="flex items-start gap-2">
            <span className="text-primary">•</span>
            <span>Reduces stress and anxiety</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-primary">•</span>
            <span>Improves focus and concentration</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-primary">•</span>
            <span>Provides positive distraction</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-primary">•</span>
            <span>Boosts mood and motivation</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Games;