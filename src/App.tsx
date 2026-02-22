import Header from './components/Header';
import FloatingActionButton from './components/FloatingActionButton';
import ImageAnalysisView from './components/ImageAnalysisView';
import DetailedAnalysisSidebar from './components/DetailedAnalysisSidebar';
import HistoricalComparison from './components/HistoricalComparison';

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-deep-olive text-dark-ink font-sans">
      <Header />
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 p-4 lg:p-6 lg:overflow-hidden">
        {/* Left Column - Image Analysis */}
        <section className="lg:col-span-8 flex flex-col h-full lg:overflow-hidden">
          <ImageAnalysisView />
        </section>

        {/* Right Column - Sidebar */}
        <section className="lg:col-span-4 flex flex-col gap-6 h-full lg:overflow-y-auto custom-scrollbar">
          <DetailedAnalysisSidebar />
          <HistoricalComparison />
        </section>
      </main>
      <FloatingActionButton />
    </div>
  );
}

export default App;
