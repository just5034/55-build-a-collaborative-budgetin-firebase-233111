import type { LucideIcon } from "lucide-react";

export type User = {
  id: string;
  name: string;
  avatar: string;
  initials: string;
};

export type Category = {
  id: string;
  name: string;
  icon: LucideIcon;
  type: 'income' | 'expense';
};

export type Transaction = {
  id: string;
  type: "income" | "expense";
  amount: number;
  category: string; // category id
  description: string;
  user: string; // user id
  date: string; // ISO string
};

export type Budget = {
  id: string;
  category: string; // category id
  amount: number;
  spent: number;
};
