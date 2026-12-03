import type { ServiceSpecialist } from "@/data/services-ai-showcase";
import {
  Bot,
  BrainCircuit,
  CloudCog,
  Code2,
  Cpu,
  Globe,
  Layers,
  Network,
  Palette,
  Smartphone,
  TrendingUp,
} from "lucide-react";

interface ServiceIconProps {
  iconKey: ServiceSpecialist["iconKey"] | "presenter";
  className?: string;
}

export default function ServiceIcon({ iconKey, className }: ServiceIconProps) {
  switch (iconKey) {
    case "web":
      return <Globe className={className} aria-hidden="true" />;
    case "design":
      return <Palette className={className} aria-hidden="true" />;
    case "mobile":
      return <Smartphone className={className} aria-hidden="true" />;
    case "software":
      return <Code2 className={className} aria-hidden="true" />;
    case "ai":
      return <BrainCircuit className={className} aria-hidden="true" />;
    case "agents":
      return <Bot className={className} aria-hidden="true" />;
    case "crm":
      return <Network className={className} aria-hidden="true" />;
    case "saas":
      return <Layers className={className} aria-hidden="true" />;
    case "marketing":
      return <TrendingUp className={className} aria-hidden="true" />;
    case "cloud":
      return <CloudCog className={className} aria-hidden="true" />;
    case "presenter":
    default:
      return <Cpu className={className} aria-hidden="true" />;
  }
}
