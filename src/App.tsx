import Header from './components/Header';
import TelemetryWidget from './components/TelemetryWidget';
import AlertWidget from './components/AlertWidget';
import SoilMoistureChart from './components/SoilMoistureChart';
import SensorControl from './components/SensorControl';
import AnalysisResult from './components/AnalysisResult';
import SupplierMap from './components/SupplierMap';
import IntelligenceFeed from './components/IntelligenceFeed';
import FloatingActionButton from './components/FloatingActionButton';

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-deep-olive text-dark-ink font-sans">
      <Header />
      <main className="flex-1 flex flex-col lg:grid lg:grid-cols-12 gap-6 p-4 lg:p-6 lg:overflow-hidden">
        {/* Left Column */}
        <section className="lg:col-span-3 flex flex-col gap-5 lg:overflow-y-auto lg:pr-2 custom-scrollbar order-2 lg:order-1">
          <TelemetryWidget />
          <AlertWidget />
          <SoilMoistureChart />
        </section>

        {/* Center Column */}
        <section className="lg:col-span-5 flex flex-col gap-6 h-full order-1 lg:order-2">
          <SensorControl />
          <AnalysisResult />
        </section>

        {/* Right Column */}
        <section className="lg:col-span-4 flex flex-col gap-5 h-full lg:overflow-y-auto lg:pr-2 custom-scrollbar order-3 lg:order-3">
          <SupplierMap />
          <IntelligenceFeed />
        </section>
      </main>
      <FloatingActionButton />
    </div>
  );
}

export default App;
