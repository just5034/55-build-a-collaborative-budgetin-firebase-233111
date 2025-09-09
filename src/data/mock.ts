import type { User, Category, Transaction, Budget } from "@/types";
import {
  Home,
  Car,
  Utensils,
  ShoppingBag,
  Heart,
  Film,
  GraduationCap,
  Briefcase,
  Gift,
  HandCoins
} from "lucide-react";

export const users: User[] = [
  {
    id: "user1",
    name: "Alex Doe",
    avatar: "https://picsum.photos/id/1005/100/100",
    initials: "AD",
  },
  {
    id: "user2",
    name: "Jane Smith",
    avatar: "https://picsum.photos/id/1011/100/100",
    initials: "JS",
  },
];

export const categories: Category[] = [
  // Expenses
  { id: "cat1", name: "Rent/Mortgage", icon: Home, type: "expense" },
  { id: "cat2", name: "Transportation", icon: Car, type: "expense" },
  { id: "cat3", name: "Groceries", icon: Utensils, type: "expense" },
  { id: "cat4", name: "Shopping", icon: ShoppingBag, type: "expense" },
  { id: "cat5", name: "Health", icon: Heart, type: "expense" },
  { id: "cat6", name: "Entertainment", icon: Film, type: "expense" },
  { id: "cat7", name: "Education", icon: GraduationCap, type: "expense" },
  // Incomes
  { id: "cat8", name: "Salary", icon: Briefcase, type: "income" },
  { id: "cat9", name: "Freelance", icon: HandCoins, type: "income" },
  { id: "cat10", name: "Gift", icon: Gift, type: "income" },
];

export const transactions: Transaction[] = [
  {
    id: "txn1",
    type: "income",
    amount: 3500,
    category: "cat8",
    description: "Monthly Salary - April",
    user: "user1",
    date: "2024-04-28T10:00:00Z",
  },
  {
    id: "txn2",
    type: "income",
    amount: 3200,
    category: "cat8",
    description: "Monthly Salary - April",
    user: "user2",
    date: "2024-04-28T10:05:00Z",
  },
  {
    id: "txn3",
    type: "expense",
    amount: 1800,
    category: "cat1",
    description: "May Rent",
    user: "user1",
    date: "2024-05-01T09:00:00Z",
  },
  {
    id: "txn4",
    type: "expense",
    amount: 150.75,
    category: "cat3",
    description: "Weekly Groceries",
    user: "user2",
    date: "2024-05-02T18:30:00Z",
  },
  {
    id: "txn5",
    type: "expense",
    amount: 85.50,
    category: "cat2",
    description: "Gas for the car",
    user: "user1",
    date: "2024-05-03T12:00:00Z",
  },
  {
    id: "txn6",
    type: "income",
    amount: 500,
    category: "cat9",
    description: "Web Design Project",
    user: "user2",
    date: "2024-05-05T15:00:00Z",
  },
  {
    id: "txn7",
    type: "expense",
    amount: 45.00,
    category: "cat6",
    description: "Movie tickets and snacks",
    user: "user1",
    date: "2024-05-07T20:00:00Z",
  },
   {
    id: "txn8",
    type: "expense",
    amount: 220.00,
    category: "cat4",
    description: "New shoes and jacket",
    user: "user2",
    date: "2024-05-08T16:45:00Z",
  },
];

// Calculate spent amounts for budgets based on transactions
const spentByCategory = transactions
  .filter(t => t.type === 'expense')
  .reduce((acc, t) => {
    if (!acc[t.category]) {
      acc[t.category] = 0;
    }
    acc[t.category] += t.amount;
    return acc;
  }, {} as Record<string, number>);


export const budgets: Budget[] = [
  { id: "bud1", category: "cat3", amount: 600, spent: spentByCategory['cat3'] || 0 }, // Groceries
  { id: "bud2", category: "cat2", amount: 250, spent: spentByCategory['cat2'] || 0 }, // Transportation
  { id: "bud3", category: "cat6", amount: 200, spent: spentByCategory['cat6'] || 0 }, // Entertainment
  { id: "bud4", category: "cat4", amount: 400, spent: spentByCategory['cat4'] || 0 }, // Shopping
];
