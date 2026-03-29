import { useState, useMemo } from 'react'
import './App.css'

// This React component implements the same business logic as budget.py in browser UI.
// We keep separate data structures, but the behavior matches: income adds, expenses subtract.
function App() {
  const [description, setDescription] = useState('') // current input description
  const [amount, setAmount] = useState('') // current input amount string
  const [records, setRecords] = useState([]) // transaction history list

  // Derived state: balance from transactions, similar to your python balance variable.
  const balance = useMemo(
    () => records.reduce((acc, item) => acc + item.value, 0),
    [records]
  )

  // Details about balance status used to show user messages.
  const balanceStatus = useMemo(() => {
    if (balance < 0) return { label: 'Warning: You are in debt!', className: 'negative' }
    if (balance === 0) return { label: 'Your balance is zero.', className: 'zero' }
    return { label: 'You have a positive balance.', className: 'positive' }
  }, [balance])

  // Adds an income or expense into records; value sign is + for income, - for expense.
  const addTransaction = (type) => {
    const value = parseFloat(amount)
    if (!description.trim() || Number.isNaN(value) || !isFinite(value)) {
      alert('Enter a valid description and numeric amount.')
      return
    }

    const record = {
      id: Date.now(),
      description: description.trim(),
      value: type === 'income' ? value : -Math.abs(value),
      type,
      createdAt: new Date().toISOString(),
    }

    setRecords((prev) => [record, ...prev])
    setDescription('')
    setAmount('')
  }

  // Reset application state, like returning to 0 balance
  const resetAll = () => {
    setRecords([])
    setDescription('')
    setAmount('')
  }

  return (
    <div className="app-container">
      <section className="header">
        <h1>Budget Tracker</h1>
        <p>Web UI version aligned with your original Python logic.</p>
      </section>

      <section className="tracker-card">
        <div className="balance-row">
          <div>
            <h2>Current Balance</h2>
            <strong className={`balance-value ${balanceStatus.className}`}>
              ${balance.toFixed(2)}
            </strong>
          </div>
          <div className="balance-status">{balanceStatus.label}</div>
        </div>

        <div className="inputs-row">
          <input
            type="text"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <input
            type="number"
            step="0.01"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <div className="actions-row">
          <button className="btn income" onClick={() => addTransaction('income')}>
            Add Income
          </button>
          <button className="btn expense" onClick={() => addTransaction('expense')}>
            Add Expense
          </button>
          <button className="btn reset" onClick={resetAll}>
            Reset
          </button>
        </div>

        <div className="history-pane">
          <h3>Transaction History</h3>
          {records.length === 0 ? (
            <p className="empty">No transactions yet.</p>
          ) : (
            <ul>
              {records.map((item) => (
                <li key={item.id}>
                  <span className={`tag ${item.type}`}>{item.type.toUpperCase()}</span>
                  <span className="desc">{item.description}</span>
                  <span className={`amount ${item.value >= 0 ? 'income' : 'expense'}`}>
                    {item.value >= 0 ? '+' : '-'}${Math.abs(item.value).toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="footnote">
        <p>
          Comment: this UI is implemented using React state management and component rendering, so you’ll learn
          HTML/CSS/JSX flows while mirroring your Python tracker behavior.
        </p>
      </section>
    </div>
  )
}

export default App
