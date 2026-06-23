import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Section } from "../layout/Section";
import Finance3D from "../canvas/Finance3D";
import { TrendingUp, ArrowDownRight, ArrowUpRight, DollarSign, Wallet } from "lucide-react";
import { collection, query, orderBy, limit, onSnapshot, addDoc, serverTimestamp } from "firebase/firestore";
import { db, auth } from "@/src/firebase";
import { onAuthStateChanged, signInAnonymously } from "firebase/auth";

interface Transaction {
  id: string;
  amount: number;
  category: string;
  type: "income" | "expense";
  date: any;
}

const FinanceDashboard = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [balance, setBalance] = useState(12540.50);
  const [user, setUser] = useState<any>(null);
  const [isOfflineMode, setIsOfflineMode] = useState(false);

  // Helper to format date cleanly in both offline (string) and online (firebase timestamp) modes
  const formatTxDate = (date: any) => {
    if (!date) return "SYNCHRONIZING...";
    if (typeof date.toDate === "function") {
      return date.toDate().toLocaleTimeString();
    }
    try {
      const d = new Date(date);
      if (!isNaN(d.getTime())) {
        return d.toLocaleTimeString();
      }
    } catch (e) {}
    return "SYNCHRONIZING...";
  };

  useEffect(() => {
    // Basic auth to allow Firestore reads/writes in this demo
    const unsubscribeAuth = onAuthStateChanged(auth, async (u) => {
      if (u) {
        setUser(u);
        setIsOfflineMode(false);
      } else {
        try {
          const credentials = await signInAnonymously(auth);
          setUser(credentials.user);
          setIsOfflineMode(false);
        } catch (err: any) {
          console.warn("Firebase Anonymous Auth restricted/restricted-operation, falling back to offline demo mode:", err.message);
          setIsOfflineMode(true);
          setUser({ uid: "local-demo-user" });
        }
      }
    });

    return () => unsubscribeAuth();
  }, []);

  useEffect(() => {
    if (!user) return;

    if (isOfflineMode) {
      const localTxs = localStorage.getItem("sim-transactions");
      if (localTxs) {
        try {
          const parsed = JSON.parse(localTxs);
          setTransactions(parsed);
          const total = parsed.reduce((acc: number, curr: Transaction) => 
            curr.type === 'income' ? acc + curr.amount : acc - curr.amount, 12540.50);
          setBalance(total);
        } catch (e) {
          setTransactions([]);
        }
      } else {
        const defaults = [
          { id: "tx-1", amount: 2450.00, category: "Salary", type: "income" as const, date: new Date().toISOString(), userId: user.uid },
          { id: "tx-2", amount: 120.00, category: "Food", type: "expense" as const, date: new Date(Date.now() - 3600 * 1000).toISOString(), userId: user.uid },
          { id: "tx-3", amount: 45.00, category: "Transport", type: "expense" as const, date: new Date(Date.now() - 7200 * 1000).toISOString(), userId: user.uid }
        ];
        setTransactions(defaults);
        localStorage.setItem("sim-transactions", JSON.stringify(defaults));
        setBalance(12540.50 + 2450 - 120 - 45);
      }
      return;
    }

    const q = query(
      collection(db, "users", user.uid, "transactions"),
      orderBy("date", "desc"),
      limit(5)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const txs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Transaction[];
      setTransactions(txs);
      
      // Calculate mini balance change for demo effect
      const total = txs.reduce((acc, curr) => curr.type === 'income' ? acc + curr.amount : acc - curr.amount, 12540.50);
      setBalance(total);
    }, (error) => {
      console.warn("Firestore subscription failed, falling back to local mode:", error);
      setIsOfflineMode(true);
    });

    return () => unsubscribe();
  }, [user, isOfflineMode]);

  const addRandomTransaction = async () => {
    if (!user) return;
    const isIncome = Math.random() > 0.6;
    const amount = Math.floor(Math.random() * 500) + 10;
    const categories = ["Food", "Transport", "Salary", "Shopping", "Entertainment"];
    const category = categories[Math.floor(Math.random() * categories.length)];
    const type = isIncome ? "income" as const : "expense" as const;

    if (isOfflineMode) {
      const newTx = {
        id: `tx-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        amount,
        category,
        type,
        date: new Date().toISOString(),
        userId: user.uid
      };
      const updated = [newTx, ...transactions].slice(0, 5);
      setTransactions(updated);
      localStorage.setItem("sim-transactions", JSON.stringify(updated));
      const total = updated.reduce((acc, curr) => curr.type === 'income' ? acc + curr.amount : acc - curr.amount, 12540.50);
      setBalance(total);
    } else {
      try {
        await addDoc(collection(db, "users", user.uid, "transactions"), {
          amount,
          category,
          type,
          date: serverTimestamp(),
          userId: user.uid
        });
      } catch (err) {
        console.warn("Failed to inject packet to Firestore, switching to local state:", err);
        const newTx = {
          id: `tx-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
          amount,
          category,
          type,
          date: new Date().toISOString(),
          userId: user.uid
        };
        const updated = [newTx, ...transactions].slice(0, 5);
        setTransactions(updated);
        localStorage.setItem("sim-transactions", JSON.stringify(updated));
        const total = updated.reduce((acc, curr) => curr.type === 'income' ? acc + curr.amount : acc - curr.amount, 12540.50);
        setBalance(total);
        setIsOfflineMode(true);
      }
    }
  };

  return (
    <Section id="finance" title="Interactive Simulator" subtitle="Live_System_Node">
      <div className="grid lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Panel: 3D Visualization */}
        <div className="lg:col-span-7 relative bg-black border border-primary/20 rounded-xl overflow-hidden min-h-[400px] group">
           <div className="absolute inset-0 z-0">
              <Finance3D />
           </div>
           <div className="absolute top-8 left-8 z-10">
              <div className="bg-white/5 backdrop-blur-md border border-white/10 px-6 py-4 rounded-lg flex items-center gap-4">
                 <div className="bg-primary/20 p-2 rounded-lg">
                    <TrendingUp className="w-5 h-5 text-primary" />
                 </div>
                 <div>
                    <p className="text-[10px] uppercase font-mono tracking-widest text-white/40">Network_Net_Worth</p>
                    <p className="text-2xl font-bold font-display text-white tracking-tighter">${balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                 </div>
              </div>
           </div>
           <div className="absolute bottom-8 left-8 right-8 z-10 flex justify-between items-end">
              <div className="space-y-2">
                 <p className="text-[10px] font-mono text-primary tracking-widest uppercase flex items-center gap-2">
                   <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                   Live_Simulation.init
                 </p>
                 <p className="text-white/40 text-[10px] max-w-xs uppercase font-mono">Real-time particle tracking of transaction flow dynamics.</p>
              </div>
              <button 
                onClick={addRandomTransaction}
                className="bg-primary text-black px-6 py-3 rounded-sm font-bold text-[10px] uppercase tracking-widest hover:brightness-110 transition-all shadow-[0_0_20px_rgba(0,240,255,0.2)]"
              >
                Inject Packet
              </button>
           </div>
        </div>

        {/* Right Panel: Data */}
        <div className="lg:col-span-5 space-y-8">
           <div className="bg-white/5 border border-white/10 p-8 rounded-xl backdrop-blur-lg">
              <div className="flex items-center justify-between mb-8">
                 <h3 className="text-[10px] font-bold text-primary uppercase tracking-widest">Transaction_Logs</h3>
                 <Wallet className="text-white/20 w-4 h-4" />
              </div>
              <div className="space-y-4">
                <AnimatePresence mode="popLayout">
                  {transactions.length === 0 ? (
                    <p className="text-white/20 text-center py-10 font-mono text-[10px] uppercase tracking-widest">Waiting for signal...</p>
                  ) : (
                    transactions.map((tx) => (
                      <motion.div
                        key={tx.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="flex items-center justify-between p-4 bg-white/5 border border-white/5 rounded-lg hover:border-primary/30 transition-all cursor-pointer group"
                      >
                        <div className="flex items-center gap-4">
                           <div className={`p-2 rounded-lg border ${tx.type === 'income' ? 'border-primary/20 bg-primary/5 text-primary' : 'border-secondary/20 bg-secondary/5 text-secondary'}`}>
                              {tx.type === 'income' ? <ArrowDownRight className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                           </div>
                           <div>
                              <p className="font-bold text-xs uppercase tracking-tight text-white/80">{tx.category}</p>
                              <p className="text-[9px] text-white/30 font-mono">
                                 {formatTxDate(tx.date)}
                              </p>
                           </div>
                        </div>
                        <p className={`font-mono font-bold text-xs ${tx.type === 'income' ? 'text-primary' : 'text-secondary'}`}>
                           {tx.type === 'income' ? '>>' : '<<'} ${tx.amount.toFixed(2)}
                        </p>
                      </motion.div>
                    ))
                  )}
                </AnimatePresence>
              </div>
           </div>

           <div className="bg-white/5 border border-white/10 p-8 rounded-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                 <DollarSign className="w-12 h-12 text-primary" />
              </div>
              <div className="flex items-center gap-4 mb-6 relative z-10">
                 <div>
                    <h3 className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1">System_Insights</h3>
                    <p className="text-white/30 text-[9px] font-mono leading-none uppercase">Analyzing flow patterns...</p>
                 </div>
              </div>
              <p className="text-white/60 font-mono text-[11px] leading-relaxed mb-6 italic relative z-10">
                 "Anomaly detected in <span className="text-primary tracking-tighter uppercase font-bold">Entertainment</span> log. System suggests optimization of current allocation."
              </p>
              <div className="h-1 bg-white/10 rounded-full overflow-hidden mb-2">
                 <motion.div 
                   initial={{ width: 0 }}
                   animate={{ width: '65%' }}
                   transition={{ duration: 2, ease: "easeOut" }}
                   className="h-full bg-gradient-to-r from-primary to-secondary shadow-[0_0_10px_rgba(0,240,255,0.5)]"
                 />
              </div>
              <div className="flex justify-between font-mono text-[9px] text-white/30 uppercase tracking-widest">
                 <span>Bandwidth_Usage</span>
                 <span className="text-primary font-bold">65%</span>
              </div>
           </div>
        </div>
      </div>
    </Section>
  );
};

export default FinanceDashboard;
