import { describe, expect, it } from "vitest";
import { assignPatientToBed, createHospitalStore, filterPatients, validatePatient } from "./hospital-store";
import type { Patient, Room } from "./hospital-types";

const patients: Patient[] = [
  {
    id: "p-1",
    hn: "HN-0001",
    firstName: "สมชาย",
    lastName: "ใจดี",
    dateOfBirth: "1981-05-14",
    gender: "male",
    phone: "081-555-0101",
    status: "admitted",
    conditions: [],
    allergies: [],
    visits: [],
    appointments: [],
  },
];

const rooms: Room[] = [
  {
    id: "room-1",
    name: "ห้อง 301",
    ward: "อายุรกรรม",
    type: "ห้องรวม",
    beds: [
      { id: "bed-1", label: "เตียง 1", status: "available" },
      { id: "bed-2", label: "เตียง 2", status: "occupied", patientId: "p-2" },
    ],
  },
  {
    id: "room-2",
    name: "ห้อง 402",
    ward: "ศัลยกรรม",
    type: "ห้องเดี่ยว",
    beds: [{ id: "bed-3", label: "เตียง 1", status: "available" }],
  },
];

describe("patient validation", () => {
  it("reports the required patient fields", () => {
    expect(validatePatient({ hn: "", firstName: "", lastName: "", dateOfBirth: "" })).toEqual({
      hn: "กรุณาระบุ HN",
      firstName: "กรุณาระบุชื่อ",
      lastName: "กรุณาระบุนามสกุล",
      dateOfBirth: "กรุณาระบุวันเกิด",
    });
  });
});

describe("bed allocation", () => {
  it("returns a successful allocation result when moving a patient to an available bed", () => {
    const result = assignPatientToBed({ patients, rooms }, "p-1", "bed-1");

    expect(result.success).toBe(true);
    expect(result.data.rooms[0].beds[0]).toMatchObject({ status: "occupied", patientId: "p-1" });
  });

  it("assigns an admitted patient to an available bed", () => {
    const store = createHospitalStore({ patients, rooms });

    store.assignBed("p-1", "bed-1");

    expect(store.getPatientBed("p-1")).toMatchObject({ id: "bed-1", status: "occupied", patientId: "p-1" });
  });

  it("rejects an occupied bed", () => {
    const store = createHospitalStore({ patients, rooms });

    expect(() => store.assignBed("p-1", "bed-2")).toThrow("เตียงนี้ไม่พร้อมใช้งาน");
  });

  it("releases the old bed when a patient is moved", () => {
    const store = createHospitalStore({ patients, rooms });
    store.assignBed("p-1", "bed-1");

    store.moveBed("p-1", "bed-3");

    expect(store.getBed("bed-1")).toMatchObject({ status: "available" });
    expect(store.getBed("bed-3")).toMatchObject({ status: "occupied", patientId: "p-1" });
  });
});

describe("patient filtering", () => {
  it("matches HN, patient name, active condition, and status", () => {
    const searchablePatients: Patient[] = [
      {
        ...patients[0],
        conditions: [{ id: "c-1", name: "เบาหวาน", diagnosedOn: "2024-03-15", status: "active" }],
      },
    ];

    expect(filterPatients(searchablePatients, { query: "เบาหวาน", status: "all" })).toHaveLength(1);
    expect(filterPatients(searchablePatients, { query: "HN-0001", status: "all" })).toHaveLength(1);
    expect(filterPatients(searchablePatients, { query: "", status: "admitted" })).toHaveLength(1);
    expect(filterPatients(searchablePatients, { query: "", status: "discharged" })).toHaveLength(0);
  });
});
