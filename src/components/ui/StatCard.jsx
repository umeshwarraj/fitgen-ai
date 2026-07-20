export default function StatCard({ icon: Icon, label, value, unit, color = 'text-primary', trend }) {
  return (
    <div className="card flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-dark ${color} bg-opacity-10`}
        style={{ backgroundColor: 'rgba(99,102,241,0.1)' }}>
        <Icon size={22} className={color} />
      </div>
      <div className="flex-1">
        <p className="text-slate-400 text-sm">{label}</p>
        <p className="text-2xl font-bold">{value} <span className="text-sm font-normal text-slate-400">{unit}</span></p>
        {trend && <p className="text-xs text-emerald-400 mt-0.5">{trend}</p>}
      </div>
    </div>
  )
}
