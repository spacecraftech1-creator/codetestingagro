import React from 'react';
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
    <div className="h-screen overflow-hidden flex flex-col bg-deep-olive text-dark-ink font-sans">
      <Header />
      <main className="flex-1 grid grid-cols-12 gap-6 p-6 overflow-hidden">
        {/* Left Column */}
        <section className="col-span-3 flex flex-col gap-5 overflow-y-auto pr-2 custom-scrollbar">
          <TelemetryWidget />
          <AlertWidget />
          <SoilMoistureChart />
        </section>

        {/* Center Column */}
        <section className="col-span-5 flex flex-col gap-6 h-full">
          <SensorControl />
          <AnalysisResult />
        </section>

        {/* Right Column */}
        <section className="col-span-4 flex flex-col gap-5 h-full overflow-y-auto pr-2 custom-scrollbar">
          <SupplierMap />
          <IntelligenceFeed />
        </section>
      </main>
      <FloatingActionButton />
    </div>
  );
}

export default App;
