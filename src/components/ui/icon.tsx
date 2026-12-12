import {
  AppWindow, BrainCircuit, CalendarCheck, Cloud, Code2, Cpu, Database, Eye, Globe, Handshake, Headphones, Layers, Lightbulb,
  Map, MessageSquare, Monitor, Network, PenTool, Puzzle, Rocket, Search, Server, ShieldCheck, Smartphone, Sparkles,
  Target, TrendingUp, Users, Workflow, type LucideProps,
} from "lucide-react";

const icons = {
  AppWindow, BrainCircuit, CalendarCheck, Cloud, Code2, Cpu, Database, Eye, Globe, Handshake, Headphones, Layers, Lightbulb,
  Map, MessageSquare, Monitor, Network, PenTool, Puzzle, Rocket, Search, Server, ShieldCheck, Smartphone, Sparkles,
  Target, TrendingUp, Users, Workflow,
};

export type IconName = keyof typeof icons;

export function Icon({ name, ...props }: { name: IconName | (string & {}) } & LucideProps) {
  const Cmp = icons[name as IconName] ?? Sparkles;
  return <Cmp aria-hidden {...props} />;
}
