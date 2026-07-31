import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import StacksSection from "./components/StacksSection";
import ComparisonTable from "./components/ComparisonTable";
import PressureTest from "./components/PressureTest";
import Recommendation from "./components/Recommendation";
import Rationale from "./components/Rationale";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Navbar />
      <Hero />
      <StacksSection />
      <ComparisonTable />
      <PressureTest />
      <Recommendation />
      <Rationale />
      <Footer />
    </div>
  );
}
