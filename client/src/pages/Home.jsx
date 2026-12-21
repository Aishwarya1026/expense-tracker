
import { useEffect, useState } from "react";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";

const API_URL = "http://localhost:5000/api/expenses";

function Home() {
    const [expenses, setExpenses] = useState([]);
    const [editingExpense, setEditingExpense] = useState(null);
    const [filterCategory, setFilterCategory] = useState("All");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const fetchExpenses = async () => {
        try {
            setLoading(true);
            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error("Failed to fetch expenses");
            }

            const data = await response.json();
            setExpenses(data);
            setError("");
        } catch (err) {
            setError("Unable to load expenses. Please check the server.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchExpenses();
    }, []);

    const handleAddOrUpdate = async (expenseData) => {
        try {
            const url = editingExpense
                ? `${API_URL}/${editingExpense._id}`
                : API_URL;

            const response = await fetch(url, {
                method: editingExpense ? "PUT" : "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(expenseData)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to save expense");
            }

            setEditingExpense(null);
            await fetchExpenses();
        } catch (err) {
            alert(err.message);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this expense?")) {
            return;
        }

        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: "DELETE"
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to delete expense");
            }

            await fetchExpenses();
        } catch (err) {
            alert(err.message);
        }
    };

    const filteredExpenses = filterCategory === "All"
        ? expenses
        : expenses.filter(
            (expense) => expense.category === filterCategory
        );

    const totalAmount = filteredExpenses.reduce(
        (total, expense) => total + Number(expense.amount),
        0
    );

    return (
        <div className="dashboard">
            <header className="header">
                <h1>Expense Tracker</h1>
                <p>Manage your daily expenses easily</p>
            </header>

            <div className="summary-card">
                <h3>
                    {filterCategory === "All"
                        ? "Total Expenses"
                        : `${filterCategory} Expenses`}
                </h3>
                <h1>₹{totalAmount.toFixed(2)}</h1>
                <p>{filteredExpenses.length} transactions</p>
            </div>

            <ExpenseForm
                onSubmit={handleAddOrUpdate}
                editingExpense={editingExpense}
                onCancelEdit={() => setEditingExpense(null)}
            />

            <section className="history-section">
                <div className="filter-section">
                    <h2>Transactions</h2>

                    <select
                        value={filterCategory}
                        onChange={(e) => setFilterCategory(e.target.value)}
                    >
                        <option value="All">All Categories</option>
                        <option value="Food">Food</option>
                        <option value="Travel">Travel</option>
                        <option value="Shopping">Shopping</option>
                        <option value="Bills">Bills</option>
                        <option value="Healthcare">Healthcare</option>
                        <option value="Other">Other</option>
                    </select>
                </div>

                {loading ? (
                    <p>Loading expenses...</p>
                ) : (
                    <ExpenseList
                        expenses={filteredExpenses}
                        onEdit={setEditingExpense}
                        onDelete={handleDelete}
                    />
                )}
            </section>

            {error && <p className="error-message">{error}</p>}
        </div>
    );
}

export default Home;
