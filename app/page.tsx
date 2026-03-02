"use client";
import React, { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../lib/db'; 
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { PlusCircle, Wallet, AlertCircle, Trash2, Crown, BadgeCheck } from 'lucide-react';

export default function WeddingDashboard() {
  const items = useLiveQuery(() => db.budgetItems.toArray()) || [];
  const [limit] = useState(200000000); 

  const totalActual = items.reduce((acc, item) => acc + (item.estimated || 0), 0);
  const isOverBudget = totalActual > limit;
  
  const COLORS = ['#D4AF37', '#E5B79B', '#F7E7CE', '#708090'];

  const addItem = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    await db.budgetItems.add({
      category: formData.get('category') as string,
      name: formData.get('name') as string,
      estimated: Number(formData.get('estimated')),
      actual: 0,
      status: 'Belum',
      priority: formData.get('priority') as any
    });
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="min-h-screen bg-[#FDFBF9] text-[#2D2D2D] font-sans pb-20">
      {/* Premium Header */}
      <div className="bg-white border-b border-[#F7E7CE] py-12 px-6 mb-10 shadow-sm">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex justify-center mb-4 text-[#C5A059]">
            <Crown size={40} strokeWidth={1} />
          </div>
          <h1 className="text-5xl font-serif text-[#C5A059] mb-3 tracking-tight">Luxury Wedding Planner</h1>
          <p className="text-gray-400 font-light italic text-lg uppercase tracking-[0.2em]">Curating Your Timeless Love Story</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Visual Dashboard */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-white p-8 rounded-[32px] shadow-[0_20px_50px_rgba(197,160,89,0.08)] border border-[#F7E7CE] relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-5"><Wallet size={80} /></div>
            <h3 className="text-xs uppercase tracking-widest text-[#C5A059] font-bold mb-4">Total Investment</h3>
            <p className={`text-4xl font-serif font-medium ${isOverBudget ? 'text-red-500' : 'text-[#2D2D2D]'}`}>
              Rp {totalActual.toLocaleString('id-ID')}
            </p>
            <div className="mt-6 pt-6 border-t border-gray-100 flex justify-between items-center text-sm">
              <span className="text-gray-400">Limit Budget</span>
              <span className="font-medium text-gray-600">Rp 200.000.000</span>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[32px] shadow-[0_10px_30px_rgba(0,0,0,0.03)] border border-[#F7E7CE] h-[350px]">
            <h3 className="text-sm font-serif text-[#C5A059] mb-6 border-b border-gray-50 pb-2">Distribution Gallery</h3>
            <ResponsiveContainer width="100%" height="80%">
              <PieChart>
                <Pie data={items} innerRadius={70} outerRadius={90} paddingAngle={8} dataKey="estimated">
                  {items.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Column: Planner & List */}
        <div className="lg:col-span-8 space-y-8">
          {/* Smart Input Form */}
          <form onSubmit={addItem} className="bg-white p-8 rounded-[32px] shadow-[0_10px_30px_rgba(0,0,0,0.03)] border border-[#F7E7CE]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400 ml-1">Event Item</label>
                <input name="name" placeholder="Ex: Grand Ballroom Venue" className="w-full bg-[#FAF9F6] border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-[#C5A059]/20 outline-none transition-all" required />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400 ml-1">Investment Amount</label>
                <input name="estimated" type="number" placeholder="Rp 0" className="w-full bg-[#FAF9F6] border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-[#C5A059]/20 outline-none transition-all font-serif" required />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <select name="category" className="bg-[#FAF9F6] border-none rounded-2xl px-5 py-4 text-sm outline-none">
                <option>Venue & Catering</option>
                <option>Decor & Styling</option>
                <option>Attire & Beauty</option>
                <option>Photo & Cinema</option>
              </select>
              <button type="submit" className="bg-[#C5A059] text-white rounded-2xl py-4 font-bold tracking-widest uppercase text-xs hover:bg-[#B48F48] transition-all shadow-lg shadow-[#C5A059]/20 flex items-center justify-center gap-2">
                <PlusCircle size={16} /> Add To Planner
              </button>
            </div>
          </form>

          {/* Luxury Table */}
          <div className="bg-white rounded-[32px] shadow-[0_10px_30px_rgba(0,0,0,0.03)] border border-[#F7E7CE] overflow-hidden">
            <div className="p-6 border-b border-gray-50 flex justify-between items-center">
              <h2 className="font-serif text-lg text-[#C5A059]">Wedding Itinerary Budget</h2>
              <span className="text-[10px] bg-[#F7E7CE] text-[#C5A059] px-3 py-1 rounded-full font-bold uppercase">{items.length} Items</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[10px] uppercase tracking-[0.2em] text-gray-400 border-b border-gray-50">
                    <th className="p-8 font-bold">Item Detail</th>
                    <th className="p-8 text-right font-bold">Amount</th>
                    <th className="p-8 text-center font-bold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {items.map((item) => (
                    <tr key={item.id} className="group hover:bg-[#FAF9F6] transition-all">
                      <td className="p-8">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-[#F7E7CE]/30 flex items-center justify-center text-[#C5A059]">
                            <BadgeCheck size={20} />
                          </div>
                          <div>
                            <p className="font-medium text-gray-800">{item.name}</p>
                            <p className="text-[10px] text-gray-400 uppercase tracking-widest">{item.category}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-8 text-right">
                        <p className="font-serif text-gray-700 font-semibold text-lg">Rp {item.estimated.toLocaleString('id-ID')}</p>
                      </td>
                      <td className="p-8">
                        <div className="flex justify-center">
                           <button onClick={() => db.budgetItems.delete(item.id!)} className="opacity-0 group-hover:opacity-100 p-2 text-gray-300 hover:text-red-400 transition-all">
                             <Trash2 size={18} />
                           </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {items.length === 0 && (
                <div className="py-20 text-center text-gray-300 italic">No luxury items added yet.</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}