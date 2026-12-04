import type { LucideIcon, LucideProps } from "lucide-react";
import {
  Accessibility, ArrowDown, ArrowUp, ArrowRight, Briefcase, Building2, Calendar, Car, Check, ChevronDown, CircleAlert, CircleCheck,
  Clock, Compass, Contrast, Ear, FileText, GraduationCap, HandHeart, Heart, House, Languages, Lock,
  Mail, MapPin, Menu, MessageSquareText, Palette, Pause, Phone, Play, ShieldCheck, Sparkles,
  Stethoscope, User, Users, X,
} from "lucide-react";
import type { IconName as ServiceIconName } from "@/content/services";

/** Lucide only (section 8). Stroke width and size come from .gd-icon in bundle.css. */
const icons = {
  accessibility: Accessibility,
  "arrow-down": ArrowDown,
  "arrow-up": ArrowUp,
  "arrow-right": ArrowRight,
  briefcase: Briefcase,
  building: Building2,
  calendar: Calendar,
  car: Car,
  check: Check,
  "chevron-down": ChevronDown,
  "circle-alert": CircleAlert,
  "circle-check": CircleCheck,
  clock: Clock,
  compass: Compass,
  contrast: Contrast,
  ear: Ear,
  "file-text": FileText,
  "graduation-cap": GraduationCap,
  "hand-heart": HandHeart,
  heart: Heart,
  house: House,
  languages: Languages,
  lock: Lock,
  mail: Mail,
  "map-pin": MapPin,
  menu: Menu,
  message: MessageSquareText,
  palette: Palette,
  pause: Pause,
  phone: Phone,
  play: Play,
  "shield-check": ShieldCheck,
  sparkles: Sparkles,
  stethoscope: Stethoscope,
  user: User,
  users: Users,
  x: X,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof icons | ServiceIconName;

type Props = Omit<LucideProps, "ref"> & { name: IconName; size?: "sm" | "md" | "lg" };

export function Icon({ name, size = "md", className, ...rest }: Props) {
  const Cmp = icons[name];
  const cls = ["gd-icon", size === "sm" && "gd-icon--sm", size === "lg" && "gd-icon--lg", className]
    .filter(Boolean)
    .join(" ");
  return <Cmp className={cls} aria-hidden="true" focusable="false" {...rest} />;
}
