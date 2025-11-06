import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const COLORS = ["#28a745", "#dc3545"]; // green = present, red = absent

const AttendancePieChart = ({ presentPercentage, absentPercentage }) => {
  // ✅ Use small value for 0% so chart stays circular
  const safeData = [
    { name: "Present", value: presentPercentage === 0 ? 0.0001 : presentPercentage, real: presentPercentage },
    { name: "Absent", value: absentPercentage === 0 ? 0.0001 : absentPercentage, real: absentPercentage },
  ];

  // Custom label inside slice
  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, index }) => {
    const realValue = safeData[index].real;
    if (realValue === 0) return null; // ❌ Skip 0% labels

    const radius = innerRadius + (outerRadius - innerRadius) / 2;
    const x = cx + radius * Math.cos(-midAngle * (Math.PI / 180));
    const y = cy + radius * Math.sin(-midAngle * (Math.PI / 180));

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={14}
        fontWeight="bold"
      >
        {`${realValue.toFixed(1)}%`}
      </text>
    );
  };

  return (
    <div className="d-flex flex-column align-items-center mb-4">


      <PieChart width={300} height={250}>
        <Pie
          data={safeData}
          cx="50%"
          cy="50%"
          outerRadius={90}
          dataKey="value"
          labelLine={false}
          label={renderCustomizedLabel}
        >
          {safeData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index]} />
          ))}
        </Pie>
        <Tooltip formatter={(value, name, props) => `${props.payload.real}%`} />
        <Legend />
      </PieChart>
    </div>
  );
};

export default AttendancePieChart;
