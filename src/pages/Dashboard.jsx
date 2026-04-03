import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import SummaryCard from "../components/SummaryCard";
import RoleSwitcher from "../components/RoleSwitcher";
import TransactionTable from "../components/TransactionTable";
import Charts from "../components/Charts";
import FilterBar from "../components/FilterBar";

const Dashboard = () => {
  const { transactions } = useContext(AppContext);

  
  const [dark, setDark] = useState(false);

  const income = transactions
    .filter(t => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

  const expenses = transactions
    .filter(t => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income - expenses;

  const categoryTotals = {};
  transactions.forEach((t) => {
    categoryTotals[t.category] =
      (categoryTotals[t.category] || 0) + t.amount;
  });

  const highestCategory = Object.keys(categoryTotals).reduce((a, b) =>
    categoryTotals[a] > categoryTotals[b] ? a : b
  );

  const totalExpense = transactions
    .filter(t => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  return (
    <div
      className={
        dark
          ? "bg-gray-900 text-white min-h-screen p-6 space-y-6"
          : "p-6 space-y-6"
      }
    >

      <h1 className="text-3xl font-bold">Finance Dashboard</h1>

      
      <div className="flex justify-between items-center">
        <RoleSwitcher />

        <button
          onClick={() => setDark(!dark)}
          className="border px-3 py-1 rounded"
        >
          {dark ? "Light Mode ☀️" : "Dark Mode 🌙"}
        </button>
      </div>

      
      <div className="grid grid-cols-3 gap-4">
        <SummaryCard title="Balance" value={balance} dark={dark} />
        <SummaryCard title="Income" value={income} dark={dark} />
        <SummaryCard title="Expenses" value={expenses} dark={dark} />
      </div>

      
      <Charts data={transactions} dark={dark} />

      
      <div className={`p-5 rounded-xl shadow mt-6 ${dark ? "bg-gray-800 text-white" : "bg-white"}`}>
        <h2 className="text-lg font-semibold mb-2">Insights</h2>

        <p>
           Highest spending category: <b>{highestCategory}</b>
        </p>

        <p className="mt-2">
           Total expenses: <b>{totalExpense}</b>
        </p>

        <p className={`mt-2 ${dark ? "text-gray-300" : "text-gray-600"}`}>
          You are spending more on {highestCategory}, consider optimizing it.
        </p>
      </div>

      
      <FilterBar />
         
        <h2 className="text-xl font-semibold mt-6">Transactions</h2>
      
      <TransactionTable dark={dark} />

    </div>
  );
};

export default Dashboard;