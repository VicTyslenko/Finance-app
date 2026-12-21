import { type KPICardsProps } from "../models";

export const kpiCards = ({ balance, income, expenses }: KPICardsProps) => [
  { title: "Current balance", value: balance },
  { title: "Income", value: income },
  { title: "Expenses", value: expenses },
];

export const budgetSpent = 338;

export const details = [
  { title: "Savings", price: "$159", border: "border-green-800" },
  { title: "Gift", price: "$40", border: "border-cyan-600" },
  { title: "Concert ticket", price: "$110", border: "border-gray-400" },
  { title: "New laptop", price: "$10", border: "border-yellow-400" },
];

export const transactionsTable = [
  {
    avatar: "ella-phillips.jpg",
    spent: "75.50",
    name: "ella-phillips",
    time: "19 Aug 2024",
  },
  {
    avatar: "emma-richardson.jpg",
    name: "emma-richardson",
    spent: "75.50",
    time: "19 Aug 2024",
  },
  {
    avatar: "james-thompson.jpg",
    name: "james-thompson",
    spent: "75.50",
    time: "19 Aug 2024",
  },
  {
    avatar: "liam-hughes.jpg",
    name: "liam-hughes",
    spent: "75.50",
    time: "19 Aug 2024",
  },
  {
    avatar: "lily-ramirez.jpg",
    name: "lily-ramirez",
    spent: "75.50",
    time: "19 Aug 2024",
  },
];

export const billsInfo = ({
  paid,
  total,
  due,
}: {
  paid: string;
  total: string;
  due: string;
}) => [
  { id: 1, title: "Paid Bills", amount: paid, border: "border-green-800" },
  {
    id: 2,
    title: "Total Upcoming",
    amount: total,
    border: "border-yellow-400",
  },
  { id: 3, title: "Due Soon", amount: due, border: "border-cyan-600" },
];
