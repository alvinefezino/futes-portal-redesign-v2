'use client';
import { useEffect, useRef, useState, type ReactNode, type TouchEvent } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Toaster, toast } from 'sonner';
import * as I from './icons';
import { slug } from './nav';
import { Photo, useStudent } from './student';
import './portal.css';
import { LOGO } from '../data';

export type Config = { base: string; login: string; menu: [string, I.Icon, string[]?][]; dock: [string, I.Icon][]; me: string };

const label = (n: string) => n.replace(/^Programme /, '');

export default function Shell({ children, config }: { children: ReactNode; config: Config }) {
  const { base, login, menu, dock, me } = config;
  const router = useRouter();
  const logout = () => router.push(login);
  const href = (n: string) => n === 'My Home' ? base : base + '/' + slug(n);
  const all = menu.flatMap(([g, Icon, subs]) => (subs || [g]).map(n => ({ n, g, Icon })));
  const student = useStudent();
  const path = usePathname();
  const [rail, setRail] = useState(false);
  const [dark, setDark] = useState(false);
  const [q, setQ] = useState('');
  const [group, setGroup] = useState<string | null>(null);
  useEffect(() => { try { setDark(localStorage.getItem('theme') === 'dark'); } catch {} }, []);
  const toggleDark = () => { setDark(!dark); try { localStorage.setItem('theme', dark ? 'light' : 'dark'); } catch {} };
  const sheet = useRef<HTMLDialogElement>(null), search = useRef<HTMLDialogElement>(null), y = useRef(0);
  const current = all.find(x => href(x.n) === path);
  const active = current?.g;
  const popup = useRef<HTMLDialogElement>(null);
  let pressTimer: ReturnType<typeof setTimeout> | null = null;
  const startPress = () => { pressTimer = setTimeout(() => popup.current?.showModal(), 450); };
  const cancelPress = () => { if (pressTimer) clearTimeout(pressTimer); };
  const closePopup = () => popup.current?.close();
  const switchAccount = () => { closePopup(); logout(); };
  const close = () => { sheet.current?.close(); search.current?.close(); };
  useEffect(() => { close(); setGroup(active || null); setQ(''); }, [path]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); if (!search.current?.open) search.current?.showModal(); } };
    const off = () => toast.error('You are offline', { description: 'Changes will not be sent until you reconnect.' });
    const on = () => toast.success('Back online');
    addEventListener('keydown', key); addEventListener('offline', off); addEventListener('online', on);
    return () => { removeEventListener('keydown', key); removeEventListener('offline', off); removeEventListener('online', on); };
  }, []);
  const link = (n: string, Icon?: I.Icon) => <Link key={n} href={href(n)} className="nl" onClick={close} aria-current={path === href(n) ? 'page' : undefined} title={label(n)}>{Icon && <Icon size={19} />}<span>{label(n)}</span></Link>;
  const tree = menu.map(([g, Icon, subs]) => !subs ? link(g, Icon) : !subs.length ? <button key={g} className="nl" disabled title={g}><Icon size={19} /><span>{g}</span></button> : <div key={g} className={'grp' + (group === g ? ' on' : '')}>
    <button className={'nl' + (active === g ? ' in' : '')} title={g} aria-expanded={group === g} onClick={() => { setGroup(group === g ? null : g); setRail(false); }}><Icon size={19} /><span>{g}</span><I.Plus className="chev" size={15} strokeWidth={2.5} /></button>
    <div className="kids"><div>{subs.map(s => link(s, I.subIcons[s]))}</div></div></div>);
  const found = all.filter(x => (label(x.n) + x.g).toLowerCase().includes(q.toLowerCase()));
  return (
    <div className={rail ? 'portal rail' : 'portal'} data-theme={dark ? 'dark' : undefined}>
      <aside className="side">
        <div className="logo"><img src={LOGO} alt="FUTES" /><button aria-label="Collapse menu" onClick={() => setRail(!rail)}>{rail ? <I.PanelLeftOpen size={18} /> : <I.PanelLeftClose size={18} />}</button></div>
        <nav>{tree}</nav>
        <Link href={href(me)} className="me"><Photo className="small" /><span><b>{student.short}</b><small>{student.matric} · Demo</small></span></Link>
      </aside>
      <header className="top">
        <span onPointerDown={startPress} onPointerUp={cancelPress} onPointerLeave={cancelPress} onPointerCancel={cancelPress} style={{ display: 'inline-grid' }}><Photo className="face" /></span>
        <div className="title"><b>{current?.n ? label(current.n) : 'My Home'}</b><small>{student.session} · {student.semester} Semester</small></div>
        <button className="find" onClick={() => search.current?.showModal()}><I.Search size={18} /><span>Search the portal</span><kbd>Ctrl K</kbd></button>
        <button className="act" popoverTarget="bell" aria-label="Notifications"><I.Bell size={19} /></button>
        <button className="act" aria-label="Toggle dark mode" onClick={toggleDark}>{dark ? <I.Sun size={19} /> : <I.Moon size={19} />}</button>
        <button className="act wide" aria-label="Full screen" onClick={() => document.documentElement.requestFullscreen?.()}><I.Maximize size={19} /></button>
        <button className="act wide" aria-label="Sign out" onClick={() => logout()}><I.LogOut size={19} /></button>
        <div id="bell" popover="auto"><b>Notifications</b><p>No new notifications</p></div>
      </header>
      <main key={path}>{children}</main>
      <div className="dock">
        {dock.slice(0, 2).map(([n, Icon]) => link(n, Icon))}
        <button className="fab" aria-label="Open menu" onClick={() => sheet.current?.showModal()}><I.LayoutGrid size={24} /></button>
        {dock.slice(2).map(([n, Icon]) => link(n, Icon))}
      </div>
      <dialog ref={sheet} className="sheet" onClick={e => e.target === sheet.current && close()}>
        <div className="grab" onTouchStart={(e: TouchEvent) => y.current = e.touches[0].clientY} onTouchEnd={(e: TouchEvent) => e.changedTouches[0].clientY - y.current > 50 && close()}><i /><button aria-label="Close menu" onClick={close}><I.X size={18} /></button></div>
        <nav>{tree}</nav>
        <button className="nl" onClick={() => logout()}><I.LogOut size={19} /><span>Sign out</span></button>
      </dialog>
      <dialog ref={search} className="palette" onClick={e => e.target === search.current && close()}>
        <label><I.Search size={18} /><input autoFocus value={q} onChange={e => setQ(e.target.value)} placeholder="Search the portal" /></label>
        <div>{found.length ? found.map(x => <Link key={x.n} href={href(x.n)} onClick={close}><x.Icon size={18} /><span>{label(x.n)}<small>{x.g}</small></span></Link>) : <p>No page matches "{q}". </p>}</div>
      </dialog>
      <dialog ref={popup} className="sheet" onClick={e => e.target === popup.current && closePopup()} style={{ maxWidth: 320 }}>
        <div style={{ display: 'grid', gap: 12, padding: 16, textAlign: 'center' }}>
          <Photo className="face" />
          <b>{student.short}</b>
          <small>{student.matric}</small>
          <button className="btn" onClick={() => { closePopup(); logout(); }}><I.LogOut size={18} /> Sign out</button>
          <button className="btn soft" onClick={switchAccount}><I.Repeat size={18} /> Switch account</button>
        </div>
      </dialog>
      <Toaster position="top-center" richColors />
    </div>
  );
}

