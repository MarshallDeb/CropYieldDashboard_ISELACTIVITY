import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';

const data = [
  { subject: 'Palay', A: 120, fullMark: 150 },
  { subject: 'Corn', A: 98, fullMark: 150 },
  { subject: 'Sorghum', A: 86, fullMark: 150 },
  { subject: 'Rice', A: 99, fullMark: 150 },
  { subject: 'Barley', A: 85, fullMark: 150 },
];

export default function RadarChartComponent() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
        <PolarGrid stroke="#e5e7eb" />
        <PolarAngleAxis dataKey="subject" tick={{fill: '#065f46', fontSize: 12}} />
        <Radar name="Yield" dataKey="A" stroke="#fbbf24" fill="#fbbf24" fillOpacity={0.6} />
      </RadarChart>
    </ResponsiveContainer>
  );
}