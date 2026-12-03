import {
  AppWindow, CalendarCheck, Code2, Cpu, Globe, Handshake, Headphones, Layers, Lightbulb, Puzzle,
  ShieldCheck, Sparkles, Target, TrendingUp, Users, type LucideProps,
} from "lucide-react";

const icons = {
  AppWindow, CalendarCheck, Code2, Cpu, Globe, Handshake, Headphones, Layers, Lightbulb, Puzzle,
  ShieldCheck, Sparkles, Target, TrendingUp, Users,
};

export type IconName = keyof typeof icons;

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const Cmp = icons[name] ?? Sparkles;
  return <Cmp aria-hidden {...props} />;
}
