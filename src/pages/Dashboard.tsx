import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Package, 
  ShoppingCart, 
  Users,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  Lightbulb
} from "lucide-react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const Dashboard = () => {
  const stats = [
    {
      title: "Total Revenue",
      value: "$124,580",
      change: "+12.5%",
      trend: "up",
      icon: DollarSign,
      color: "text-secondary",
      bgColor: "bg-secondary/10",
    },
    {
      title: "Total Orders",
      value: "1,284",
      change: "+8.2%",
      trend: "up",
      icon: ShoppingCart,
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
    {
      title: "Inventory Items",
      value: "3,456",
      change: "-2.4%",
      trend: "down",
      icon: Package,
      color: "text-chart-4",
      bgColor: "bg-chart-4/10",
    },
    {
      title: "Active Dealers",
      value: "89",
      change: "+5.1%",
      trend: "up",
      icon: Users,
      color: "text-chart-5",
      bgColor: "bg-chart-5/10",
    },
  ];

  const revenueData = [
    { month: "Jan", revenue: 45000, expenses: 32000 },
    { month: "Feb", revenue: 52000, expenses: 34000 },
    { month: "Mar", revenue: 48000, expenses: 31000 },
    { month: "Apr", revenue: 61000, expenses: 36000 },
    { month: "May", revenue: 55000, expenses: 33000 },
    { month: "Jun", revenue: 67000, expenses: 38000 },
    { month: "Jul", revenue: 72000, expenses: 40000 },
  ];

  const salesData = [
    { name: "Week 1", sales: 4000 },
    { name: "Week 2", sales: 3000 },
    { name: "Week 3", sales: 5000 },
    { name: "Week 4", sales: 4500 },
  ];

  const inventoryData = [
    { name: "Electronics", value: 35, color: "hsl(174, 62%, 35%)" },
    { name: "Furniture", value: 25, color: "hsl(38, 92%, 50%)" },
    { name: "Clothing", value: 20, color: "hsl(222, 47%, 40%)" },
    { name: "Others", value: 20, color: "hsl(340, 65%, 55%)" },
  ];

  const stockLevelData = [
    { product: "Laptops", current: 85, optimal: 100 },
    { product: "Phones", current: 120, optimal: 100 },
    { product: "Tablets", current: 45, optimal: 80 },
    { product: "Monitors", current: 92, optimal: 100 },
    { product: "Keyboards", current: 150, optimal: 120 },
  ];

  const aiInsights = [
    {
      type: "alert",
      icon: AlertCircle,
      title: "Low Stock Alert",
      description: "Tablets inventory is running low. Consider reordering to meet projected demand.",
      color: "text-destructive",
      bgColor: "bg-destructive/10",
    },
    {
      type: "success",
      icon: CheckCircle2,
      title: "Revenue Trend",
      description: "Revenue has increased by 23% compared to last quarter. Keep up the momentum!",
      color: "text-chart-5",
      bgColor: "bg-chart-5/10",
    },
    {
      type: "insight",
      icon: Lightbulb,
      title: "Sales Opportunity",
      description: "Based on trends, Electronics category shows potential for 15% growth next month.",
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
    {
      type: "insight",
      icon: Sparkles,
      title: "Cash Flow Optimization",
      description: "Suggest delaying non-critical purchases by 2 weeks to improve monthly cash flow.",
      color: "text-secondary",
      bgColor: "bg-secondary/10",
    },
  ];

  return (
    <DashboardLayout activeTab="dashboard">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <Card key={stat.title} className="shadow-soft border-border/50">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                  <p className="font-display text-3xl font-bold text-foreground">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-xl ${stat.bgColor} flex items-center justify-center`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
              <div className="mt-4 flex items-center gap-1">
                {stat.trend === "up" ? (
                  <ArrowUpRight className="w-4 h-4 text-chart-5" />
                ) : (
                  <ArrowDownRight className="w-4 h-4 text-destructive" />
                )}
                <span className={stat.trend === "up" ? "text-chart-5" : "text-destructive"}>
                  {stat.change}
                </span>
                <span className="text-muted-foreground text-sm ml-1">vs last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Revenue Chart */}
        <Card className="shadow-soft border-border/50">
          <CardHeader>
            <CardTitle className="font-display text-xl">Revenue vs Expenses</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(174, 62%, 35%)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(174, 62%, 35%)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(38, 92%, 50%)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(38, 92%, 50%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 20%, 88%)" />
                  <XAxis dataKey="month" stroke="hsl(222, 20%, 45%)" />
                  <YAxis stroke="hsl(222, 20%, 45%)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(0, 0%, 100%)",
                      border: "1px solid hsl(220, 20%, 88%)",
                      borderRadius: "12px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="hsl(174, 62%, 35%)"
                    strokeWidth={2}
                    fill="url(#colorRevenue)"
                  />
                  <Area
                    type="monotone"
                    dataKey="expenses"
                    stroke="hsl(38, 92%, 50%)"
                    strokeWidth={2}
                    fill="url(#colorExpenses)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Sales Chart */}
        <Card className="shadow-soft border-border/50">
          <CardHeader>
            <CardTitle className="font-display text-xl">Weekly Sales</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 20%, 88%)" />
                  <XAxis dataKey="name" stroke="hsl(222, 20%, 45%)" />
                  <YAxis stroke="hsl(222, 20%, 45%)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(0, 0%, 100%)",
                      border: "1px solid hsl(220, 20%, 88%)",
                      borderRadius: "12px",
                    }}
                  />
                  <Bar dataKey="sales" fill="hsl(222, 47%, 20%)" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Second Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Inventory Distribution */}
        <Card className="shadow-soft border-border/50">
          <CardHeader>
            <CardTitle className="font-display text-xl">Inventory Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80 flex items-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={inventoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {inventoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(0, 0%, 100%)",
                      border: "1px solid hsl(220, 20%, 88%)",
                      borderRadius: "12px",
                    }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Stock Levels */}
        <Card className="shadow-soft border-border/50">
          <CardHeader>
            <CardTitle className="font-display text-xl">Stock Levels</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stockLevelData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 20%, 88%)" />
                  <XAxis type="number" stroke="hsl(222, 20%, 45%)" />
                  <YAxis dataKey="product" type="category" stroke="hsl(222, 20%, 45%)" width={80} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(0, 0%, 100%)",
                      border: "1px solid hsl(220, 20%, 88%)",
                      borderRadius: "12px",
                    }}
                  />
                  <Bar dataKey="current" fill="hsl(174, 62%, 35%)" radius={[0, 4, 4, 0]} name="Current" />
                  <Bar dataKey="optimal" fill="hsl(220, 20%, 88%)" radius={[0, 4, 4, 0]} name="Optimal" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Insights */}
      <Card className="shadow-soft border-border/50">
        <CardHeader>
          <CardTitle className="font-display text-xl flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-accent" />
            AI-Powered Insights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {aiInsights.map((insight, index) => (
              <div
                key={index}
                className={`flex items-start gap-4 p-4 rounded-xl ${insight.bgColor}`}
              >
                <div className={`w-10 h-10 rounded-lg bg-card flex items-center justify-center flex-shrink-0`}>
                  <insight.icon className={`w-5 h-5 ${insight.color}`} />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">{insight.title}</h4>
                  <p className="text-sm text-muted-foreground">{insight.description}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
};

export default Dashboard;
