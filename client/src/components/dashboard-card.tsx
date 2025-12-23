import { Link } from "wouter";
import { ArrowRight, Package, Calendar, Users, FileText, Image, Map } from "lucide-react";
import type { DashboardModule } from "@shared/schema";

const iconMap: Record<string, any> = {
  package: Package,
  calendar: Calendar,
  users: Users,
  "file-text": FileText,
  image: Image,
  map: Map,
};

interface DashboardCardProps {
  module: DashboardModule;
  index: number;
}

export function DashboardCard({ module, index }: DashboardCardProps) {
  const Icon = iconMap[module.icon] || Package;

  return (
    <Link href={module.route}>
      <div
        className="group relative rounded-2xl p-6 cursor-pointer transition-all duration-300 ease-out overflow-hidden"
        style={{
          background: "#fdfff5",
          border: "3px solid rgba(18, 26, 115, 0.2)",
          backdropFilter: "none",
          boxShadow: "none"
        }}
        data-testid={`card-module-${module.id}`}
      >
        <div className="relative z-10">
          <div 
            className="w-16 h-16 rounded-xl flex items-center justify-center mb-4 transition-all duration-300"
            style={{
              background: "rgba(18, 26, 115, 1)",
              boxShadow: "none"
            }}
          >
            <Icon className="w-8 h-8 text-white" />
          </div>

          <h3 
            className="text-xl font-bold mb-2 tracking-wide"
            style={{ 
              color: "rgba(18, 26, 115, 1)",
              textShadow: "none"
            }}
            data-testid={`text-module-title-${module.id}`}
          >
            {module.title}
          </h3>

          <p 
            className="text-sm mb-6 leading-relaxed"
            style={{ color: "rgba(18, 26, 115, 0.7)" }}
            data-testid={`text-module-desc-${module.id}`}
          >
            {module.description}
          </p>

          <button
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold text-sm transition-all duration-300"
            style={{
              background: "rgba(255, 230, 0, 1)",
              color: "rgba(18, 26, 115, 1)",
              border: "none",
              boxShadow: "none"
            }}
            data-testid={`button-proceed-${module.id}`}
          >
            PROCEED
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </Link>
  );
}