import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Terminal, 
  Users, 
  ShieldAlert, 
  Trash2, 
  Database, 
  Activity, 
  Zap, 
  LogOut,
  AlertTriangle,
  CheckCircle,
  FileText,
  Heart
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { apiClient } from "@/api/client";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from "recharts";

export default function DevDashboard() {
  const [admins, setAdmins] = useState([]);
  const [stats, setStats] = useState({ apps: 0, vols: 0, projects: 0, donations: 0, visits: 0, totalAmount: 0 });
  const [loading, setLoading] = useState(true);
  const [chartData, setChartData] = useState([]);
  const navigate = useNavigate();

  const loadData = async () => {
    setLoading(true);
    try {
      const [allAdmins, allApps, allVols, allProjects, allDonations, settings] = await Promise.all([
        apiClient.entities('Admins').list(),
        apiClient.entities('applications').list(),
        apiClient.entities('volunteers').list(),
        apiClient.entities('projects').list(),
        apiClient.entities('donations').list(),
        apiClient.settings.get(),
      ]);

      const allDons = allDonations || [];
      const totalAmt = allDons.reduce((acc, d) => acc + (parseFloat(d.amount) || 0), 0);

      setAdmins(allAdmins || []);
      setStats({
        apps: allApps?.length || 0,
        vols: allVols?.length || 0,
        projects: allProjects?.length || 0,
        donations: allDons.length,
        totalAmount: totalAmt,
        visits: settings?.dashboard_visits || 0
      });

      // Increment visits (internal logic)
      if (settings) {
        apiClient.entities('settings').update(settings.id, { 
          ...settings, 
          dashboard_visits: (parseInt(settings.dashboard_visits) || 0) + 1 
        }).catch(e => console.error("Failed to increment visits", e));
      }

      // Prepare analytics data
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      const data = months.map((month, idx) => ({
        name: month,
        interactions: (allApps || []).filter(a => new Date(a.created_at).getMonth() === idx).length + 
                      (allVols || []).filter(v => new Date(v.created_at).getMonth() === idx).length,
        projects: (allProjects || []).filter(p => new Date(p.created_at).getMonth() === idx).length
      }));
      setChartData(data);

    } catch (error) {
      console.error("Dev Data Load Failed", error);
      if ((error.message || "").toLowerCase().includes("unauthorized")) {
        handleLogout();
        return;
      }
    }
    setLoading(false);
  };

  useEffect(() => {
    if (!localStorage.getItem("dev_auth") || !localStorage.getItem("dev_token")) {
      navigate("/dev-login");
      return;
    }
    loadData();
  }, []);

  const toggleAdminStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === 'Active' ? 'Deactivated' : 'Active';
    try {
      await apiClient.entities('Admins').update(id, { status: newStatus });
      loadData();
    } catch (err) {
      alert("Status update failed: " + err.message);
    }
  };

  const revokeAdmin = async (id) => {
    if (!confirm("CRITICAL: Are you sure you want to revoke this administrator's access? This action is irreversible.")) return;
    try {
      await apiClient.entities('Admins').delete(id);
      loadData();
    } catch (err) {
      alert("Revoke failed: " + err.message);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("dev_auth");
    localStorage.removeItem("dev_token");
    navigate("/dev-login");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center font-mono">
        <div className="text-emerald-500 animate-pulse text-sm uppercase tracking-widest">
          Initializing_Secure_Terminal_Connection...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-emerald-500 font-mono p-4 md:p-8">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12 border-b border-emerald-500/10 pb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-xl bg-emerald-500 flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.2)]">
              <Terminal className="h-6 w-6 text-black" />
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tighter uppercase">DEV_CMD_CENTER</h1>
          </div>
          <p className="text-[10px] text-emerald-500/40 uppercase tracking-[0.4em] ml-13">System Overseer: Cedrick // Status: Online</p>
        </div>
        <div className="flex items-center gap-4">
          <Button onClick={loadData} variant="outline" className="border-emerald-500/20 bg-transparent text-emerald-500 hover:bg-emerald-500/5 text-xs uppercase tracking-widest h-10 px-6 rounded-xl">
            Refresh_Nodes
          </Button>
          <Button onClick={handleLogout} className="bg-rose-500 text-white hover:bg-rose-600 text-xs uppercase tracking-widest h-10 px-6 rounded-xl shadow-[0_0_20px_rgba(244,63,94,0.2)]">
            <LogOut className="h-4 w-4 mr-2" /> Terminate_Session
          </Button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
        {/* Stat Cards */}
        {[
          { label: "Total_Donations", val: stats.totalAmount.toLocaleString() + " RWF", icon: Heart, color: "rose" },
          { label: "Portal_Visits", val: stats.visits, icon: Activity, color: "emerald" },
          { label: "Volunteer_Grid", val: stats.vols, icon: Users, color: "emerald" },
          { label: "System_Entities", val: stats.projects + stats.apps, icon: Database, color: "emerald" },
        ].map((s, i) => (
          <div key={i} className="bg-[#0a0a0a] border border-emerald-500/10 rounded-2xl p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-2 opacity-5">
              <s.icon className="h-16 w-16" />
            </div>
            <p className="text-[10px] uppercase tracking-widest text-emerald-500/40 mb-1">{s.label}</p>
            <div className="flex items-end gap-2">
              <h3 className="text-2xl font-bold text-white tracking-tighter">{s.val}</h3>
              <div className="h-4 w-1 bg-emerald-500 mb-1.5 animate-pulse" />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Admin Management Section */}
        <div className="xl:col-span-2 space-y-6">
          <div className="bg-[#0a0a0a] border border-emerald-500/10 rounded-2xl overflow-hidden">
            <div className="p-6 border-b border-emerald-500/10 flex items-center justify-between">
              <h3 className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 text-emerald-500" /> Admin_Access_Control
              </h3>
              <span className="text-[10px] text-emerald-500/40 uppercase">{admins.length} ACTIVE_SESSIONS</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-emerald-500/[0.02] text-[10px] uppercase tracking-widest text-emerald-500/40 border-b border-emerald-500/10">
                  <tr>
                    <th className="px-6 py-4 font-bold">Admin_Identity</th>
                    <th className="px-6 py-4 font-bold">Access_Status</th>
                    <th className="px-6 py-4 font-bold text-right">Action_Command</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-emerald-500/5">
                  {admins.map(admin => {
                    const isActive = admin.status !== 'Deactivated';
                    return (
                      <tr key={admin.id} className="hover:bg-emerald-500/[0.01] transition-colors group">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="h-8 w-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-xs font-bold text-emerald-500 border border-emerald-500/20 uppercase">
                              {admin.email[0]}
                            </div>
                            <div>
                              <p className="text-xs font-bold text-white uppercase tracking-wider">{admin.email}</p>
                              <p className="text-[10px] text-emerald-500/40 uppercase">ID: {admin.id}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`text-[10px] px-2 py-1 rounded-md border uppercase font-bold tracking-tighter ${
                            isActive ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-rose-500/10 text-rose-500 border-rose-500/20'
                          }`}>
                            {isActive ? 'Active_Node' : 'Deactivated'}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button 
                              onClick={() => toggleAdminStatus(admin.id, admin.status)}
                              className={`h-8 px-3 rounded-lg flex items-center justify-center text-[10px] font-bold uppercase transition-all border ${
                                isActive 
                                ? 'bg-amber-500/10 text-amber-500 border-amber-500/20 hover:bg-amber-500 hover:text-black' 
                                : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20 hover:bg-emerald-500 hover:text-black'
                              }`}
                            >
                              {isActive ? 'Deactivate' : 'Activate'}
                            </button>
                            <button 
                              onClick={() => revokeAdmin(admin.id)}
                              className="h-8 w-8 rounded-lg bg-rose-500/10 flex items-center justify-center text-rose-500 hover:bg-rose-500 hover:text-white transition-all border border-rose-500/20"
                              title="Revoke Access"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-[#0a0a0a] border border-emerald-500/10 rounded-2xl p-6">
            <h3 className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2 mb-6">
              <Activity className="h-4 w-4 text-emerald-500" /> System_Interaction_Flux
            </h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorInter" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#10b98110" />
                  <XAxis dataKey="name" stroke="#10b98150" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis stroke="#10b98150" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #10b98120', fontSize: '10px', color: '#10b981' }}
                    itemStyle={{ color: '#10b981' }}
                  />
                  <Area type="monotone" dataKey="interactions" stroke="#10b981" fillOpacity={1} fill="url(#colorInter)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          <div className="bg-[#0a0a0a] border border-emerald-500/10 rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
            <h3 className="text-[10px] font-bold text-white uppercase tracking-[0.2em] mb-4">Security_Audit_Log</h3>
            <div className="space-y-4">
              {[
                { type: 'warning', msg: 'Multiple failed logins from 192.168.1.1', time: '2m ago' },
                { type: 'success', msg: 'System backup synchronized successfully', time: '45m ago' },
                { type: 'info', msg: 'New admin account created by Admin_01', time: '2h ago' },
                { type: 'warning', msg: 'High bandwidth usage detected in Node_B', time: '5h ago' },
              ].map((log, i) => (
                <div key={i} className="flex gap-3">
                  {log.type === 'warning' ? <AlertTriangle className="h-3 w-3 text-amber-500 shrink-0 mt-0.5" /> : 
                   log.type === 'success' ? <CheckCircle className="h-3 w-3 text-emerald-500 shrink-0 mt-0.5" /> :
                   <Zap className="h-3 w-3 text-blue-500 shrink-0 mt-0.5" />}
                  <div>
                    <p className="text-[10px] text-white/70 leading-relaxed tracking-wider uppercase">{log.msg}</p>
                    <p className="text-[8px] text-emerald-500/30 font-bold">{log.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-emerald-500/[0.03] border border-emerald-500/10 rounded-2xl p-6">
            <h3 className="text-[10px] font-bold text-white uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
              <Activity className="h-3 w-3" /> Hardware_Utilization
            </h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-[8px] uppercase tracking-widest text-emerald-500/50 mb-1">
                  <span>CPU_LOAD</span>
                  <span>24%</span>
                </div>
                <div className="h-1 bg-emerald-500/10 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 w-[24%]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[8px] uppercase tracking-widest text-emerald-500/50 mb-1">
                  <span>RAM_USAGE</span>
                  <span>4.2GB / 16GB</span>
                </div>
                <div className="h-1 bg-emerald-500/10 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 w-[42%]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[8px] uppercase tracking-widest text-emerald-500/50 mb-1">
                  <span>SQL_LATENCY</span>
                  <span>12ms</span>
                </div>
                <div className="h-1 bg-emerald-500/10 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 w-[12%]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
