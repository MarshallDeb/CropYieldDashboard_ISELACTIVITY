import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Week 1', price: 20, yield: 2400 },
  { name: 'Week 2', price: 22, yield: 1398 },
  { name: 'Week 3', price: 18, yield: 9800 },
  { name: 'Week 4', price: 25, yield: 3908 },
];

export default function LineChartComponent() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="yield" stroke="#059669" strokeWidth={3} dot={{ r: 6 }} activeDot={{ r: 8 }} />
        <Line type="monotone" dataKey="price" stroke="#fbbf24" strokeWidth={3} />
      </LineChart>
    </ResponsiveContainer>
  );
}