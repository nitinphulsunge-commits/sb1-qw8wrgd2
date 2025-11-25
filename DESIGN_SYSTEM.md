# Talent Intelligence Dashboard - Design System

## Color Palette

### Primary Colors
- **Teal/Cyan Gradient Background**:
  - `from-slate-50` (#f8fafc)
  - `via-teal-50` (#f0fdfa)
  - `to-cyan-50` (#ecfeff)

- **Primary Accent Colors**:
  - Teal 500: `#14b8a6`
  - Teal 600: `#0d9488` (hover states)
  - Cyan 500: `#06b6d4`

### Neutral Colors
- **Slate Scale** (Primary text and backgrounds):
  - Slate 50: `#f8fafc` (light background)
  - Slate 100: `#f1f5f9` (table headers)
  - Slate 200: `#e2e8f0` (borders)
  - Slate 400: `#94a3b8` (muted text)
  - Slate 600: `#475569` (secondary text)
  - Slate 700: `#334155` (headings)
  - Slate 800: `#1e293b` (strong emphasis)
  - Slate 900: `#0f172a` (primary text)

### Chart & Data Visualization Colors

#### Status Colors
- **Success/Positive**:
  - Green 100: `#dcfce7` (backgrounds)
  - Green 500: `#22c55e`
  - Green 600: `#16a34a`
  - Green 800: `#166534` (text)
  - RGB: `34, 197, 94`

- **Warning/Moderate**:
  - Amber 100: `#fef3c7` (backgrounds)
  - Amber 500: `#f59e0b`
  - Amber 600: `#d97706`
  - Amber 800: `#92400e` (text)
  - RGB: `245, 158, 11`

- **Error/Critical**:
  - Red 300: `#fca5a5`
  - Red 400: `#f87171`
  - Red 500: `#ef4444`
  - Red 800: `#991b1b`
  - RGB: `239, 68, 68`

- **Info/Neutral Data**:
  - Blue 100: `#dbeafe` (backgrounds)
  - Blue 500: `#3b82f6`
  - Blue 600: `#2563eb`
  - Blue 800: `#1e40af` (text)
  - Blue 900: `#1e3a8a` (dark line)
  - RGB: `59, 130, 246`

#### Chart-Specific Colors
- **Line Charts**:
  - Primary Line: Red 300 `#fca5a5`
  - Secondary Line: Blue 900 `#1e3a8a`
  - Single Line (Green): `#10b981`
  - Single Line (Amber): `#f59e0b`

- **Bar Charts**:
  - Primary Bar: Teal 500 `#14b8a6`
  - Target Line: Slate 400 `#94a3b8`
  - Stacked Bar Colors:
    - Technical: `#10B981` (Green)
    - Soft Skills: `#3B82F6` (Blue)
    - Compliance: `#F59E0B` (Amber)

- **Donut/Pie Charts**:
  - Segment 1: Green 500 `#10b981`
  - Segment 2: Slate 400 `#94a3b8`
  - Segment 3: Blue 500 `#3b82f6`
  - Segment 4: Amber 500 `#f59e0b`
  - Segment 5: Red 500 `#ef4444`

### Card & Component Colors
- **Card Background**: `bg-white/70` with `backdrop-blur-sm`
- **Card Border**: `border-white/50`
- **Card Header Background**: `bg-slate-50/50`
- **Shadow**: `shadow-lg`
- **Hover States**:
  - Text: `hover:text-teal-600`
  - Background: `hover:bg-slate-100/50`

## Typography

### Font Family
- System UI: `font-family: system-ui, -apple-system, sans-serif`

### Font Sizes
- **Extra Large Headings**: `text-2xl` (24px)
- **Large Headings**: `text-xl` (20px)
- **Medium Headings**: `text-lg` (18px)
- **Body Text**: `text-base` (16px)
- **Small Text**: `text-sm` (14px)
- **Extra Small**: `text-xs` (12px)
- **Chart Labels**: `16px` (SVG fontSize)

### Font Weights
- **Light**: `font-light` (300)
- **Regular**: `font-normal` (400)
- **Medium**: `font-medium` (500)
- **Semibold**: `font-semibold` (600)
- **Bold**: `font-bold` (700)

### Line Heights & Spacing
- Body Text: 150% (1.5)
- Headings: 120% (1.2)
- Letter Spacing: `tracking-tight` for headings, `tracking-wide` for uppercase labels

## Icons

All icons are from **Lucide React** library. Here's the complete icon set used:

### Navigation & Actions
- `ArrowLeft` - Back navigation
- `ChevronRight` - Forward navigation, breadcrumbs
- `ArrowRightLeft` - Movement, transfers

### Dashboard & Analytics
- `BarChart3` - Hiring dashboard
- `BarChart2` - Analytics
- `Target` - Vacancies & budget
- `TrendingUp` - Positive trends
- `TrendingDown` - Negative trends
- `Minus` - Neutral trends

### People & HR
- `Users` - General user group
- `UsersRound` - Gender distribution
- `UserCheck` - Approved/active employees
- `UserX` - Inactive/rejected
- `UserPlus` - New hires
- `UserMinus` - Terminations
- `Handshake` - Onboarding
- `Repeat` - Employee movements

### Organization
- `Building2` - Departments, structure
- `Briefcase` - Job roles, positions

### Performance & Development
- `GraduationCap` - Training, education
- `BookOpen` - Learning, courses
- `Star` - Performance ratings
- `Award` - Achievements, awards
- `ClipboardCheck` - Evaluations, assessments
- `CheckCircle` / `CheckCircle2` - Completed, approved

### Time & Scheduling
- `Clock` - Time-based metrics
- `Calendar` - Date tracking
- `Timer` - Duration metrics

### Other
- `FileText` - Documents, reports
- `DollarSign` - Financial metrics
- `LogOut` - Exits, departures
- `ArrowUp` - Growth indicators

## Component Patterns

### Card Structure
```jsx
<div className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 overflow-hidden">
  <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/50">
    <h2 className="font-semibold text-slate-700 text-xs uppercase tracking-wide">
      Card Title
    </h2>
  </div>
  <div className="p-6">
    {/* Card Content */}
  </div>
</div>
```

### Button Styles
```jsx
// Primary Action Button
<button className="flex items-center gap-2 text-slate-600 hover:text-teal-600 transition-colors group">
  <Icon className="transform group-hover:-translate-x-1 transition-transform" />
  <span className="font-medium">Button Text</span>
</button>
```

### Page Header
```jsx
<div>
  <h1 className="text-2xl font-bold text-slate-900 mb-1 tracking-tight">
    Page Title
  </h1>
  <p className="text-sm text-slate-600 font-light">
    Page description
  </p>
</div>
<div className="h-1 w-20 bg-gradient-to-r from-teal-500 to-cyan-500 mt-3 rounded-full"></div>
```

### KPI Card
```jsx
<div className="bg-white rounded-lg border border-slate-200 p-4 hover:shadow-md transition-shadow cursor-pointer">
  <div className="flex items-start justify-between mb-3">
    <Icon className="text-[color] bg-[color]/10 p-2 rounded-lg" size={24} />
    <TrendIndicator value={percentage} />
  </div>
  <div className="text-3xl font-bold text-slate-900 mb-1">
    {value}
  </div>
  <div className="text-sm text-slate-600 font-medium">
    {label}
  </div>
</div>
```

### Table Styling
```jsx
<table className="w-full">
  <thead className="bg-slate-100 border-b border-slate-200">
    <tr>
      <th className="px-4 py-3 text-left text-xs font-bold text-slate-800 uppercase tracking-wider">
        Column Header
      </th>
    </tr>
  </thead>
  <tbody>
    <tr className="hover:bg-slate-100/50 transition-colors">
      <td className="px-4 py-3 text-sm text-slate-900 font-medium">
        Cell Content
      </td>
    </tr>
  </tbody>
</table>
```

### Status Badges
```jsx
// High/Good Performance
<span className="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">
  {value}
</span>

// Medium/Warning
<span className="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">
  {value}
</span>

// Low/Alert
<span className="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-800">
  {value}
</span>
```

## Layout & Spacing

### Grid Systems
- 2-column grid: `grid grid-cols-2 gap-3`
- 3-column grid: `grid grid-cols-3 gap-3`
- 4-column grid: `grid grid-cols-4 gap-3`
- 5-column grid: `grid grid-cols-5 gap-3`

### Spacing Scale (8px system)
- Gap between cards: `gap-3` (12px)
- Card padding: `p-4` (16px) or `p-6` (24px)
- Section spacing: `space-y-3` (12px)
- Header padding: `px-4 py-2` (16px horizontal, 8px vertical)

### Container
- Max width: `max-w-[2000px]`
- Padding: `px-4 py-4`
- Margin: `mx-auto` (centered)

## Chart Specifications

### Minimum Heights
- Standard charts: `minHeight: '300px'`
- Compact charts: `minHeight: '250px'`

### SVG Attributes
- Stroke width: `2.5`
- Circle radius (data points): `4`
- Hover radius: `6`
- Border radius: `rounded-xl` (12px)
- Border radius (small): `rounded-lg` (8px)

## Transitions & Animations

### Standard Transitions
- Color transitions: `transition-colors`
- Shadow transitions: `transition-shadow`
- Transform transitions: `transition-transform`
- All properties: `transition-all`

### Hover Effects
- Icon movement: `group-hover:-translate-x-1`
- Scale: `hover:scale-105`
- Shadow: `hover:shadow-md`

## Accessibility

### Contrast Ratios
- Body text (slate-900 on white): 17.04:1
- Secondary text (slate-600 on white): 7.51:1
- Muted text (slate-400 on white): 4.54:1

### Focus States
All interactive elements should include focus states for keyboard navigation.

## Notes for Developers

1. All colors use Tailwind CSS utility classes
2. Backdrop blur is used for glassmorphism effect
3. Gradients are used for backgrounds and accents
4. Icon size is typically 20-24px
5. All icons are from lucide-react package
6. Charts use inline SVG for precise control
7. Data visualization prioritizes readability over decoration
8. Responsive design uses Tailwind's responsive prefixes
