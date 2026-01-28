import Link from "next/link";
import type { LucideIcon } from "lucide-react";

type FeatureCardProps = {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  muted?: boolean;
};

export function FeatureCard({
  title,
  description,
  href,
  icon: Icon,
  muted,
}: FeatureCardProps) {
  return (
    <Link
      href={href}
      className={[
        "block rounded-2xl border bg-white p-6 shadow-sm",
        "flex flex-col items-center text-center",
        "transition-all duration-200 ease-out",
        "hover:scale-[1.03] hover:shadow-lg hover:border-blue-200",
        muted ? "border-slate-200" : "border-slate-200",
      ].join(" ")}
    >
      <div
        className={[
          "mb-5 flex h-12 w-12 items-center justify-center rounded-xl",
          muted ? "bg-slate-50 text-slate-300" : "bg-blue-50 text-blue-600",
        ].join(" ")}
      >
        <Icon size={32} strokeWidth={2} />
      </div>

      <h3 className={["text-lg font-semibold", muted ? "text-slate-700" : "text-slate-900"].join(" ")}>
        {title}
      </h3>

      <p className={["mt-2 max-w-sm text-sm leading-relaxed", muted ? "text-slate-400" : "text-slate-600"].join(" ")}>
        {description}
      </p>
    </Link>
  );
}
