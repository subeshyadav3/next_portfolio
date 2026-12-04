interface ResponsiveTableProps {
  children?: React.ReactNode;
}

export function ResponsiveTable({ children }: ResponsiveTableProps) {
  return (
    <div className="overflow-x-auto my-8 rounded-xl border border-[var(--blog-border)] [&_table]:w-full [&_table]:border-collapse [&_table]:min-w-full">
      {children}
    </div>
  );
}
