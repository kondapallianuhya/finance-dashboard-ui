import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const TransactionTable = ({ dark }) => {
  const { transactions, role, filter, search } = useContext(AppContext);

  // ✅ Apply filter + search logic (UNCHANGED)
  const filteredTransactions = transactions.filter((t) => {
    const matchesType = filter === "all" || t.type === filter;

    const matchesSearch = t.category
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesType && matchesSearch;
  });

  return (
    <div
      className={`mt-6 rounded-xl shadow ${
        dark ? "bg-gray-800 text-white p-4" : ""
      }`}
    >
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr
            className={`${
              dark ? "border-b border-gray-600" : "border-b"
            } text-left`}
          >
            <th className="p-3">Date</th>
            <th className="p-3">Amount</th>
            <th className="p-3">Category</th>
            <th className="p-3">Type</th>
            {role === "admin" && <th className="p-3">Action</th>}
          </tr>
        </thead>

        <tbody>
          {filteredTransactions.length > 0 ? (
            filteredTransactions.map((t) => (
              <tr
                key={t.id}
                className={`${
                  dark
                    ? "border-b border-gray-700 hover:bg-gray-700"
                    : "border-b hover:bg-gray-100"
                }`}
              >
                <td className="p-3">
                  {new Date(t.date).toLocaleDateString()}
                </td>
                <td className="p-3">{t.amount}</td>
                <td className="p-3">{t.category}</td>
                <td className="p-3">{t.type}</td>
                {role === "admin" && <td className="p-3">Edit</td>}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center p-6 text-gray-400">
                No transactions found 🚫
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;