"use client";

import ServerStatus from "./components/ServerStatus";
import { motion } from "framer-motion";
import { ArrowRight, Terminal, Database, Shield, Github, MessageSquare } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#020202] text-white">
      {/* Header */}
      <header className="border-b border-white/5 backdrop-blur-md bg-black/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center font-bold">C</div>
            <span className="font-bold tracking-tight text-lg">CypherCore</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm text-gray-400 font-medium">
            <Link href="#" className="hover:text-white transition-colors">Documentation</Link>
            <Link href="#" className="hover:text-white transition-colors">API Reference</Link>
            <Link href="#" className="hover:text-white transition-colors">Downloads</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="#" className="bg-white text-black px-4 py-2 rounded-full text-sm font-bold hover:bg-gray-200 transition-colors">
              Get Started
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="py-24 px-6 relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />

          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1]">
                High Performance <br />
                <span className="text-purple-500">WoW Emulation</span>
              </h1>
              <p className="text-lg text-gray-400 mb-10 max-w-lg leading-relaxed">
                CypherCore is an enterprise-grade World of Warcraft server emulator written in C#.
                Experience unparalleled stability and performance with .NET 8.0.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="#" className="bg-purple-600 hover:bg-purple-700 px-8 py-4 rounded-xl font-bold flex items-center gap-2 transition-all group">
                  Deploy Now <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link href="#" className="bg-white/5 hover:bg-white/10 border border-white/10 px-8 py-4 rounded-xl font-bold transition-all">
                  GitHub Source
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative aspect-square max-w-[500px] ml-auto"
            >
              <div className="absolute inset-0 bg-purple-600/20 blur-3xl rounded-full" />
              <div className="relative border border-white/10 rounded-[2rem] overflow-hidden bg-[#0A0A0A]">
                <Image
                  src="/hero-asset.png"
                  alt="Server Cluster"
                  width={500}
                  height={500}
                  className="object-cover w-full h-full"
                  priority
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 px-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-sm font-bold text-gray-500 tracking-[0.2em] mb-12 text-center">LIVE SERVER METRICS</h2>
            <ServerStatus />
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 px-6 border-t border-white/5">
          <div className="max-w-7xl mx-auto text-center mb-20">
            <h2 className="text-4xl font-bold mb-4">Engineered for Excellence</h2>
            <p className="text-gray-400 max-w-xl mx-auto font-light">
              Built on a foundation of performance-first architectural patterns.
            </p>
          </div>
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Scalable Core", desc: "Native C# threading model with zero contention for extreme concurrent player counts.", icon: Terminal },
              { title: "Data Integrity", desc: "Advanced database synchronization with asynchronous persistence for zero data loss.", icon: Database },
              { title: "Cloud Native", desc: "Fully containerized with Docker, ready for automated scaling and orchestration.", icon: Shield },
            ].map((f, i) => (
              <div key={f.title} className="p-8 bg-[#0A0A0A] border border-white/5 rounded-2xl hover:border-purple-500/50 transition-colors">
                <div className="w-12 h-12 bg-purple-600/10 rounded-xl flex items-center justify-center mb-6">
                  <f.icon className="w-6 h-6 text-purple-500" />
                </div>
                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                <p className="text-gray-400 leading-relaxed font-light">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5 bg-black">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center font-bold text-xs text-white">C</div>
              <span className="text-lg font-bold">CypherCore</span>
            </div>
            <p className="text-gray-500 max-w-xs font-light text-sm">
              Pushing the boundaries of game server engineering through C# innovation and open-source collaboration.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-bold mb-6 text-gray-300">STAY CONNECTED</h4>
            <div className="flex gap-4">
              <Link href="#" className="text-gray-500 hover:text-white transition-colors"><Github className="w-5 h-5" /></Link>
              <Link href="#" className="text-gray-500 hover:text-white transition-colors"><MessageSquare className="w-5 h-5" /></Link>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 pt-12 border-t border-white/5 text-[10px] text-gray-600 font-bold uppercase tracking-widest">
          <p>© 2026 CYPHERCORE PROJECT. OPEN SOURCE UNDER GPL.</p>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-white transition-colors">PRIVACY</Link>
            <Link href="#" className="hover:text-white transition-colors">TERMS</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
