'use client';
import * as I from './portal/icons';
import Shell, { type Config } from './portal/shell';
import Screen from './portal/screens';
import { StudentProvider } from './portal/student';
import { findStudent } from './portal/students';
import { B } from './portal/base';

const config: Config = {
  base: B, login: '/portal/students', me: 'Profile Update',
  dock: [['My Home', I.Home], ['Fees Payment', I.DollarSign], ['Course Registration', I.Archive], ['Check Semester Results', I.BookOpen]],
  menu: [
    ['My Home', I.Home], ['Payment Accounts', I.DollarSign, ['Wallet Funding', 'Fees Payment', 'Payments History', 'Account Statement']],
    ['Courses Management', I.Archive, ['Course Registration', 'Semester Courses']],
    ['Results Management', I.BookOpen, ['Check Sem. Raw Scores', 'Check Semester Results', 'My Outstanding Courses']],
    ['Matriculation Clearance', I.GraduationCap, ['Print Matric Clearance', 'Print Matriculation Slip']],
    ['Change of Programme', I.Repeat, ['Programme Fees Payment', 'Programme Payments History', 'Change of Programme Form', 'Change of Programme Tracker', 'Forms & Downloads']],
    ['NELFUND Refund', I.RotateCcw, ['Refund Request', 'Refund Tracker']],
    ['Profile Management', I.User, ['Profile Update', 'Change Password']],
  ],
};

export default function StudentPortal({ id }: { id: string }) {
  return <StudentProvider student={findStudent('2500000000')}><Shell config={config}><Screen id={id} /></Shell></StudentProvider>;
}
