"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import DashboardHeader from "./dashboard-header";
import MonthlySummary from "./monthly-summary";
import { transactions, budgets, users, categories } from "@/data/mock";
import { formatCurrency } from "@/lib/utils";
import { ArrowUpRight, ArrowDownLeft, TrendingUp, TrendingDown, CircleDollarSign } from "lucide-react";
import type { Transaction } from "@/types";

const totalIncome = transactions
  .filter((t) => t.type === "income")
  .reduce((acc, t) => acc + t.amount, 0);

const totalExpenses = transactions
  .filter((t) => t.type === "expense")
  .reduce((acc, t) => acc + t.amount, 0);

const netCashFlow = totalIncome - totalExpenses;

const getUserById = (id: string) => users.find(u => u.id === id);
const getCategoryById = (id:string) => categories.find(c => c.id === id);

export default function Dashboard() {
  return (
    <div className="flex flex-1 flex-col">
      <DashboardHeader />
      <main className="flex-1 space-y-4 p-4 md:p-6">
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Income</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(totalIncome)}</div>
              <p className="text-xs text-muted-foreground">+20.1% from last month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
              <TrendingDown className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(totalExpenses)}</div>
              <p className="text-xs text-muted-foreground">+180.1% from last month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Net Cash Flow</CardTitle>
              <CircleDollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${netCashFlow >= 0 ? 'text-primary' : 'text-destructive'}`}>
                {formatCurrency(netCashFlow)}
              </div>
              <p className="text-xs text-muted-foreground">Updated just now</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
          <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle>Budgets</CardTitle>
              <CardDescription>Your monthly spending limits.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {budgets.map((budget) => {
                const category = getCategoryById(budget.category);
                const progress = (budget.spent / budget.amount) * 100;
                return (
                  <div key={budget.id} className="space-y-1">
                    <div className="flex justify-between text-sm font-medium">
                      <div className="flex items-center gap-2">
                        {category && <category.icon className="h-4 w-4" />}
                        <span>{category?.name}</span>
                      </div>
                      <span>
                        {formatCurrency(budget.spent)} / {formatCurrency(budget.amount)}
                      </span>
                    </div>
                    <Progress value={progress} />
                  </div>
                );
              })}
            </CardContent>
          </Card>
          <Card className="lg:col-span-2">
            <MonthlySummary />
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
            <CardDescription>A log of your recent income and expenses.</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[300px]">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Transaction</TableHead>
                    <TableHead className="hidden md:table-cell">Category</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead className="hidden sm:table-cell text-right">Added by</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {transactions.slice(0, 10).map((transaction: Transaction) => {
                    const user = getUserById(transaction.user);
                    const category = getCategoryById(transaction.category);
                    return (
                      <TableRow key={transaction.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <div className={`rounded-full p-2 ${transaction.type === 'income' ? 'bg-primary/20 text-primary' : 'bg-destructive/20 text-destructive'}`}>
                              {transaction.type === "income" ? (
                                <ArrowUpRight className="h-5 w-5" />
                              ) : (
                                <ArrowDownLeft className="h-5 w-5" />
                              )}
                            </div>
                            <div>
                              <div className="font-medium">{transaction.description}</div>
                              <div className="text-sm text-muted-foreground md:hidden">{category?.name}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">
                          {category && <Badge variant="outline" className="flex w-fit items-center gap-1"><category.icon className="h-3 w-3" />{category.name}</Badge>}
                        </TableCell>
                        <TableCell className={`text-right font-medium ${transaction.type === 'income' ? 'text-primary' : ''}`}>
                          {transaction.type === "income" ? "+" : "-"}
                          {formatCurrency(transaction.amount)}
                        </TableCell>
                        <TableCell className="hidden sm:table-cell text-right">
                          {user && (
                             <div className="flex items-center justify-end gap-2">
                               <span>{user.name}</span>
                               <Avatar className="h-8 w-8">
                                 <AvatarImage src={user.avatar} alt={user.name} />
                                 <AvatarFallback>{user.initials}</AvatarFallback>
                               </Avatar>
                             </div>
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </ScrollArea>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
