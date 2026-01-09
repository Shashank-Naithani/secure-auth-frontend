import {
  Users,
  Shield,
  Activity,
  TrendingUp,
  AlertCircle,
  Clock,
} from "lucide-react";

const AdminDashboard = () => {
  const stats = [
    {
      title: "Total Users",
      value: "1,254",
      change: "+12.5%",
      icon: <Users className="w-6 h-6" />,
      color: "bg-primary/10 text-primary",
    },
    {
      title: "Active Sessions",
      value: "89",
      change: "+5.3%",
      icon: <Activity className="w-6 h-6" />,
      color: "bg-accent/10 text-accent",
    },
    {
      title: "Security Events",
      value: "24",
      change: "-8.2%",
      icon: <Shield className="w-6 h-6" />,
      color: "bg-secondary/10 text-secondary",
    },
    {
      title: "Avg. Response Time",
      value: "124ms",
      change: "-15%",
      icon: <Clock className="w-6 h-6" />,
      color: "bg-primary/10 text-primary",
    },
  ];

  const recentActivities = [
    {
      user: "John Doe",
      action: "Logged in",
      time: "2 mins ago",
      type: "login",
    },
    {
      user: "Admin",
      action: "Updated user role",
      time: "15 mins ago",
      type: "update",
    },
    {
      user: "System",
      action: "Security scan completed",
      time: "1 hour ago",
      type: "security",
    },
    {
      user: "Sarah Smith",
      action: "Password reset",
      time: "2 hours ago",
      type: "password",
    },
    {
      user: "Mike Johnson",
      action: "Email verified",
      time: "3 hours ago",
      type: "verification",
    },
  ];

  const getActivityColor = (type) => {
    switch (type) {
      case "login":
        return "bg-primary/10 text-primary";
      case "update":
        return "bg-accent/10 text-accent";
      case "security":
        return "bg-secondary/10 text-secondary";
      case "password":
        return "bg-primary/10 text-primary";
      case "verification":
        return "bg-accent/10 text-accent";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back, Admin. Here's what's happening with your system.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-card border border-border rounded-lg p-6"
          >
            <div className="flex items-center justify-between">
              <div className={`p-3 rounded-lg ${stat.color}`}>{stat.icon}</div>
              <div
                className={`text-sm font-medium ${
                  stat.change.startsWith("+")
                    ? "text-accent"
                    : "text-destructive"
                }`}
              >
                {stat.change}
              </div>
            </div>
            <div className="mt-4">
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.title}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activities */}
        <div className="lg:col-span-2 bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">Recent Activities</h2>
            <button className="text-sm text-primary hover:text-primary-hover font-medium">
              View all
            </button>
          </div>

          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-4 hover:bg-muted/50 rounded-lg transition-colors"
              >
                <div
                  className={`p-2 rounded-lg ${getActivityColor(
                    activity.type
                  )}`}
                >
                  {activity.type === "login" && (
                    <Activity className="w-4 h-4" />
                  )}
                  {activity.type === "update" && <Users className="w-4 h-4" />}
                  {activity.type === "security" && (
                    <Shield className="w-4 h-4" />
                  )}
                  {activity.type === "password" && (
                    <Shield className="w-4 h-4" />
                  )}
                  {activity.type === "verification" && (
                    <TrendingUp className="w-4 h-4" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="font-medium">{activity.user}</p>
                  <p className="text-sm text-muted-foreground">
                    {activity.action}
                  </p>
                </div>
                <div className="text-sm text-muted-foreground">
                  {activity.time}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* System Status */}
        <div className="space-y-6">
          {/* System Alerts */}
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <AlertCircle className="w-5 h-5" />
                System Alerts
              </h2>
              <span className="px-2 py-1 text-xs font-medium bg-destructive/10 text-destructive rounded-full">
                3
              </span>
            </div>

            <div className="space-y-3">
              <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
                <p className="text-sm font-medium">High CPU Usage</p>
                <p className="text-xs text-muted-foreground">
                  Server 1 - 92% CPU
                </p>
              </div>

              <div className="p-3 bg-accent/10 border border-accent/20 rounded-lg">
                <p className="text-sm font-medium">Failed Login Attempts</p>
                <p className="text-xs text-muted-foreground">
                  12 attempts in last hour
                </p>
              </div>

              <div className="p-3 bg-primary/10 border border-primary/20 rounded-lg">
                <p className="text-sm font-medium">Backup Required</p>
                <p className="text-xs text-muted-foreground">
                  7 days since last backup
                </p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>

            <div className="grid grid-cols-2 gap-3">
              <button className="p-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary-hover transition-colors">
                Add User
              </button>
              <button className="p-3 border border-input hover:bg-muted rounded-lg font-medium transition-colors">
                Run Scan
              </button>
              <button className="p-3 border border-input hover:bg-muted rounded-lg font-medium transition-colors">
                View Logs
              </button>
              <button className="p-3 border border-input hover:bg-muted rounded-lg font-medium transition-colors">
                Settings
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">System Performance</h2>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>CPU Usage</span>
                <span className="font-medium">68%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className="bg-primary h-2 rounded-full"
                  style={{ width: "68%" }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Memory Usage</span>
                <span className="font-medium">42%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className="bg-accent h-2 rounded-full"
                  style={{ width: "42%" }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Disk Usage</span>
                <span className="font-medium">78%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className="bg-secondary h-2 rounded-full"
                  style={{ width: "78%" }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Users */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Recent Users</h2>
            <button className="text-sm text-primary hover:text-primary-hover font-medium">
              View all
            </button>
          </div>

          <div className="space-y-3">
            {[
              {
                name: "Alex Johnson",
                email: "alex@example.com",
                status: "active",
              },
              {
                name: "Maria Garcia",
                email: "maria@example.com",
                status: "active",
              },
              {
                name: "David Wilson",
                email: "david@example.com",
                status: "inactive",
              },
              {
                name: "Lisa Chen",
                email: "lisa@example.com",
                status: "active",
              },
              {
                name: "Robert Kim",
                email: "robert@example.com",
                status: "pending",
              },
            ].map((user, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-3 hover:bg-muted/50 rounded-lg"
              >
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-xs font-medium text-primary">
                    {user.name.charAt(0)}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">{user.name}</p>
                  <p className="text-xs text-muted-foreground">{user.email}</p>
                </div>
                <span
                  className={`px-2 py-1 text-xs rounded-full ${
                    user.status === "active"
                      ? "bg-accent/10 text-accent"
                      : user.status === "inactive"
                      ? "bg-muted text-muted-foreground"
                      : "bg-primary/10 text-primary"
                  }`}
                >
                  {user.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
