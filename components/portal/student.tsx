'use client';
import { createContext, useContext, useState, type ReactNode } from 'react';
import Image from 'next/image';
import { User } from './icons';
import type { Student } from './students';

const Context = createContext<Student | null>(null);
export const StudentProvider = ({ student, children }: { student: Student | null; children: ReactNode }) => <Context.Provider value={student}>{children}</Context.Provider>;
export function useStudent(): Student {
  const student = useContext(Context);
  if (!student) throw new Error('No student is logged in');
  return student;
}
export function Photo({ className }: { className: string }) {
  const { photo, name } = useStudent();
  const [failed, setFailed] = useState('');
  return <span className={'photo ' + className}>{failed === photo ? <User /> : <Image src={photo} alt={name} width={40} height={40} unoptimized onError={() => setFailed(photo)} />}</span>;
}