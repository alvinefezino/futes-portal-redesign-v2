'use client';
import * as I from './portal/icons';
import Shell, { type Config } from './portal/shell';
import { StudentProvider } from './portal/student';
import { PdfButton } from './portal/pdf';

// Demo only: every detail here is made up.
const STUDENT = { matric: 'DEMO-0001', name: 'SAMPLE, Ada', short: 'SAMPLE, Ada', programme: 'Post-UTME applicant', level: 100, session: '2025/2026', semester: 'UTME', photo: '/students/demo1.svg' };
const BASE = '/portal/dashboard';

const RECORDS: Record<string, { title: string; message: string; print: string }> = {
  "check-screening-result": { title: "Check Screening Result", message: "Your screening result is available. You may now proceed to download or print your Result Slip.", print: "Print Result Slip" },
  "check-admission-status": { title: "Check Admission Status", message: "Congratulations, you have been offered provisional admission. You may now print your Provisional Admission Slip and Registration Guidelines.", print: "Print Admission Slip" },
  "acceptance-clearance": { title: "Acceptance Clearance", message: "You have completed your Acceptance Registration. You may now print your Acceptance Clearance Letter and proceed with your registration.", print: "Print Acceptance Clearance" },
  "medical-clearance": { title: "Medical Clearance", message: "You have completed your Medical Registration. You may now print your Medical Clearance Letter and proceed with your registration.", print: "Print Medical Clearance" },
};
const config: Config = {
  base: BASE, login: '/portal/admissions', me: 'My Home',
  dock: [['My Home', I.Home], ['Check Screening Result', I.BookOpen], ['Check Admission Status', I.GraduationCap], ['Change Password', I.User]],
  menu: [['My Home', I.Home], ['Payment Services', I.DollarSign, []], ['My Application', I.Archive, []],
    ['My Admission', I.GraduationCap, Object.values(RECORDS).map((r) => r.title)], ['User Access Management', I.User, ['Change Password']]],
};

const Head = ({ title, group }: { title: string; group: string }) => <div className="head"><h1>{title}</h1><p><I.Home size={14} /> / {group} / {title}</p></div>;

function Screen({ id }: { id: string }) {
  const r = RECORDS[id];
  if (r) return <><Head title={r.title} group="My Admission" /><section className="card"><h2>{r.title}</h2><p>{r.message}</p><PdfButton title={r.title} head={['Item', 'Detail']} body={[['Status', r.message]]}>{r.print}</PdfButton></section></>;
  if (id === 'change-password') return <><Head title="Change Password" group="User Access Management" /><section className="card"><p className="note">Switched off in the demo.</p><form>{['Current Password', 'New Password', 'Re-Type Password'].map((l) => <label key={l}>{l}<input type="password" disabled /></label>)}<button type="button" className="btn" disabled>Change Password</button></form></section></>;
  return <>
    <Head title="My Home" group="Dashboard" />
    <div className="stats">{['Application Submitted', 'Admission Offered', 'Acceptance Clearance', 'Medical Clearance'].map((s, i) => <div key={s} className="stat"><I.CircleCheck size={28} /><div><span>Step {i + 1}, complete</span><b style={{ fontSize: 16 }}>{s}</b></div></div>)}</div>
    <section className="card"><h2>Welcome, Ada!</h2><p>On behalf of staff and students of the Federal University of Technology and Environmental Sciences, Iyin-Ekiti, welcome to you as a prospective student.</p><small>Vice-Chancellor</small></section>
    <div className="two"><section className="card"><h2>Registration Steps and Guidelines</h2><p>Make the required payment under Payment Services. If you are not redirected to the service afterwards, open it from the menu.</p></section><section className="card"><h2>Important Timelines</h2><p className="empty">Nothing to show at the moment.</p></section></div>
  </>;
}

export default function Dashboard({ id = '' }: { id?: string }) {
  return <StudentProvider student={STUDENT}><Shell config={config}><Screen id={id} /></Shell></StudentProvider>;
}
