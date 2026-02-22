import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { time: '00:00', moisture: 30 },
  { time: '02:00', moisture: 32 },
  { time: '04:00', moisture: 35 },
  { time: '06:00', moisture: 38 },
  { time: '08:00', moisture: 45 },
  { time: '10:00', moisture: 50 },
  { time: '12:00', moisture: 60 },
  { time: '14:00', moisture: 58 },
  { time: '16:00', moisture: 55 },
  { time: '18:00', moisture: 50 },
  { time: '20:00', moisture: 40 },
  { time: '22:00', moisture: 38 },
  { time: '24:00', moisture: 35 },
];

const SoilMoistureChart = () => {
  return (
    <div className="glass-panel rounded-2xl p-5 flex-1 min-h-[250px] flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-sm font-semibold text-deep-olive uppercase tracking-wider">Soil Moisture</h3>
        <span className="text-xs font-bold bg-lime-green px-2 py-0.5 rounded text-deep-olive">Live</span>
      </div>
      <div className="flex-1 w-full bg-white/50 rounded-xl border border-white/60 p-2 relative overflow-hidden">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorMoisture" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#D9E927" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#D9E927" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="time" hide />
            <YAxis hide domain={[0, 100]} />
            <Tooltip
              contentStyle={{ backgroundColor: '#F7F7F2', borderRadius: '8px', border: '1px solid #5A6B2F' }}
              itemStyle={{ color: '#5A6B2F' }}
            />
            <Area type="monotone" dataKey="moisture" stroke="#5A6B2F" fillOpacity={1} fill="url(#colorMoisture)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="flex justify-between text-[10px] text-gray-500 mt-2 px-1">
        <span>00:00</span>
        <span>12:00</span>
        <span>24:00</span>
      </div>
    </div>
  );
};

export default SoilMoistureChart;
