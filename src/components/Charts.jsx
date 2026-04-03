import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer
} from "recharts";

const Charts = ({ data, dark }) => {

  // Line data
  const lineData = data;

  // Pie data (category grouping)
  const categoryData = Object.values(
    data.reduce((acc, curr) => {
      if (!acc[curr.category]) {
        acc[curr.category] = { name: curr.category, value: 0 };
      }
      acc[curr.category].value += curr.amount;
      return acc;
    }, {})
  );

  const COLORS = ["#6366F1", "#22C55E", "#F59E0B", "#EF4444"];

  return (
    <div className="grid md:grid-cols-2 gap-6">

      {/* Line Chart */}
      <div
        className={`p-5 rounded-2xl shadow ${
          dark ? "bg-gray-800 text-white" : "bg-white"
        }`}
      >
        <h2 className="font-semibold mb-3">Spending Trend</h2>

        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={lineData}>
            <XAxis dataKey="date" stroke={dark ? "#ccc" : "#555"} />
            <YAxis stroke={dark ? "#ccc" : "#555"} />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="amount"
              stroke="#6366F1"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Pie Chart */}
      <div
        className={`p-5 rounded-2xl shadow ${
          dark ? "bg-gray-800 text-white" : "bg-white"
        }`}
      >
        <h2 className="font-semibold mb-3">Category Breakdown</h2>

        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={categoryData}
              dataKey="value"
              nameKey="name"
              outerRadius={80}
            >
              {categoryData.map((entry, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
};

export default Charts;