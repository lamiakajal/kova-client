'use client';

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

export interface TrendSeries {
  key: string;
  label: string;
  /** One of the `--chart-*` design tokens. */
  color: string;
  /** Format values in the tooltip and on the axis, e.g. as currency. */
  currency?: boolean;
}

interface TrendChartProps {
  data: { month: string; [key: string]: string | number }[];
  series: TrendSeries[];
  variant?: 'area' | 'bar';
  height?: number;
}

const monthFormatter = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' });

function monthLabel(value: string) {
  const [year, month] = value.split('-').map(Number);
  return monthFormatter.format(new Date(Date.UTC(year ?? 1970, (month ?? 1) - 1, 1)));
}

const compact = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 });
const money = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

const tooltipStyle = {
  background: 'var(--surface)',
  border: '1px solid var(--line)',
  borderRadius: 12,
  fontSize: 12,
  color: 'var(--ink)',
};

/** Monthly trend as an area or bar chart, themed with the design tokens so it follows light and dark mode. */
export function TrendChart({ data, series, variant = 'area', height = 260 }: TrendChartProps) {
  const axis = { stroke: 'var(--muted)', fontSize: 12, tickLine: false, axisLine: false } as const;
  const usesCurrency = series.some((entry) => entry.currency);

  const common = (
    <>
      <CartesianGrid stroke="var(--line)" strokeDasharray="3 3" vertical={false} />
      <XAxis dataKey="month" tickFormatter={monthLabel} {...axis} />
      <YAxis
        {...axis}
        width={44}
        allowDecimals={false}
        tickFormatter={(value: number) =>
          usesCurrency ? `$${compact.format(value)}` : compact.format(value)
        }
      />
      <Tooltip
        contentStyle={tooltipStyle}
        cursor={{ stroke: 'var(--line)' }}
        labelFormatter={(value) => monthLabel(String(value))}
        formatter={(value, name) => {
          const entry = series.find((item) => item.label === name);
          return [entry?.currency ? money.format(Number(value)) : value, name];
        }}
      />
      {series.length > 1 && <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />}
    </>
  );

  return (
    <div style={{ height }} className="w-full">
      <ResponsiveContainer width="100%" height="100%">
        {variant === 'bar' ? (
          <BarChart data={data} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
            {common}
            {series.map((entry) => (
              <Bar
                key={entry.key}
                dataKey={entry.key}
                name={entry.label}
                fill={entry.color}
                radius={[6, 6, 0, 0]}
                maxBarSize={28}
              />
            ))}
          </BarChart>
        ) : (
          <AreaChart data={data} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
            <defs>
              {series.map((entry) => (
                <linearGradient
                  key={entry.key}
                  id={`fill-${entry.key}`}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor={entry.color} stopOpacity={0.28} />
                  <stop offset="100%" stopColor={entry.color} stopOpacity={0} />
                </linearGradient>
              ))}
            </defs>
            {common}
            {series.map((entry) => (
              <Area
                key={entry.key}
                type="monotone"
                dataKey={entry.key}
                name={entry.label}
                stroke={entry.color}
                strokeWidth={2}
                fill={`url(#fill-${entry.key})`}
              />
            ))}
          </AreaChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}
