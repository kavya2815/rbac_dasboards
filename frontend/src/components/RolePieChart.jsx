import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

const RolePieChart = ({ data }) => {

  const chartData = data?.map((item) => ({
    name: item.role_name,
    value: item.total
  }));

  return (
    <div style={{ background: "#fff", padding: 20, borderRadius: 12, marginTop: 20 }}>
      <h3>Users by Role</h3>

      <PieChart width={400} height={300}>
        <Pie
          data={chartData}
          dataKey="value"
          nameKey="name"
          outerRadius={120}
          label
        >
          {chartData?.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>

        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
};

export default RolePieChart;