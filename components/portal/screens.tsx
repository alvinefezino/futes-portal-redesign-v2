'use client';
import { useRef, useState, type FormEvent, type ReactNode } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import * as I from './icons';
import { useStudent } from './student';
import more from './more';
import { B } from './base';
import { PdfButton } from './pdf';

type Course = [code: string, name: string, units: number, rep?: string];
const courses: Course[] = [['COS201','Computer Programming I',3],['CSC203','Discrete Structures',2],['FUTES-CSC207','Foundations of Computer Networks',2],['ENT211','Entrepreneurship and Innovation',2],['FUTES-ICT203','Fundamentals of Modern ICT',2],['IFT203','Introduction to Web Technologies',2],['FUTES-IFT211','Digital Logic Design',2],['MTH201','Mathematical Methods I',2],['PHY107','General Practical Physics I',1,'REP'],['FUTES-GST103','Use of Library',2]];

const Head = ({ title, group }: { title: string; group: string }) => <div className="head"><h1>{title}</h1><p><I.Home size={14} /> / {group} / {title}</p></div>;
const Stat = ({ icon: Icon, label, value, tone = '' }: { icon: I.Icon; label: string; value: string; tone?: string }) => <div className={'stat ' + tone}><Icon size={28} /><div><span>{label}</span><b>{value}</b></div><Icon className="mark" size={96} /></div>;
const Card = ({ title, children }: { title: string; children: ReactNode }) => <section className="card"><h2>{title}</h2>{children}</section>;

function Home() {
  const { matric } = useStudent();
  const rows: [string, string, string, boolean][] = [['REHB3A','25 Dec. 2026','12,000.00',false],['3ZM4SX','6 Jun. 2026','66,750.00',true],['WSAMU2','20 Jan. 2026','167,750.00',true]];
  return <>
    <Head title="My Home" group="Dashboard" />
    <div className="stats"><Stat icon={I.Wallet} label="Wallet Balance" value="₦ 1,250.00" /><Stat icon={I.OctagonAlert} tone="tan" label="Total Repeat Courses" value="1" /><Stat icon={I.Hash} label="Registered TNU" value="41" /></div>
    <div className="quick">{([['/wallet-funding','Wallet Funding',I.Wallet],['/fees-payment','Fees Payment',I.Receipt],['/course-registration','Course Registration',I.BookPlus]] as [string, string, I.Icon][]).map(([h,l,C]) => <Link key={h} href={B + h} className="card"><C />{l}<I.ChevronRight size={16} /></Link>)}</div>
    <Card title="Recent Payment Transactions"><ul className="list">{rows.map(([ref,d,amt,ok]) => <li key={ref}><span>FUTES|{matric}|{ref}<small>{d}</small></span><span><b>₦{amt}</b><em className={ok ? 'ok' : 'wait'}>{ok ? <I.CircleCheck size={14} /> : <I.Clock size={14} />}{ok ? 'Successful' : 'Transaction Pending'}</em></span></li>)}</ul></Card>
  </>;
}

function Registration() {
  const [sel, setSel] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const dlg = useRef<HTMLDialogElement>(null);
  const chosen = courses.filter(c => sel.includes(c[0]));
  const units = chosen.reduce((s, c) => s + c[2], 0);
  const toggle = (code: string) => setSel(s => s.includes(code) ? s.filter(x => x !== code) : [...s, code]);
  const List = ({ on }: { on: boolean }) => {
    const items = courses.filter(c => sel.includes(c[0]) === on);
    return items.length ? <ul className="list">{items.map(([code,name,u,rep]) => <li key={code}><span><b>{code}</b>{rep && <em className="wait">{rep}</em>}<small>{name} · {u} Units</small></span><button className={'round ' + (on ? 'off' : '')} disabled={done} aria-label={(on ? 'Remove ' : 'Add ') + code} onClick={() => toggle(code)}>{on ? <I.Minus size={18} /> : <I.Plus size={18} />}</button></li>)}</ul>
      : <p className="empty">{on ? 'Tap + on a course to select it.' : 'All courses selected.'}</p>;
  };
  return <>
    <Head title="Course Registration" group="Courses Management" />
    <div className="two"><Card title="Available Courses">{List({ on: false })}</Card><Card title="Selected Courses">{List({ on: true })}</Card></div>
    <div className="bar"><span><b>{sel.length} courses</b><small>{units} units selected</small></span><button className="btn" disabled={done} onClick={() => sel.length ? dlg.current?.showModal() : toast.error('No course selected', { description: 'Add at least one course, then submit.' })}><I.Send size={16} />{done ? 'Submitted' : 'Submit Registration'}</button></div>
    {done && <PdfButton title="Course Registration Form" head={['Course Code','Course Title','Units']} body={chosen.map(c => [c[0], c[1], c[2]])}>Download Course Form</PdfButton>}
    <dialog ref={dlg}><h2>Submit Registration?</h2><p>2026/2027 FIRST semester: {sel.length} courses, {units} units. This cannot be undone.</p><ul className="list">{chosen.map(c => <li key={c[0]}><span>{c[0]}<small>{c[1]}</small></span><b>{c[2]}</b></li>)}</ul><div className="actions"><button className="btn soft" onClick={() => dlg.current?.close()}>Go back</button><button className="btn" onClick={() => { dlg.current?.close(); setDone(true); toast.success('Course registration submitted'); }}>Yes, Proceed</button></div></dialog>
  </>;
}

function Wallet() {
  const [method, setMethod] = useState('Remita');
  const [value, setValue] = useState('');
  const [error, setError] = useState('');
  const pin = method !== 'Remita';
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (pin ? !value.trim() : !/^[1-9]\d*$/.test(value)) return setError(pin ? 'Enter the PIN you got from the Bursary or a payment centre.' : 'Use digits only, for example 12000.');
    if (!navigator.onLine) return toast.error('You are offline', { description: 'Reconnect and try again.' });
    toast.info(pin ? 'PIN check is not connected yet' : 'Remita is not connected yet', { description: 'No money has moved.' });
  };
  return <>
    <Head title="Wallet Funding" group="Payment Accounts" />
    <div className="stats"><Stat icon={I.Wallet} label="Wallet Balance" value="₦ 1,250.00" /></div>
    <Card title="Fund Wallet"><form onSubmit={submit} noValidate>
      <label>Payment Method<select value={method} onChange={e => { setMethod(e.target.value); setValue(''); setError(''); }}><option>Remita</option><option>Voucher/Scratch Card</option></select></label>
      <label>{pin ? 'Funding PIN Code' : 'Amount (₦)'}<input value={value} inputMode={pin ? 'text' : 'numeric'} aria-invalid={!!error} onChange={e => { setValue(e.target.value); setError(''); }} placeholder={pin ? 'Enter Funding PIN Code' : 'Enter Amount in Naira'} /></label>
      {error && <p className="error" role="alert"><I.CircleAlert size={16} />{error}</p>}
      <button className="btn"><I.CreditCard size={16} />{pin ? 'Fund Wallet' : 'Begin Payment Process'}</button>
    {!pin && /^[1-9]\d*$/.test(value) && <PdfButton title="Payment Invoice" head={['Item','Amount (NGN)']} body={[['Tuition and Related Fees', value]]}>Print Invoice</PdfButton>}
    </form></Card>
  </>;
}

function Fees() {
  const fees = [['Administrative Charges','5,000'],['Caution Fee','5,000'],['Departmental Charges','5,000'],['Examination Fee','20,000'],['Sports','10,000']];
  return <>
    <Head title="Fees Payment" group="Payment Accounts" />
    <div className="stats"><Stat icon={I.Wallet} label="Wallet Balance" value="₦ 1,250.00" /><Stat icon={I.Receipt} tone="tan" label="Total Due" value="₦ 452,000.00" /><Stat icon={I.CircleCheck} label="Total Paid" value="₦ 452,000.00" /></div>
    <Card title="Payment Schedule for 2026/2027 Session (sample rows)"><ul className="list">{fees.map(([n,a]) => <li key={n}><span>{n}<small>Amount due ₦{a}.00</small></span><em className="ok"><I.CircleCheck size={14} />Paid</em></li>)}</ul><PdfButton title="Fees Receipt" head={['Payment Label','Amount (NGN)','Status']} body={fees.map(f => [...f, 'PAID'])}>Print Receipt Now</PdfButton></Card>
  </>;
}

const screens: Record<string, () => React.JSX.Element> = { '': Home, 'course-registration': Registration, 'wallet-funding': Wallet, 'fees-payment': Fees };
export default function Screen({ id }: { id: string }) {
  const C = screens[id] || more[id];
  return C ? <C /> : <div className="card center"><I.Hammer size={40} /><h2>This screen is not built yet</h2><Link className="btn" href={B}>Back to My Home</Link></div>;
}
