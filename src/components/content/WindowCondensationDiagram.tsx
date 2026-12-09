/**
 * Original FixItReal diagram: the three places water shows up on a
 * double-pane window in winter, and what each one means. Drawn in code
 * (no stock or licensed imagery), coloured from the site palette.
 */
export function WindowCondensationDiagram() {
  return (
    <figure className="not-prose my-8">
      <svg
        viewBox="0 0 720 380"
        role="img"
        aria-labelledby="wcd-title wcd-desc"
        className="h-auto w-full rounded-lg border border-ink-200 bg-white"
      >
        <title id="wcd-title">Where window condensation forms and what it means</title>
        <desc id="wcd-desc">
          Cross-section of a double-pane window between a warm room on the left and cold outdoors on the right. Water
          on the room-side glass means indoor humidity is too high for how cold the glass is. Fog between the two panes
          means the glass unit&apos;s seal has failed. Dew on the outdoor glass is normal on cool, calm mornings.
        </desc>

        {/* Room and outdoors */}
        <rect x="0" y="0" width="300" height="380" fill="var(--color-amber-50)" />
        <rect x="420" y="0" width="300" height="380" fill="var(--color-navy-50)" />
        <text x="24" y="40" fontSize="26" fontWeight="700" fill="var(--color-navy-900)">Inside: warm, moist</text>
        <text x="24" y="64" fontSize="20" fill="var(--color-ink-700)">about 70 °F</text>
        <text x="696" y="40" fontSize="26" fontWeight="700" fill="var(--color-navy-900)" textAnchor="end">Outside: cold</text>
        <text x="696" y="64" fontSize="20" fill="var(--color-ink-700)" textAnchor="end">below freezing</text>

        {/* Frame */}
        <rect x="300" y="70" width="120" height="16" fill="var(--color-ink-400)" />
        <rect x="300" y="300" width="120" height="16" fill="var(--color-ink-400)" />
        {/* Room-side pane */}
        <rect x="318" y="86" width="12" height="214" fill="#d6ecf5" stroke="var(--color-navy-400)" />
        {/* Outdoor pane */}
        <rect x="390" y="86" width="12" height="214" fill="#d6ecf5" stroke="var(--color-navy-400)" />
        {/* Spacer / seal */}
        <rect x="330" y="86" width="60" height="8" fill="var(--color-ink-500)" />
        <rect x="330" y="292" width="60" height="8" fill="var(--color-ink-500)" />

        {/* 1: room-side droplets */}
        {[120, 160, 205, 250, 280].map((y, i) => (
          <circle key={`a${y}`} cx={312 - (i % 2) * 3} cy={y} r="4" fill="var(--color-navy-500)" />
        ))}
        {/* 2: fog between panes */}
        <rect x="334" y="180" width="52" height="108" fill="var(--color-ink-300)" opacity="0.7" />
        {/* 3: outdoor dew */}
        {[110, 150, 190].map((y) => (
          <circle key={`c${y}`} cx="408" cy={y} r="3.5" fill="var(--color-navy-400)" />
        ))}

        {/* Callouts */}
        <circle cx="270" cy="205" r="20" fill="var(--color-amber-500)" />
        <text x="270" y="213" fontSize="22" fontWeight="700" fill="#fff" textAnchor="middle">1</text>
        <circle cx="360" cy="345" r="20" fill="var(--color-amber-500)" />
        <text x="360" y="353" fontSize="22" fontWeight="700" fill="#fff" textAnchor="middle">2</text>
        <line x1="360" y1="330" x2="360" y2="292" stroke="var(--color-amber-500)" strokeWidth="2" />
        <circle cx="450" cy="150" r="20" fill="var(--color-amber-500)" />
        <text x="450" y="158" fontSize="22" fontWeight="700" fill="#fff" textAnchor="middle">3</text>

      </svg>
      <figcaption className="mt-3">
        <ol className="grid gap-3 text-sm text-ink-700 sm:grid-cols-3">
          <li>
            <span className="font-semibold text-navy-900">1 · Room-side glass.</span> Humidity is too high for how
            cold the glass is. Fixable inside the house.
          </li>
          <li>
            <span className="font-semibold text-navy-900">2 · Between the panes.</span> The seal has failed. A
            glass-unit repair, not a humidity problem.
          </li>
          <li>
            <span className="font-semibold text-navy-900">3 · Outdoor glass.</span> Normal on cool, calm mornings.
            Clears when the sun hits it.
          </li>
        </ol>
        <p className="mt-2 text-xs text-ink-600">Where the water sits tells you which problem you have. FixItReal diagram.</p>
      </figcaption>
    </figure>
  );
}
