'use client';
import { useState, type FormEvent } from 'react';
import { useStudent } from './student';
import { B } from './base';
import Link from 'next/link';
import { toast } from 'sonner';
import * as I from './icons';
import { PdfButton, type Row } from './pdf';

type Titles = { title: string; group: string };
type Field = [name: string, type: string | string[], value?: string];
type Values = Record<string, string>;

const Head = ({ title, group }: Titles) => <div className="head"><h1>{title}</h1><p><I.Home size={14} /> / {group} / {title}</p></div>;
const Table = ({ head, rows }: { head: string[]; rows: Row[] }) => <table><thead><tr>{head.map(h => <th key={h}>{h}</th>)}</tr></thead><tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} data-label={head[j]}>{c}</td>)}</tr>)}</tbody></table>;
const Sheet = ({ title, group, head, rows, note, pdf }: Titles & { head: string[]; rows: Row[]; note?: string; pdf?: string }) => <><Head title={title} group={group} /><section className="card">{note && <p className="note">{note}</p>}<Table head={head} rows={rows} /><PdfButton title={pdf || title} head={head} body={rows} /></section></>;
const Empty = ({ title, group, icon: Icon, text, to, action }: Titles & { icon: I.Icon; text: string; to?: string; action?: string }) => <><Head title={title} group={group} /><section className="card center"><span className="orb"><Icon size={36} /></span><p>{text}</p>{to && <Link className="btn" href={to === '/' ? B : B + to}>{action}</Link>}</section></>;

const results = ([['CSC101','Introduction to Computing',3,68],['MTH101','Elementary Mathematics I',2,54],['PHY101','General Physics I',2,61],['PHY107','General Practical Physics I',1,0],['STA111','Descriptive Statistics',3,72]] as [string, string, number, number][]).map(([c, t, u, s]): [string, string, number, number, 'A'|'B'|'C'|'D'|'E'|'F'] => [c, t, u, s, s >= 70 ? 'A' : s >= 60 ? 'B' : s >= 50 ? 'C' : s >= 45 ? 'D' : s >= 40 ? 'E' : 'F']);
const units = results.reduce((a, r) => a + r[2], 0);
const gpa = (results.reduce((a, r) => a + r[2] * ({ A: 5, B: 4, C: 3, D: 2, E: 1, F: 0 })[r[4]], 0) / units).toFixed(2);
const payments = (m: string) => [['25 Dec. 2026',`FUTES|${m}|REHB3A`,'12,000.00','Pending'],['6 Jun. 2026',`FUTES|${m}|3ZM4SX`,'66,750.00','Successful'],['20 Jan. 2026',`FUTES|${m}|WSAMU2`,'167,750.00','Successful']];
const programmes = ['B.Sc. Artificial Intelligence','B.Sc. Computer Science','B.Sc. Human Anatomy','B.Sc. Physiology'];

function Form({ title, group, fields, button, done, check }: Titles & { fields: Field[]; button: string; done: string; check?: (d: Values) => string }) {
  const [error, setError] = useState('');
  const submit = (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); const data = Object.fromEntries(new FormData(e.currentTarget)) as Values; const bad = Object.values(data).some(v => !v.trim()) ? 'Fill in every field.' : check?.(data) || ''; setError(bad); if (!bad) toast.success(done, { description: 'Prototype: nothing was sent or saved.' }); };
  return <><Head title={title} group={group} /><section className="card"><form onSubmit={submit} noValidate onChange={() => setError('')}>
    {fields.map(([name, type, value]) => <label key={name}>{name}{Array.isArray(type) ? <select name={name} defaultValue={value || ''}><option value="">Select</option>{type.map(o => <option key={o}>{o}</option>)}</select> : <input name={name} type={type} defaultValue={value} />}</label>)}
    {error && <p className="error" role="alert"><I.CircleAlert size={16} />{error}</p>}<button className="btn">{button}</button></form></section></>;
}

const P = 'Payment Accounts', C = 'Courses Management', R = 'Results Management', M = 'Matriculation Clearance', CP = 'Change of Programme', N = 'NELFUND Refund', U = 'Profile Management';
const screens: Record<string, () => React.JSX.Element> = {
  'payments-history': function History() { return <Sheet title="Payments History" group={P} head={['Date','Transaction Ref.','Amount (NGN)','Status']} rows={payments(useStudent().matric)} />; },
  'account-statement': () => <Sheet title="Account Statement" group={P} head={['Date','Narration','Debit (NGN)','Credit (NGN)']} rows={[['20 Jan. 2026','REMITA (TUITION)','','167,750.00'],['20 Jan. 2026','DEVELOPMENT LEVY','100,000.00',''],['20 Jan. 2026','MATRIC FEE','8,000.00',''],['6 Jun. 2026','REMITA (TUITION)','','66,750.00']]} />,
  'semester-courses': () => <Sheet title="Semester Courses" group={C} head={['Course Code','Course Title','Units','Status']} rows={[['COS201','Computer Programming I',3,'C'],['CSC203','Discrete Structures',2,'C'],['FUTES-IFT211','Digital Logic Design',2,'E'],['MTH201','Mathematical Methods I',2,'C']]} note="C: Compulsory. E: Elective." />,
  'check-sem-raw-scores': () => <Sheet title="Check Sem. Raw Scores" group={R} head={['Course Code','Course Title','Score']} rows={results.map(r => [r[0], r[1], r[3]])} />,
  'check-semester-results': () => <Sheet title="Check Semester Results" group={R} head={['Course Code','Course Title','Units','Score','Grade']} rows={results} note={`GPA ${gpa} from ${units} units. Provisional result.`} />,
  'my-outstanding-courses': () => <Sheet title="My Outstanding Courses" group={R} head={['Course Code','Course Title','Units','Reason']} rows={[['PHY107','General Practical Physics I',1,'Repeat'],['FUTES-GST103','Use of Library',2,'No Result']]} />,
  'print-matric-clearance': () => <Sheet title="Print Matric Clearance" group={M} pdf="Matriculation Clearance Form" head={['Item','Detail']} rows={[['Entry Session','2025/2026'],['Clearance','Sample'],['Student signature',''],['Officer signature','']]} />,
  'print-matriculation-slip': function Slip() { const { matric, level, session } = useStudent(); return <Sheet title="Print Matriculation Slip" group={M} pdf="Matriculation Slip" head={['Item','Detail']} rows={[['Matric Number',matric],['Level',level],['Session',session]]} />; },
  'programme-fees-payment': () => <Form title="Fees Payment" group={CP} button="Begin Payment Process" done="Payment details checked" fields={[['Proposed Programme', programmes],['Proposed Level', ['100','200']],['Payment Method', ['Remita','Voucher/Scratch Card']]]} />,
  'programme-payments-history': () => <Empty title="Payments History" group={CP} icon={I.Receipt} text="No Change of Programme payments yet." to="/programme-fees-payment" action="Fees Payment" />,
  'change-of-programme-form': () => <Empty title="Change of Programme Form" group={CP} icon={I.Clock} text="Pay the approved fee to open this form." to="/programme-fees-payment" action="Fees Payment" />,
  'change-of-programme-tracker': () => <Empty title="Change of Programme Tracker" group={CP} icon={I.Clock} text="You have not started an application." to="/programme-fees-payment" action="Fees Payment" />,
  'forms-downloads': () => <Sheet title="Forms & Downloads" group={CP} pdf="Change of Programme Form (blank)" head={['Field','Your entry']} rows={['Proposed Programme','Proposed Level','Reason','Signature'].map(f => [f, ''])} note="Your approval letter appears here once approved. You can download a blank sample form now." />,
  'refund-request': () => <Empty title="Refund Request" group={N} icon={I.Wallet} text="No refund available. You did not fund your wallet in the 2026/2027 session." to="/" action="Back to My Home" />,
  'refund-tracker': () => <Empty title="Refund Tracker" group={N} icon={I.Clock} text="You have not made a refund request." to="/refund-request" action="Refund Request" />,
  'profile-update': () => <Form title="Profile Update" group={U} button="Update Profile" done="Profile checked" fields={[['Phone No.','tel','08000000000'],['Marital Status',['Single','Married'],'Single'],['Home Town','text','Ado'],["Sponsor's Name",'text','ADEYEMI Sample'],["Sponsor's Phone No.",'tel','08000000001'],['Permanent Home Address','text','1 Sample Street']]} />,
  'change-password': () => <Form title="Change Password" group={U} button="Change Password" done="Password checked" fields={[['Current Password','password'],['New Password','password'],['Confirm New Password','password']]} check={d => d['New Password'].length < 8 ? 'New password needs at least 8 characters.' : d['New Password'] !== d['Confirm New Password'] ? 'The new passwords do not match.' : ''} />,
};
export default screens;
