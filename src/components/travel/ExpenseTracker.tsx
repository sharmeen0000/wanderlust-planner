import { useState } from "react";
import { Plus, Plane, Hotel, Utensils, Car, Camera, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion, AnimatePresence } from "framer-motion";

interface Expense {
  id: string;
  category: string;
  description: string;
  amount: number;
  date: string;
}

const categoryIcons: Record<string, React.ReactNode> = {
  flight: <Plane className="w-4 h-4" />,
  hotel: <Hotel className="w-4 h-4" />,
  food: <Utensils className="w-4 h-4" />,
  transport: <Car className="w-4 h-4" />,
  activities: <Camera className="w-4 h-4" />,
};

const categoryColors: Record<string, string> = {
  flight: "bg-primary text-primary-foreground",
  hotel: "bg-tropical text-tropical-foreground",
  food: "bg-sunset text-sunset-foreground",
  transport: "bg-ocean text-ocean-foreground",
  activities: "bg-accent text-accent-foreground",
};

export const ExpenseTracker = () => {
  const [expenses, setExpenses] = useState<Expense[]>([
    { id: "1", category: "flight", description: "Flight to Paris", amount: 450, date: "2024-03-15" },
    { id: "2", category: "hotel", description: "Hotel Le Marais", amount: 320, date: "2024-03-15" },
    { id: "3", category: "food", description: "Dinner at Café de Flore", amount: 85, date: "2024-03-16" },
  ]);
  const [showForm, setShowForm] = useState(false);
  const [newExpense, setNewExpense] = useState({
    category: "flight",
    description: "",
    amount: "",
    date: new Date().toISOString().split("T")[0],
  });

  const totalBudget = 2000;
  const totalSpent = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const remaining = totalBudget - totalSpent;
  const percentSpent = (totalSpent / totalBudget) * 100;

  const addExpense = () => {
    if (!newExpense.description || !newExpense.amount) return;
    
    setExpenses((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        ...newExpense,
        amount: parseFloat(newExpense.amount),
      },
    ]);
    setNewExpense({
      category: "flight",
      description: "",
      amount: "",
      date: new Date().toISOString().split("T")[0],
    });
    setShowForm(false);
  };

  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((exp) => exp.id !== id));
  };

  return (
    <div className="bg-card rounded-2xl shadow-travel-md p-6">
      <h3 className="text-xl font-display font-semibold mb-6">Trip Expenses</h3>

      {/* Budget Overview */}
      <div className="mb-6 p-4 rounded-xl bg-muted/50">
        <div className="flex justify-between items-center mb-3">
          <span className="text-muted-foreground">Budget</span>
          <span className="font-semibold">${totalBudget.toLocaleString()}</span>
        </div>
        <div className="relative h-3 bg-muted rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(percentSpent, 100)}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`absolute inset-y-0 left-0 rounded-full ${
              percentSpent > 90 ? "bg-destructive" : percentSpent > 70 ? "bg-sunset" : "bg-tropical"
            }`}
          />
        </div>
        <div className="flex justify-between mt-3 text-sm">
          <span className="text-muted-foreground">
            Spent: <span className="font-semibold text-foreground">${totalSpent.toLocaleString()}</span>
          </span>
          <span className={remaining < 0 ? "text-destructive font-semibold" : "text-tropical font-semibold"}>
            {remaining >= 0 ? `$${remaining.toLocaleString()} left` : `$${Math.abs(remaining).toLocaleString()} over`}
          </span>
        </div>
      </div>

      {/* Expenses List */}
      <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
        <AnimatePresence>
          {expenses.map((expense) => (
            <motion.div
              key={expense.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors group"
            >
              <div className={`p-2 rounded-lg ${categoryColors[expense.category]}`}>
                {categoryIcons[expense.category]}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{expense.description}</p>
                <p className="text-sm text-muted-foreground">{expense.date}</p>
              </div>
              <span className="font-semibold">${expense.amount}</span>
              <button
                onClick={() => deleteExpense(expense.id)}
                className="p-1 opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive transition-all"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Add Expense Form */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="p-4 rounded-xl bg-muted/50 mb-4 space-y-3">
              <div className="flex gap-2 flex-wrap">
                {Object.keys(categoryIcons).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setNewExpense((prev) => ({ ...prev, category: cat }))}
                    className={`p-2 rounded-lg transition-all ${
                      newExpense.category === cat
                        ? categoryColors[cat]
                        : "bg-muted hover:bg-muted/80"
                    }`}
                  >
                    {categoryIcons[cat]}
                  </button>
                ))}
              </div>
              <Input
                placeholder="Description"
                value={newExpense.description}
                onChange={(e) =>
                  setNewExpense((prev) => ({ ...prev, description: e.target.value }))
                }
                className="rounded-xl"
              />
              <div className="flex gap-2">
                <Input
                  type="number"
                  placeholder="Amount"
                  value={newExpense.amount}
                  onChange={(e) =>
                    setNewExpense((prev) => ({ ...prev, amount: e.target.value }))
                  }
                  className="rounded-xl"
                />
                <Input
                  type="date"
                  value={newExpense.date}
                  onChange={(e) =>
                    setNewExpense((prev) => ({ ...prev, date: e.target.value }))
                  }
                  className="rounded-xl"
                />
              </div>
              <div className="flex gap-2">
                <Button onClick={addExpense} className="flex-1 rounded-xl bg-primary">
                  Add Expense
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowForm(false)}
                  className="rounded-xl"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!showForm && (
        <Button
          onClick={() => setShowForm(true)}
          variant="outline"
          className="w-full rounded-xl border-dashed border-2 hover:border-primary hover:bg-primary/5"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Expense
        </Button>
      )}
    </div>
  );
};
