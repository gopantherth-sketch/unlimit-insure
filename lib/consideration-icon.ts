import {
  BatteryCharging,
  Briefcase,
  CalendarClock,
  CarFront,
  Droplets,
  Handshake,
  Layers,
  LifeBuoy,
  PackagePlus,
  PlugZap,
  Scale,
  ShieldCheck,
  Users,
  Wallet,
  Wrench,
  type LucideIcon,
} from "lucide-react";

/**
 * One icon per idea on the car-model "สิ่งที่ควรพิจารณา" cards (UNL#59), picked from the card
 * title. First match wins, so the more specific words come first.
 */
const rules: [RegExp, LucideIcon][] = [
  [/ชาร์จ/, PlugZap],
  [/แบตเตอรี่|ไฮบริด/, BatteryCharging],
  [/ฉุกเฉิน/, LifeBuoy],
  [/น้ำท่วม/, Droplets],
  [/ผู้โดยสาร|คนในรถ/, Users],
  [/คู่กรณี/, CarFront],
  [/^ชั้น/, Layers],
  [/บุคคลภายนอก/, Handshake],
  [/ค่าเสียหายส่วนแรก|เบี้ย/, Wallet],
  [/ทุนประกัน|มูลค่า/, Scale],
  [/ซ่อม|อู่|ศูนย์/, Wrench],
  [/การใช้|ใช้ส่วนตัว|พาณิชย์/, Briefcase],
  [/อุปกรณ์|ตัวถัง/, PackagePlus],
  [/อายุรถ/, CalendarClock],
];

export function considerationIcon(title: string): LucideIcon {
  return rules.find(([re]) => re.test(title))?.[1] ?? ShieldCheck;
}
