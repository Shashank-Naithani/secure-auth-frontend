import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Shield,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  BarChart3,
  FileText,
  Activity,
  Key,
  AlertCircle,
  UserCog,
  X,
} from "lucide-react";
import { logoutUser } from "../../app/features/authFeatures/authThunks";
import { useDispatch } from "react-redux";

const AdminSidebar = ({ onMobileClose, isMobile }) => {
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Reset collapsed state when opening on mobile
  useEffect(() => {
    if (isMobile) {
      setIsCollapsed(false);
    }
  }, [isMobile]);

  const handleLogout = async () => {
    await dispatch(logoutUser());
    navigate("/");
  };

  const menuItems = [
    {
      title: "Dashboard",
      icon: <LayoutDashboard className="w-5 h-5" />,
      path: "/admin/",
      badge: null,
    },
    {
      title: "User Management",
      icon: <Users className="w-5 h-5" />,
      path: "/admin/users",
      badge: null,
    },
  ];

  const isActive = (path) => {
    return (
      location.pathname === path || location.pathname.startsWith(path + "/")
    );
  };

  return (
    <div
      className={`h-screen bg-card border-r border-border flex flex-col transition-all duration-300 ${
        isMobile ? "w-64" : isCollapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div
          className={`flex items-center justify-between ${
            (isMobile ? false : isCollapsed) ? "justify-center" : ""
          }`}
        >
          {(!isMobile && !isCollapsed) || isMobile ? (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-primary to-primary-glow flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-lg">Admin Panel</h2>
                <p className="text-xs text-muted-foreground">SecureAuth</p>
              </div>
            </div>
          ) : (
            <div className="w-10 h-10 rounded-xl bg-linear-to-br from-primary to-primary-glow flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
          )}

          {/* Desktop Collapse Button */}
          {!isMobile && (
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="p-2 rounded-lg hover:bg-muted transition-colors"
            >
              {isCollapsed ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronLeft className="w-4 h-4" />
              )}
            </button>
          )}

          {/* Mobile Close Button (X) */}
          {isMobile && (
            <button
              onClick={onMobileClose}
              className="p-2 rounded-lg hover:bg-muted transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* User Info */}
      {((!isMobile && !isCollapsed) || isMobile) && (
        <div className="p-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-linear-to-br from-primary to-accent flex items-center justify-center">
              <UserCog className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm truncate">Admin User</p>
              <p className="text-xs text-muted-foreground truncate">
                admin@secureauth.com
              </p>
            </div>
            <div className="px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded">
              Admin
            </div>
          </div>
        </div>
      )}

      {/* Menu Items */}
      <div className="flex-1 overflow-y-auto py-4 px-3">
        <nav className="space-y-1">
          {menuItems.map((item) => (
            <div key={item.title}>
              <Link
                to={item.path}
                onClick={onMobileClose}
                className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-colors ${
                  isActive(item.path)
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                } ${(isMobile ? false : isCollapsed) ? "justify-center" : ""}`}
              >
                <span
                  className={`${
                    isActive(item.path)
                      ? "text-primary-foreground"
                      : "text-muted-foreground"
                  }`}
                >
                  {item.icon}
                </span>

                {((!isMobile && !isCollapsed) || isMobile) && (
                  <>
                    <span className="flex-1 text-sm font-medium">
                      {item.title}
                    </span>
                    {item.badge && (
                      <span className="px-2 py-1 text-xs font-medium bg-destructive text-destructive-foreground rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </>
                )}

                {(isMobile ? false : isCollapsed) && item.badge && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 text-xs flex items-center justify-center bg-destructive text-destructive-foreground rounded-full">
                    {item.badge}
                  </span>
                )}
              </Link>

              {/* Sub-items */}
              {((!isMobile && !isCollapsed) || isMobile) && item.subItems && (
                <div className="ml-6 mt-1 space-y-1">
                  {item.subItems.map((subItem) => (
                    <Link
                      key={subItem.title}
                      to={subItem.path}
                      onClick={onMobileClose}
                      className={`flex items-center gap-2 px-3 py-2 text-sm rounded transition-colors ${
                        isActive(subItem.path)
                          ? "bg-primary/10 text-primary"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`}
                    >
                      <div className="w-1 h-1 rounded-full bg-current" />
                      {subItem.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>

      {/* Footer */}
      <div className="border-t border-border p-4">
        {(!isMobile && !isCollapsed) || isMobile ? (
          <div className="space-y-3">
            <div className="flex items-center gap-3 px-3 py-2 bg-muted rounded-lg">
              <div className="w-8 h-8 rounded-lg bg-linear-to-br from-accent to-accent-hover flex items-center justify-center">
                <Shield className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-medium">System Status</p>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  <p className="text-xs text-muted-foreground">
                    All systems normal
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-3 w-full px-3 py-3 text-muted-foreground hover:bg-muted hover:text-foreground rounded-lg transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span className="text-sm font-medium flex-1 text-left">
                Logout
              </span>
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center space-y-3">
            <div className="w-8 h-8 rounded-lg bg-linear-to-br from-accent to-accent-hover flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <button className="p-2 text-muted-foreground hover:bg-muted hover:text-foreground rounded-lg transition-colors">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminSidebar;
