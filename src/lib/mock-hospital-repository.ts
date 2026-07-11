import type { HospitalData } from "./hospital-types";

export interface HospitalRepository { getInitialData(): HospitalData; }

const data: HospitalData = {
  patients: [
    { id: "p-1", hn: "HN-0001", firstName: "สมชาย", lastName: "ใจดี", dateOfBirth: "1981-05-14", gender: "male", phone: "081-555-0101", status: "admitted", conditions: [{ id: "c-1", name: "เบาหวานชนิดที่ 2", diagnosedOn: "2023-08-12", status: "active" }], allergies: ["Penicillin"], visits: [{ id: "v-1", date: "2026-07-10", department: "อายุรกรรม", doctor: "พญ. พิมพ์ชนก", reason: "ติดตามระดับน้ำตาลในเลือด" }], appointments: [{ id: "a-1", date: "2026-07-18", time: "09:30", department: "อายุรกรรม", doctor: "พญ. พิมพ์ชนก" }] },
    { id: "p-2", hn: "HN-0002", firstName: "วรรณา", lastName: "ศรีสุข", dateOfBirth: "1957-11-03", gender: "female", phone: "089-222-4188", status: "admitted", conditions: [{ id: "c-2", name: "ความดันโลหิตสูง", diagnosedOn: "2021-02-09", status: "active" }, { id: "c-3", name: "ไขมันในเลือดสูง", diagnosedOn: "2024-01-18", status: "monitoring" }], allergies: [], visits: [{ id: "v-2", date: "2026-07-11", department: "หัวใจ", doctor: "นพ. ณัฐวุฒิ", reason: "เฝ้าระวังอาการเหนื่อยง่าย" }], appointments: [] },
    { id: "p-3", hn: "HN-0003", firstName: "กิตติพงศ์", lastName: "วัฒนา", dateOfBirth: "1992-09-21", gender: "male", phone: "092-770-9234", status: "outpatient", conditions: [{ id: "c-4", name: "หอบหืด", diagnosedOn: "2018-06-22", status: "monitoring" }], allergies: ["อาหารทะเล"], visits: [{ id: "v-3", date: "2026-07-08", department: "อายุรกรรม", doctor: "นพ. ธนภพ", reason: "รับยาต่อเนื่อง" }], appointments: [{ id: "a-2", date: "2026-07-16", time: "14:00", department: "อายุรกรรม", doctor: "นพ. ธนภพ" }] },
    { id: "p-4", hn: "HN-0004", firstName: "สุภาวดี", lastName: "นิ่มนวล", dateOfBirth: "1976-03-28", gender: "female", phone: "080-424-5523", status: "admitted", conditions: [{ id: "c-5", name: "ปอดอักเสบ", diagnosedOn: "2026-07-09", status: "active" }], allergies: [], visits: [{ id: "v-4", date: "2026-07-09", department: "อายุรกรรม", doctor: "พญ. ลลิตา", reason: "รับไว้รักษาในโรงพยาบาล" }], appointments: [] },
    { id: "p-5", hn: "HN-0005", firstName: "ประยูร", lastName: "แสงทอง", dateOfBirth: "1964-12-16", gender: "male", phone: "086-309-1180", status: "discharged", conditions: [{ id: "c-6", name: "โรคไตเรื้อรังระยะที่ 3", diagnosedOn: "2022-10-05", status: "monitoring" }], allergies: ["Ibuprofen"], visits: [{ id: "v-5", date: "2026-07-04", department: "ไต", doctor: "นพ. ภาคิน", reason: "ตรวจติดตามหลังจำหน่าย" }], appointments: [{ id: "a-3", date: "2026-07-25", time: "10:15", department: "ไต", doctor: "นพ. ภาคิน" }] },
  ],
  rooms: [
    { id: "r-1", name: "ห้อง 301", ward: "อายุรกรรม", type: "ห้องรวม", beds: [{ id: "b-1", label: "เตียง 1", status: "occupied", patientId: "p-1" }, { id: "b-2", label: "เตียง 2", status: "available" }, { id: "b-3", label: "เตียง 3", status: "available" }] },
    { id: "r-2", name: "ห้อง 302", ward: "อายุรกรรม", type: "ห้องรวม", beds: [{ id: "b-4", label: "เตียง 1", status: "occupied", patientId: "p-4" }, { id: "b-5", label: "เตียง 2", status: "unavailable" }, { id: "b-6", label: "เตียง 3", status: "available" }] },
    { id: "r-3", name: "ห้อง 401", ward: "ศัลยกรรม", type: "ห้องเดี่ยว", beds: [{ id: "b-7", label: "เตียง 1", status: "occupied", patientId: "p-2" }] },
    { id: "r-4", name: "ห้อง 402", ward: "ศัลยกรรม", type: "ห้องเดี่ยว", beds: [{ id: "b-8", label: "เตียง 1", status: "available" }] },
  ],
};

export const mockHospitalRepository: HospitalRepository = { getInitialData: () => structuredClone(data) };
