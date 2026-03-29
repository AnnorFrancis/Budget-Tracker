// app.jsx: React version of your budget tracker logic

const { useState } = React;

function BudgetTracker() {
  // State to keep all transactions (income/expense) and running balance
  const [transactions, setTransactions] = useState([]);
  const [desc, setDesc] = useState('');
  const [amount, setAmount] = useState('');

  // Compute balance each render from transactions
  const balance = transactions.reduce((sum, tx) => sum + tx.value, 0);

  // Handler for adding a row
  const addTransaction = (type) => {
    // parseFloat of user input mimics Python float conversion
    const value = parseFloat(amount);
    if (!desc || Number.isNaN(value)) {
      alert('Please enter a description and a numeric amount.');
      return;
    }

    const txValue = type === 'income' ? value : -value;

    // keep old state and append new record
    setTransactions([...transactions, {
      description: desc,
      value: txValue,
      type,
      id: Date.now(),
    }]);

    // Reset inputs after adding
    setDesc('');
    setAmount('');
  };

  const getBalanceText = () => {
    if (balance < 0) return {text: 'Warning: You are in debt!', className: 'balance-negative'};
    if (balance === 0) return {text: 'Your balance is zero.', className: 'balance-zero'};
    return {text: 'You have a positive balance.', className: 'balance-positive'};
  };

  const balanceState = getBalanceText();

  return (
    <div>
      <div className="budget-row">
        <input
          type="text"
          placeholder="Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />
      </div>

      <div className="budget-row">
        <input
          type="number"
          step="0.01"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>

      <div className="button-group">
        <button onClick={() => addTransaction('income')}>Add Income</button>
        <button onClick={() => addTransaction('expense')}>Add Expense</button>
      </div>

      <div className="balance-box">
        <h2>Current balance: ${balance.toFixed(2)}</h2>
        <p className={balanceState.className}>{balanceState.text}</p>
      </div>

      <h3>Transaction History</h3>
      <ul className="history">
        {transactions.length === 0 && <li>No entries yet.</li>}
        {transactions.map((tx) => (
          <li key={tx.id}>
            {tx.type === 'income' ? '+' : '-'} ${Math.abs(tx.value).toFixed(2)} – {tx.description}
          </li>
        ))}
      </ul>

      <p style={{marginTop:'12px', color:'#555'}}>
        Note: This React UI is separate from your original Python console version and keeps your code intact.
      </p>
    </div>
  );
}

// Entry point: renders BudgetTracker into #root in index.html
const rootElement = document.getElementById('root');
ReactDOM.createRoot(rootElement).render(<BudgetTracker />);
