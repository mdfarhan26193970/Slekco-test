import Icon from '../ui/Icon';

const points = [
  { icon: 'truck', title: 'One delivery', body: 'Six categories, one box wherever possible.', accent: '#2F4BF0' },
  { icon: 'refresh', title: '14-day returns', body: 'Free pickup from your address.', accent: '#D6246E' },
  { icon: 'shield', title: 'Brand-verified', body: 'Every seller is checked before listing.', accent: '#12876F' },
  { icon: 'phone', title: 'Human support', body: 'Reply within one business day.', accent: '#E08700' },
];

export default function ValueStrip() {
  return (
    <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
      {points.map((p) => (
        <li
          key={p.title}
          style={{ '--accent': p.accent, '--accent-soft': `${p.accent}14` }}
          className="group flex items-start gap-3.5 rounded-2xl border border-line bg-surface p-4.5 transition-all duration-300 ease-swift hover:-translate-y-1 hover:border-transparent hover:shadow-[0_18px_36px_-20px_var(--accent)]"
        >
          <span
            className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all duration-300 ease-swift group-hover:scale-105 group-hover:!bg-[var(--accent)] group-hover:!text-white"
            style={{ backgroundColor: 'var(--accent-soft)', color: p.accent }}
          >
            <Icon name={p.icon} size={18} />
          </span>
          <div>
            <h3 className="text-sm font-semibold">{p.title}</h3>
            <p className="mt-0.5 text-xs leading-relaxed text-ink-mute">{p.body}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
