import {
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend
} from "recharts";

const tooltipStyle = {
  background: "var(--surface2)",
  border: "1px solid var(--border)",
  borderRadius: 8,
  fontSize: 12,
};

export function ActivityChart({ data, color }) {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis dataKey="day" tick={{ fontSize: 9, fill: 'var(--muted)' }} />
        <YAxis tick={{ fontSize: 10, fill: 'var(--muted)' }} allowDecimals={false} />
        <Tooltip contentStyle={tooltipStyle} />
        <Bar dataKey="count" fill={color} radius={[3,3,0,0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function ConfidenceChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={3}>
          {data.map((d,i) => <Cell key={i} fill={d.color} stroke="var(--surface)" />)}
        </Pie>
        <Legend wrapperStyle={{ fontSize: 12 }} />
        <Tooltip contentStyle={tooltipStyle} />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function TopicChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis dataKey="name" tick={{ fontSize: 9, fill: 'var(--muted)' }} interval={0} angle={-35} textAnchor="end" height={60} />
        <YAxis tick={{ fontSize: 10, fill: 'var(--muted)' }} />
        <Tooltip contentStyle={tooltipStyle} />
        <Legend wrapperStyle={{ fontSize: 11 }} />
        <Bar dataKey="progress" fill="var(--accent)" name="Question Progress %" radius={[3,3,0,0]} />
        <Bar dataKey="coverage" fill="var(--indigo)" name="Pattern Coverage %" radius={[3,3,0,0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
