"use client";

import { motion } from "framer-motion";
import { Activity, Users, Clock, Server } from "lucide-react";

export default function ServerStatus() {
    const stats = [
        { label: "STATUS", value: "Online", icon: Activity, color: "text-emerald-500" },
        { label: "PLAYERS", value: "1,248", icon: Users, color: "text-blue-500" },
        { label: "UPTIME", value: "4d 12h", icon: Clock, color: "text-amber-500" },
        { label: "VERSION", value: "11.2.5", icon: Server, color: "text-purple-500" },
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
                <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-[#0A0A0A] border border-white/5 p-6 rounded-2xl flex items-center gap-4"
                >
                    <div className="p-3 bg-white/5 rounded-xl">
                        <stat.icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                    <div>
                        <p className="text-[10px] font-bold text-gray-500 tracking-widest">{stat.label}</p>
                        <h3 className="text-xl font-bold">{stat.value}</h3>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
