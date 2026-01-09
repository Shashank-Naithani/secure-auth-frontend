import { useState, useEffect, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  Shield,
  Monitor,
  Smartphone,
  Tablet,
  Laptop,
  Globe,
  Calendar,
  Clock,
  AlertCircle,
  LogOut,
  Trash2,
  Power,
  Loader2,
  ChevronDown,
  RefreshCw,
} from "lucide-react";
import {
  fetchActiveSessions,
  revokeSession,
  logoutAllSessions,
} from "../../app/features/userFeatures/userThunks";

const SessionManagement = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { sessions, error, sessionsStatus } = useSelector(
    (state) => state.user
  );
  const [showLogoutAllModal, setShowLogoutAllModal] = useState(false);
  const [revokingSession, setRevokingSession] = useState(null);
  const [isLoggingOutAll, setIsLoggingOutAll] = useState(false);
  const [expandedSession, setExpandedSession] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [hasFetched, setHasFetched] = useState(false);

  // Fetch sessions with debouncing
  const loadSessions = useCallback(async () => {
    if (!hasFetched || isRefreshing) {
      setIsRefreshing(true);
      try {
        await dispatch(fetchActiveSessions()).unwrap();
        setHasFetched(true);
      } catch (error) {
        console.error("Failed to fetch sessions:", error);
      } finally {
        setIsRefreshing(false);
      }
    }
  }, [dispatch, hasFetched, isRefreshing]);

  // Initial load only once
  useEffect(() => {
    if (sessionsStatus === "idle") {
      loadSessions();
    }
  }, [hasFetched, loadSessions]);

  // Manual refresh function
  const handleRefresh = () => {
    loadSessions();
  };

  const getDeviceIcon = (deviceInfo) => {
    const device = deviceInfo?.toLowerCase() || "";
    if (device.includes("iphone") || device.includes("android")) {
      return <Smartphone className="w-4 h-4" />;
    } else if (device.includes("ipad") || device.includes("tablet")) {
      return <Tablet className="w-4 h-4" />;
    } else if (device.includes("mac") || device.includes("windows")) {
      return <Laptop className="w-4 h-4" />;
    } else {
      return <Monitor className="w-4 h-4" />;
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatTime = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const timeAgo = (dateString) => {
    if (!dateString) return "Never";
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffMins < 60) {
      return `${diffMins} minute${diffMins !== 1 ? "s" : ""} ago`;
    } else if (diffHours < 24) {
      return `${diffHours} hour${diffHours !== 1 ? "s" : ""} ago`;
    } else if (diffDays < 30) {
      return `${diffDays} day${diffDays !== 1 ? "s" : ""} ago`;
    } else {
      return formatDate(dateString);
    }
  };

  const handleRevokeSession = async (sessionId) => {
    setRevokingSession(sessionId);
    try {
      await dispatch(revokeSession(sessionId)).unwrap();
      // Refresh sessions after revoking
      handleRefresh();
    } catch (error) {
      console.error("Failed to revoke session:", error);
    } finally {
      setRevokingSession(null);
    }
  };

  const handleLogoutAll = async () => {
    setIsLoggingOutAll(true);
    try {
      await dispatch(logoutAllSessions()).unwrap();
      setShowLogoutAllModal(false);
      // Refresh sessions after logging out all
      navigate("/", { replace: true });
    } catch (error) {
      console.error("Failed to logout all sessions:", error);
    } finally {
      setIsLoggingOutAll(false);
    }
  };

  const toggleSessionDetails = (sessionId) => {
    setExpandedSession(expandedSession === sessionId ? null : sessionId);
  };

  // Initial loading state
  if (sessionsStatus === "loading") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 text-primary animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading sessions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">
                  Session Management
                </h1>
                <p className="text-sm text-muted-foreground">
                  Manage your active login sessions
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="flex items-center gap-2 px-3 py-2 border border-border rounded-lg text-sm hover:bg-muted transition-colors disabled:opacity-50"
              >
                <RefreshCw
                  className={`w-4 h-4 ${isRefreshing ? "animate-spin" : ""}`}
                />
                {isRefreshing ? "Refreshing..." : "Refresh"}
              </button>
              <Link
                to="/user-profile"
                className="text-primary hover:text-primary-hover font-medium text-sm"
              >
                ← Back to Profile
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Error Banner */}
        {error && (
          <div className="mb-6 bg-destructive/10 border border-destructive/20 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-destructive" />
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">
                  Failed to load sessions
                </p>
                <p className="text-sm text-muted-foreground">{error}</p>
              </div>
              <button
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="px-3 py-1 bg-destructive text-destructive-foreground text-sm rounded hover:bg-destructive/90 transition-colors disabled:opacity-50"
              >
                Retry
              </button>
            </div>
          </div>
        )}

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Sessions</p>
                <p className="text-3xl font-bold text-foreground mt-2">
                  {sessions?.totalSessions || 0}
                </p>
              </div>
              <div className="p-3 bg-primary/10 rounded-lg">
                <Monitor className="w-6 h-6 text-primary" />
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Current Session</p>
                <p className="text-lg font-semibold text-foreground mt-2">
                  {sessions?.currentSession ? "Active" : "Not Found"}
                </p>
              </div>
              <div className="p-3 bg-accent/10 rounded-lg">
                <Monitor className="w-6 h-6 text-accent" />
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Other Sessions</p>
                <p className="text-3xl font-bold text-foreground mt-2">
                  {sessions?.otherSessions?.length || 0}
                </p>
              </div>
              <div className="p-3 bg-secondary/10 rounded-lg">
                <Smartphone className="w-6 h-6 text-secondary" />
              </div>
            </div>
          </div>
        </div>

        {/* Current Session */}
        {sessions?.currentSession && (
          <div className="bg-card border border-border rounded-lg p-6 mb-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent/10 rounded-lg">
                  <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-foreground">
                    Current Session
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    You're currently using this device
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    {getDeviceIcon(sessions.currentSession.device)}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">
                      {sessions.currentSession.device || "Unknown Device"}
                    </p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Globe className="w-3 h-3" />
                        {sessions.currentSession.ip || "IP Not Available"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Last used</p>
                  <p className="font-medium text-foreground">
                    {timeAgo(sessions.currentSession.lastUsedAt)}
                  </p>
                </div>
              </div>

              {/* Session Details */}
              {/* <div className="border border-border rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleSessionDetails("current")}
                  className="w-full p-4 flex items-center justify-between hover:bg-muted/30 transition-colors"
                >
                  <span className="font-medium text-foreground">
                    Session Details
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      expandedSession === "current" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {expandedSession === "current" && (
                  <div className="p-4 border-t border-border bg-muted/10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div>
                          <p className="text-xs text-muted-foreground">
                            Device Info
                          </p>
                          <p className="font-medium">
                            {sessions.currentSession.device || "Unknown"}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">
                            IP Address
                          </p>
                          <p className="font-medium">
                            {sessions.currentSession.ip || "Not Available"}
                          </p>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div>
                          <p className="text-xs text-muted-foreground">
                            Session Created
                          </p>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-3 h-3 text-muted-foreground" />
                            <span className="font-medium">
                              {formatDate(sessions.currentSession.createdAt)}
                            </span>
                            {sessions.currentSession.createdAt && (
                              <>
                                <span className="text-muted-foreground">
                                  at
                                </span>
                                <span className="font-medium">
                                  {formatTime(
                                    sessions.currentSession.createdAt
                                  )}
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">
                            Last Activity
                          </p>
                          <div className="flex items-center gap-2">
                            <Clock className="w-3 h-3 text-muted-foreground" />
                            <span className="font-medium">
                              {formatDate(sessions.currentSession.lastUsedAt)}
                            </span>
                            {sessions.currentSession.lastUsedAt && (
                              <>
                                <span className="text-muted-foreground">
                                  at
                                </span>
                                <span className="font-medium">
                                  {formatTime(
                                    sessions.currentSession.lastUsedAt
                                  )}
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div> */}
            </div>
          </div>
        )}

        {/* Other Sessions */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-foreground">
                Other Active Sessions
              </h2>
              <p className="text-sm text-muted-foreground">
                Manage sessions on other devices
              </p>
            </div>
            {sessions?.otherSessions?.length > 0 && (
              <button
                onClick={() => setShowLogoutAllModal(true)}
                className="flex items-center gap-2 px-4 py-2 bg-destructive text-destructive-foreground text-sm font-medium rounded-lg hover:bg-destructive/90 transition-colors"
              >
                <Power className="w-4 h-4" />
                Logout All Others
              </button>
            )}
          </div>

          {!sessions?.otherSessions?.length ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-muted/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-medium text-foreground mb-2">
                No Other Active Sessions
              </h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                You're only signed in on this device
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {sessions.otherSessions.map((session) => (
                <div
                  key={session.id}
                  className="border border-border rounded-lg p-4 hover:border-primary/30 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="p-3 bg-secondary/10 rounded-lg">
                        {getDeviceIcon(session.device)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-foreground">
                              {session.device || "Unknown Device"}
                            </p>
                            <div className="flex items-center gap-3 mt-1">
                              <span className="flex items-center gap-1 text-sm text-muted-foreground">
                                <Globe className="w-3 h-3" />
                                {session.ip || "IP Not Available"}
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-muted-foreground">
                              Last active
                            </p>
                            <p className="font-medium text-foreground">
                              {timeAgo(session.lastUsedAt)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      <button
                        onClick={() => handleRevokeSession(session.id)}
                        disabled={revokingSession === session.id}
                        className="flex items-center gap-2 px-3 py-2 bg-destructive/10 text-destructive text-sm font-medium rounded-lg hover:bg-destructive/20 transition-colors disabled:opacity-50"
                      >
                        {revokingSession === session.id ? (
                          <>
                            <Loader2 className="w-3 h-3 animate-spin" />
                            Revoking...
                          </>
                        ) : (
                          <>
                            <Trash2 className="w-4 h-4" />
                            Revoke
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Logout All Modal */}
      {showLogoutAllModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-card rounded-lg border border-border max-w-md w-full p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-destructive/10 rounded-lg">
                <AlertCircle className="w-5 h-5 text-destructive" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground">
                  Logout All Other Sessions
                </h3>
                <p className="text-sm text-muted-foreground">
                  This will sign you out from all devices except this one
                </p>
              </div>
            </div>

            <div className="bg-muted/30 rounded-lg p-4 mb-6">
              <p className="text-sm text-foreground font-medium mb-2">
                {sessions?.otherSessions?.length} session
                {sessions?.otherSessions?.length !== 1 ? "s" : ""} will be
                revoked:
              </p>
              <ul className="space-y-2 max-h-40 overflow-y-auto">
                {sessions?.otherSessions?.map((session) => (
                  <li
                    key={session.id}
                    className="text-sm text-muted-foreground flex items-center gap-2"
                  >
                    <div className="w-2 h-2 bg-destructive rounded-full shrink-0" />
                    {session.device || "Unknown Device"}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowLogoutAllModal(false)}
                className="px-4 py-2 border border-border text-foreground rounded-lg hover:bg-muted transition-colors"
                disabled={isLoggingOutAll}
              >
                Cancel
              </button>
              <button
                onClick={handleLogoutAll}
                disabled={isLoggingOutAll}
                className="px-4 py-2 bg-destructive text-destructive-foreground font-medium rounded-lg hover:bg-destructive/90 transition-colors disabled:opacity-50 flex items-center gap-2"
              >
                {isLoggingOutAll ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Logging Out...
                  </>
                ) : (
                  <>
                    <LogOut className="w-4 h-4" />
                    Logout All Others
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SessionManagement;
