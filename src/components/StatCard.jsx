
export default function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  color = "bg-[#E9F0E7]"
}) {
  return (
    <div className="sb-card p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-muted">{title}</p>

        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={20} className="text-forest" />
        </div>
      </div>

      <h2 className="mt-5 text-3xl font-extrabold">{value}</h2>

      <p className="mt-2 text-xs text-muted">{subtitle}</p>
    </div>
  );
}
