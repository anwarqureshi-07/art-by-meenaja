interface BadgeProps {
  status?: "draft" | "published" | "reserved" | "collected" | "archived" | string;
  variant?: "default" | "outline" | "destructive";
  className?: string;
  children?: React.ReactNode;
}

export function Badge({ status, variant, className = "", children }: BadgeProps) {
  const baseStyles =
    "inline-flex items-center px-2.5 py-0.5 border text-xxs tracking-widest uppercase font-medium rounded-sm";

  if (variant || children) {
    const variants = {
      default: "border-white/20 bg-white/10 text-white",
      outline: "border-border-subtle text-text-secondary bg-transparent",
      destructive: "border-red-900/50 bg-red-950/30 text-red-400",
    };
    return (
      <span className={`${baseStyles} ${variants[variant || "default"]} ${className}`}>
        {children}
      </span>
    );
  }

  const statusConfig: Record<string, string> = {
    draft: "border-border-subtle text-text-secondary bg-transparent",
    published: "border-success-green/30 text-success-green bg-success-green/5", // Available
    reserved: "border-accent-gold/30 text-accent-gold bg-accent-gold/5",
    collected: "border-text-secondary/20 text-text-secondary/70 bg-transparent", // Collected (never say "sold")
    archived: "border-border-subtle text-text-secondary/40 bg-transparent",
  };

  const statusLabel: Record<string, string> = {
    draft: "Draft",
    published: "Available",
    reserved: "Reserved",
    collected: "Collected",
    archived: "Archived",
  };

  return (
    <span className={`${baseStyles} ${statusConfig[status as string] || statusConfig.draft} ${className}`}>
      {statusLabel[status as string] || status}
    </span>
  );
}

export default Badge;
