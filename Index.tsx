import { useState } from "react";
import Header from "@/components/dashboard/Header";
import Hero from "@/components/dashboard/Hero";
import Panel from "@/components/dashboard/Panel";
import BodTimeSeriesPanel from "@/components/dashboard/BodTimeSeriesPanel";
import BodHistogramChart from "@/components/dashboard/BodHistogramChart";
import BodMonthlyChart from "@/components/dashboard/BodMonthlyChart";
import ComplianceKpis from "@/components/dashboard/ComplianceKpis";
import WasteLoadCalculator from "@/components/dashboard/WasteLoadCalculator";
import Footer from "@/components/dashboard/Footer";
import { defaultBodData } from "@/lib/bod-data";

const bodData = defaultBodData.readings;

const Index = () => {
  const [thresholdValue, setThresholdValue] = useState(20);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />

      <main className="mx-auto max-w-7xl px-6 pb-16">
        {/* Calculator + Time series */}
        <div className="grid gap-8 lg:grid-cols-[340px_1fr]">
          <Panel title="Waste Load Impact Calculator" subtitle="Estimate daily BOD load (lbs/day)">
            <WasteLoadCalculator />
          </Panel>
          <Panel title="Effluent BOD — Daily Time Series" subtitle="Last 3 months · interactive threshold">
            <BodTimeSeriesPanel data={bodData} thresholdValue={thresholdValue} setThresholdValue={setThresholdValue} />
          </Panel>
        </div>

        {/* Secondary charts */}
        <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <Panel title="BOD Distribution" subtitle="Histogram of daily readings">
            <BodHistogramChart data={bodData} />
          </Panel>
          <Panel title="Monthly Averages" subtitle="Average BOD by month">
            <BodMonthlyChart data={bodData} />
          </Panel>
          <Panel title="Compliance Snapshot" subtitle="Key performance indicators">
            <ComplianceKpis data={bodData} />
          </Panel>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
