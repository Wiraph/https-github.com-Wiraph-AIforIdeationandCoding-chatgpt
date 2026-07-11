export type PatientStatus = "admitted" | "outpatient" | "discharged";
export type BedStatus = "available" | "occupied" | "unavailable";

export interface MedicalCondition {
  id: string;
  name: string;
  diagnosedOn: string;
  status: "active" | "monitoring" | "resolved";
}

export interface Visit {
  id: string;
  date: string;
  department: string;
  doctor: string;
  reason: string;
}

export interface Appointment {
  id: string;
  date: string;
  time: string;
  department: string;
  doctor: string;
}

export interface Patient {
  id: string;
  hn: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: "male" | "female" | "other";
  phone: string;
  status: PatientStatus;
  conditions: MedicalCondition[];
  allergies: string[];
  visits: Visit[];
  appointments: Appointment[];
}

export interface Bed {
  id: string;
  label: string;
  status: BedStatus;
  patientId?: string;
}

export interface Room {
  id: string;
  name: string;
  ward: string;
  type: string;
  beds: Bed[];
}

export interface HospitalData {
  patients: Patient[];
  rooms: Room[];
}

export type PatientFormValues = Pick<Patient, "hn" | "firstName" | "lastName" | "dateOfBirth">;
export type PatientFormErrors = Partial<Record<keyof PatientFormValues, string>>;
