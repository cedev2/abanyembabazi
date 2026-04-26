import { useState, useEffect } from "react";
import { apiClient } from "@/api/client";

import { Users, FolderOpen, Handshake, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

export default function Dashboard() {
  const [staffCount, setStaffCount] = useState(0);
  const [projectCount, setProjectCount] = useState(0);
  const [applicationCount, setApplicationCount] = useState(0);
  const [pendingCount, setPendingCount] = useState(0);

  useEffect(() => {
    Promise.all([
      apiClient.entities('staff').list(),
      apiClient.entities('projects').list(),
      apiClient.entities('applications').list(),
    ]).then(([staff, projects, apps]) => {
      setStaffCount((staff || []).length);
      setProjectCount((projects || []).length);
      setApplicationCount((apps || []).length);
      setPendingCount((apps || []).filter((a) => a.status === "Pending").length);
    });
  }, []);


  const cards = [
    { icon: Users, label: "Team Members", value: staffCount, color: "bg-blue-100 text-blue-700" },
    { icon: FolderOpen, label: "Projects", value: projectCount, color: "bg-green-100 text-green-700" },
    { icon: Handshake, label: "Total Applications", value: applicationCount, color: "bg-purple-100 text-purple-700" },
    { icon: TrendingUp, label: "Pending Review", value: pendingCount, color: "bg-amber-100 text-amber-700" },
  ];

  return (
    <div>
      <h2 className="font-heading text-2xl font-bold mb-6">Dashboard Overview</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card, i) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-background rounded-xl border border-border p-6"
            >
              <div className={`w-10 h-10 rounded-lg ${card.color} flex items-center justify-center mb-4`}>
                <Icon className="h-5 w-5" />
              </div>
              <div className="font-heading text-3xl font-bold">{card.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{card.label}</div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}