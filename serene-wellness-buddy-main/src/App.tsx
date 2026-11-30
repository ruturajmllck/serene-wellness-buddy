import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import BotAssistant from "./pages/BotAssistant";
import HealthyHabits from "./pages/HealthyHabits";
import HospitalExplorer from "./pages/HospitalExplorer";
import Games from "./pages/Games";
import Rewards from "./pages/Rewards";
import Exercise from "./pages/Exercise";
import MedicalQuiz from "./pages/MedicalQuiz";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/bot" element={<BotAssistant />} />
            <Route path="/habits" element={<HealthyHabits />} />
            <Route path="/hospital" element={<HospitalExplorer />} />
            <Route path="/games" element={<Games />} />
            <Route path="/rewards" element={<Rewards />} />
            <Route path="/exercise" element={<Exercise />} />
            <Route path="/quiz" element={<MedicalQuiz />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
