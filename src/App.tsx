import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import About from "./pages/About.tsx";
import Services from "./pages/Services.tsx";
import Projects from "./pages/Projects.tsx";
import Workforce from "./pages/Workforce.tsx";
import Contact from "./pages/Contact.tsx";
import MoeHome from "./pages/moe/MoeHome.tsx";
import MoeProjectDetail from "./pages/moe/MoeProjectDetail.tsx";
import MoeAuth from "./pages/moe/MoeAuth.tsx";
import MoeAdmin from "./pages/moe/MoeAdmin.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/workforce" element={<Workforce />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/moe" element={<MoeHome />} />
          <Route path="/moe/auth" element={<MoeAuth />} />
          <Route path="/moe/admin" element={<MoeAdmin />} />
          <Route path="/moe/projects/:id" element={<MoeProjectDetail />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
