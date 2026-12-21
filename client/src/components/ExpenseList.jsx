
function ExpenseList({ expenses, onEdit, onDelete }) {
    if (expenses.length === 0) {
        return <p className="empty-message">No expenses found.</p>;
    }

    return (
        <div className="expense-list">
            <h2>Expense History</h2>

            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Amount</th>
                            <th>Category</th>
                            <th>Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {expenses.map((expense) => (
                            <tr key={expense._id}>
                                <td>{expense.title}</td>
                                <td>₹{Number(expense.amount).toFixed(2)}</td>
                                <td>{expense.category}</td>
                                <td>
                                    {new Date(expense.date).toLocaleDateString("en-IN")}
                                </td>
                                <td>
                                    <button
                                        className="edit-btn"
                                        onClick={() => onEdit(expense)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="delete-btn"
                                        onClick={() => onDelete(expense._id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default ExpenseList;
