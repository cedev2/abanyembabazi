import { useState, useEffect } from "react";
import { Users, FolderOpen, Handshake, Heart, TrendingUp, Search, BarChart3, PieChart as PieIcon, Activity } from "lucide-react";
import { apiClient } from "@/api/client";
import { Input } from "@/components/ui/input";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, PieChart, Cell, Pie, Legend
} from "recharts";

import { Link, useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const [counts, setCounts] = useState({ staff: 0, projects: 0, applications: 0, pending: 0, pendingVolunteers: 0 });
  const [chartData, setChartData] = useState([]);
  const [pieData, setPieData] = useState([]);
  const [statusData, setStatusData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([
      apiClient.entities('staff').list(),
      apiClient.entities('projects').list(),
      apiClient.entities('applications').list(),
      apiClient.entities('volunteers').list(),
    ]).then(([staff, projects, apps, volunteers]) => {
      const allApps = apps || [];
      const allVols = volunteers || [];

      setCounts({
        staff: staff.length,
        projects: projects.length,
        applications: allApps.length,
        pending: allApps.filter(a => a.status === "Pending").length,
        pendingVolunteers: allVols.filter(v => v.status === "Pending").length,
      });

      // Monthly Trends (REAL DATA aggregation)
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      const currentYear = new Date().getFullYear();
      
      const trend = months.map((m, index) => {
        const monthNum = index; // 0-indexed
        
        const appsInMonth = allApps.filter(a => {
          const d = new Date(a.created_at);
          return d.getMonth() === monthNum && d.getFullYear() === currentYear;
        }).length;

        const volsInMonth = allVols.filter(v => {
          const d = new Date(v.created_at);
          return d.getMonth() === monthNum && d.getFullYear() === currentYear;
        }).length;

        return {
          name: m,
          apps: appsInMonth,
          vols: volsInMonth,
        };
      });
      setChartData(trend);

      // Pie Data
      setPieData([
        { name: 'Partners', value: allApps.length },
        { name: 'Volunteers', value: allVols.length },
        { name: 'Staff', value: staff.length },
      ]);

      // Status Overview
      setStatusData([
        { name: 'Pending', count: allApps.filter(a => a.status === 'Pending').length + allVols.filter(v => v.status === 'Pending').length },
        { name: 'Reviewed', count: allApps.filter(a => a.status === 'Reviewed').length + allVols.filter(v => v.status === 'Reviewed').length },
        { name: 'Approved', count: allApps.filter(a => a.status === 'Approved' || a.status === 'Accepted').length },
      ]);
    });
  }, []);


  const stats = [
    { label: "Team Members", value: counts.staff, icon: Users, path: "/admin/staff", color: "text-blue-600 bg-blue-50" },
    { label: "Projects", value: counts.projects, icon: FolderOpen, path: "/admin/projects", color: "text-emerald-600 bg-emerald-50" },
    { label: "Applications", value: counts.applications, icon: Handshake, path: "/admin/applications", color: "text-amber-600 bg-amber-50" },
    { label: "Pending Review", value: counts.pending, icon: TrendingUp, path: "/admin/applications", color: "text-rose-600 bg-rose-50" },
    { label: "Pending Volunteers", value: counts.pendingVolunteers, icon: Users, path: "/admin/volunteers", color: "text-violet-600 bg-violet-50" },
  ];

  const quickLinks = [
    { label: "Add New Staff Member", path: "/admin/staff", icon: Users },
    { label: "Add New Project", path: "/admin/projects", icon: FolderOpen },
    { label: "Review Applications", path: "/admin/applications", icon: Handshake },
    { label: "Update Site Settings", path: "/admin/settings", icon: Heart },
  ];

  const COLORS = ['#10b981', '#f59e0b', '#3b82f6', '#ef4444'];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-heading text-3xl font-bold text-foreground">Welcome back</h2>
          <p className="text-muted-foreground mt-1">Here's an overview of your organization's platform.</p>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search platform..." 
            className="pl-9 rounded-xl bg-card border-border h-10 shadow-sm"
            onKeyDown={(e) => {
               if (e.key === 'Enter') {
                  navigate(`/admin/applications?q=${e.target.value}`);
               }
            }}
          />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {stats.map((s, i) => {
          const Icon = s.icon;
          return (
            <Link key={i} to={s.path} className="bg-card rounded-2xl border border-border p-5 hover:shadow-md transition-shadow group">
              <div className={`inline-flex h-9 w-9 rounded-xl items-center justify-center mb-3 ${s.color}`}>
                <Icon className="h-4.5 w-4.5" />
              </div>
              <p className="font-heading text-2xl font-bold text-foreground">{s.value}</p>
              <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider mt-1">{s.label}</p>
            </Link>
          );
        })}
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Trend Chart (Area Chart now) */}
        <div className="lg:col-span-2 lg:row-span-2 bg-card rounded-2xl border border-border p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              <h3 className="font-heading font-semibold text-foreground text-lg">Growth Overview</h3>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorApps" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorVols" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Area type="monotone" dataKey="apps" name="Applications" stroke="#10b981" fillOpacity={1} fill="url(#colorApps)" strokeWidth={3} />
                <Area type="monotone" dataKey="vols" name="Volunteers" stroke="#f59e0b" fillOpacity={1} fill="url(#colorVols)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Status Breakdown (Bar Chart) */}
        <div className="bg-card rounded-2xl border border-border p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <BarChart3 className="h-5 w-5 text-primary" />
            <h3 className="font-heading font-semibold text-foreground text-lg">Status Overview</h3>
          </div>
          <div className="h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                <YAxis hide />
                <Tooltip cursor={{fill: '#f8fafc'}} />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 0 ? '#f59e0b' : index === 1 ? '#3b82f6' : '#10b981'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Inquiry Distribution (Pie Chart) */}
        <div className="bg-card rounded-2xl border border-border p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <PieIcon className="h-5 w-5 text-primary" />
            <h3 className="font-heading font-semibold text-foreground text-lg">Inquiry Distribution</h3>
          </div>
          <div className="h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={75} label>
                  {pieData.map((entry, index) => (
                    <Cell key={`pie-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="font-heading font-semibold text-lg text-foreground mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickLinks.map((ql, i) => {
            const Icon = ql.icon;
            return (
              <Link
                key={i}
                to={ql.path}
                className="flex items-center gap-3 bg-card rounded-xl border border-border p-4 hover:border-primary/50 hover:shadow-sm transition-all"
              >
                <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Icon className="h-4 w-4 text-primary" />
                </div>
                <span className="font-medium text-sm text-foreground">{ql.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}