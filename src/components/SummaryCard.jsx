const SummaryCard = ({ title, value, dark }) => {
  return (
    <div
      className={`p-5 rounded-2xl shadow transition transform hover:scale-105 ${
        dark ? "bg-gray-800 text-white" : "bg-white"
      }`}
    >
      <h2
        className={`text-sm ${
          dark ? "text-gray-300" : "text-gray-500"
        }`}
      >
        {title}
      </h2>

      <p className="text-2xl font-bold mt-2">₹ {value}</p>
    </div>
  );
};

export default SummaryCard;