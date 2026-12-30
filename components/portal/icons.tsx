import type { LucideIcon } from 'lucide-react';
import { Undo2 as ArrowUUpLeft, Banknote, ClipboardList, Coins, Download, FileText, History, IdCard, KeyRound, ListChecks, MapPin, NotebookPen, PiggyBank, Printer, Route, BadgeCheck, TriangleAlert, FileCheck, Trophy } from 'lucide-react';
export type Icon = LucideIcon;
export { Home, DollarSign, Archive, BookOpen, GraduationCap, Repeat, RotateCcw, User, Plus, Minus, PanelLeftOpen, PanelLeftClose, Search, Bell, Sun, Moon, Maximize, LogOut, LayoutGrid, X, Wallet, OctagonAlert, Hash, Receipt, BookPlus, CircleCheck, Clock, Send, CircleAlert, CreditCard, Hammer, ChevronRight, Download } from 'lucide-react';

export const subIcons: Record<string, LucideIcon> = {
  'Wallet Funding': PiggyBank, 'Fees Payment': Banknote, 'Payments History': History, 'Account Statement': FileText,
  'Course Registration': NotebookPen, 'Semester Courses': ListChecks, 'Check Sem. Raw Scores': FileCheck, 'Check Semester Results': Trophy, 'My Outstanding Courses': TriangleAlert,
  'Print Matric Clearance': BadgeCheck, 'Print Matriculation Slip': Printer, 'Programme Fees Payment': Coins, 'Programme Payments History': History,
  'Change of Programme Form': ClipboardList, 'Change of Programme Tracker': Route, 'Forms & Downloads': Download,
  'Refund Request': ArrowUUpLeft, 'Refund Tracker': MapPin, 'Profile Update': IdCard, 'Change Password': KeyRound,
};