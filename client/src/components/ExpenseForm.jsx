
import { useEffect, useState } from "react";

function ExpenseForm({ onSubmit, editingExpense, onCancelEdit }) {
    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("");
    const [date, setDate] = useState("");

    useEffect(() => {
        if (editingExpense) {
            setTitle(editingExpense.title);
            setAmount(editingExpense.amount);
            setCategory(editingExpense.category);
            setDate(editingExpense.date.split("T")[0]);
        } else {
            resetForm();
        }
    }, [editingExpense]);

    const resetForm = () => {
        setTitle("");
        setAmount("");
        setCategory("");
        setDate(new Date().toISOString().split("T")[0]);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title.trim() || !amount || !category || !date) {
            alert("Please fill all fields");
            return;
        }

        if (Number(amount) <= 0) {
            alert("Amount must be greater than zero");
            return;
        }

        onSubmit({
            title: title.trim(),
            amount: Number(amount),
            category,
            date
        });

        if (!editingExpense) {
            resetForm();
        }
    };

    return (
        <form className="expense-form" onSubmit={handleSubmit}>
            <h2>{editingExpense ? "Edit Expense" : "Add New Expense"}</h2>

            <input
                type="text"
                placeholder="Expense title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <input
                type="number"
                placeholder="Amount"
                min="0.01"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
            />

            <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
            >
                <option value="">Select Category</option>
                <option value="Food">Food</option>
                <option value="Travel">Travel</option>
                <option value="Shopping">Shopping</option>
                <option value="Bills">Bills</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Other">Other</option>
            </select>

            <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
            />

            <button type="submit">
                {editingExpense ? "Update Expense" : "Add Expense"}
            </button>

            {editingExpense && (
                <button type="button" onClick={onCancelEdit}>
                    Cancel
                </button>
            )}
        </form>
    );
}

export default ExpenseForm;
