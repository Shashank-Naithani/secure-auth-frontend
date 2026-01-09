import { useEffect, useState } from "react";
import {
  Search,
  Filter,
  MoreVertical,
  Eye,
  Shield,
  UserX,
  UserCheck,
  Mail,
  Calendar,
  CheckCircle,
  XCircle,
  Users,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchAllUsers,
  toggleBlockUser,
} from "../../app/features/adminFeatures/adminThunks";

const UserManagement = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");
  const [selectedUsers, setSelectedUsers] = useState([]);
  const dispatch = useDispatch();

  const { users } = useSelector((state) => state.admin);

  useEffect(() => {
    dispatch(fetchAllUsers());
  }, [dispatch]);

  // Mock user data based on your MongoDB schema
  //   const [users, setUsers] = useState([
  //     {
  //       id: 1,
  //       fullName: "John Doe",
  //       email: "john.doe@example.com",
  //       profilePicUrl: "",
  //       isVerified: true,
  //       role: "user",
  //       accountType: "local",
  //       isBlocked: false,
  //       lastLogin: "2024-01-20T14:30:00.000Z",
  //       createdAt: "2024-01-15T10:30:00.000Z",
  //     },
  //     {
  //       id: 2,
  //       fullName: "Jane Smith",
  //       email: "jane.smith@example.com",
  //       profilePicUrl: "",
  //       isVerified: true,
  //       role: "user",
  //       accountType: "google",
  //       isBlocked: false,
  //       lastLogin: "2024-01-20T12:15:00.000Z",
  //       createdAt: "2024-01-10T09:15:00.000Z",
  //     },
  //     {
  //       id: 3,
  //       fullName: "Robert Johnson",
  //       email: "robert@example.com",
  //       profilePicUrl: "",
  //       isVerified: false,
  //       role: "user",
  //       accountType: "local",
  //       isBlocked: true,
  //       lastLogin: "2024-01-18T16:45:00.000Z",
  //       createdAt: "2024-01-05T14:20:00.000Z",
  //     },
  //     {
  //       id: 4,
  //       fullName: "Maria Garcia",
  //       email: "maria.g@example.com",
  //       profilePicUrl: "",
  //       isVerified: true,
  //       role: "admin",
  //       accountType: "both",
  //       isBlocked: false,
  //       lastLogin: "2024-01-20T08:20:00.000Z",
  //       createdAt: "2024-01-12T11:10:00.000Z",
  //     },
  //     {
  //       id: 5,
  //       fullName: "Alex Chen",
  //       email: "alex.chen@example.com",
  //       profilePicUrl: "",
  //       isVerified: true,
  //       role: "user",
  //       accountType: "local",
  //       isBlocked: false,
  //       lastLogin: "2024-01-19T19:30:00.000Z",
  //       createdAt: "2024-01-08T13:45:00.000Z",
  //     },
  //     {
  //       id: 6,
  //       fullName: "Sarah Wilson",
  //       email: "sarah.w@example.com",
  //       profilePicUrl: "",
  //       isVerified: false,
  //       role: "user",
  //       accountType: "google",
  //       isBlocked: true,
  //       lastLogin: "2024-01-17T10:15:00.000Z",
  //       createdAt: "2024-01-03T16:30:00.000Z",
  //     },
  //   ]);

  const filters = [
    { id: "all", label: "All Users", count: users.length },
    {
      id: "active",
      label: "Active",
      count: users.filter((u) => !u.isBlocked).length,
    },
    {
      id: "blocked",
      label: "Blocked",
      count: users.filter((u) => u.isBlocked).length,
    },
    {
      id: "admin",
      label: "Admins",
      count: users.filter((u) => u.role === "admin").length,
    },
    {
      id: "unverified",
      label: "Unverified",
      count: users.filter((u) => !u.isVerified).length,
    },
  ];

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      searchTerm === "" ||
      user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter =
      filter === "all" ||
      (filter === "active" && !user.isBlocked) ||
      (filter === "blocked" && user.isBlocked) ||
      (filter === "admin" && user.role === "admin") ||
      (filter === "unverified" && !user.isVerified);

    return matchesSearch && matchesFilter;
  });

  //   const toggleBlockUser = (userId) => {
  //     setUsers(
  //       users.map((user) =>
  //         user.id === userId ? { ...user, isBlocked: !user.isBlocked } : user
  //       )
  //     );
  //     setSelectedUsers(selectedUsers.filter((id) => id !== userId));
  //   };

  const toggleBlockUserHandler = (userId) => {
    dispatch(toggleBlockUser(userId));
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatDateTime = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">User Management</h1>
        <p className="text-muted-foreground">
          Manage user accounts, permissions, and access control
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div className="p-2 rounded-lg bg-primary/10 text-primary">
              <Users className="w-5 h-5" />
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold">{users.length}</p>
              <p className="text-sm text-muted-foreground">Total Users</p>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div className="p-2 rounded-lg bg-accent/10 text-accent">
              <UserCheck className="w-5 h-5" />
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold">
                {users.filter((u) => !u.isBlocked).length}
              </p>
              <p className="text-sm text-muted-foreground">Active Users</p>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div className="p-2 rounded-lg bg-destructive/10 text-destructive">
              <UserX className="w-5 h-5" />
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold">
                {users.filter((u) => u.isBlocked).length}
              </p>
              <p className="text-sm text-muted-foreground">Blocked Users</p>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div className="p-2 rounded-lg bg-secondary/10 text-secondary">
              <Shield className="w-5 h-5" />
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold">
                {users.filter((u) => u.role === "admin").length}
              </p>
              <p className="text-sm text-muted-foreground">Admin Users</p>
            </div>
          </div>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="bg-card border border-border rounded-lg p-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search users by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          {/* Filters */}
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <div className="flex flex-wrap gap-2">
              {filters.map((filterItem) => (
                <button
                  key={filterItem.id}
                  onClick={() => setFilter(filterItem.id)}
                  className={`px-3 py-1 text-sm rounded-full transition-colors ${
                    filter === filterItem.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {filterItem.label} ({filterItem.count})
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50 border-b border-border">
              <tr>
                <th className="text-left p-4 font-medium text-sm">User</th>
                <th className="text-left p-4 font-medium text-sm">Status</th>
                <th className="text-left p-4 font-medium text-sm">Role</th>
                <th className="text-left p-4 font-medium text-sm">
                  Account Type
                </th>
                <th className="text-left p-4 font-medium text-sm">
                  Last Login
                </th>
                <th className="text-left p-4 font-medium text-sm">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr
                  key={user._id}
                  className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors"
                >
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      {user.profilePicUrl ? (
                        <img
                          src={user.profilePicUrl}
                          alt={user.fullName}
                          className="w-10 h-10 rounded-full"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-linear-to-br from-primary to-accent flex items-center justify-center">
                          <span className="text-white font-medium text-sm">
                            {user.fullName.charAt(0)}
                          </span>
                        </div>
                      )}
                      <div>
                        <p className="font-medium">{user.fullName}</p>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Mail className="w-3 h-3" />
                          {user.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      {user.isBlocked ? (
                        <div className="flex items-center gap-1 px-2 py-1 bg-destructive/10 text-destructive rounded-full text-xs">
                          <XCircle className="w-3 h-3" />
                          Blocked
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 px-2 py-1 bg-accent/10 text-accent rounded-full text-xs">
                          <CheckCircle className="w-3 h-3" />
                          Active
                        </div>
                      )}
                      {user.isVerified ? (
                        <div className="flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary rounded-full text-xs">
                          <Shield className="w-3 h-3" />
                          Verified
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 px-2 py-1 bg-muted text-muted-foreground rounded-full text-xs">
                          Unverified
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        user.role === "admin"
                          ? "bg-primary/10 text-primary"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        user.accountType === "google"
                          ? "bg-accent/10 text-accent"
                          : user.accountType === "both"
                          ? "bg-primary/10 text-primary"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {user.accountType}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {formatDateTime(user.lastLogin)}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => toggleBlockUserHandler(user._id)}
                        className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                          user.isBlocked
                            ? "bg-accent text-accent-foreground hover:bg-accent/90"
                            : "bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        }`}
                      >
                        {user.isBlocked ? "Unblock" : "Block"}
                      </button>
                      <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {filteredUsers.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium mb-2">No users found</h3>
            <p className="text-muted-foreground">
              {searchTerm
                ? `No results for "${searchTerm}"`
                : "No users match the selected filter"}
            </p>
          </div>
        )}

        {/* Pagination/Floating Actions */}
        <div className="p-4 border-t border-border flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Showing {filteredUsers.length} of {users.length} users
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserManagement;
