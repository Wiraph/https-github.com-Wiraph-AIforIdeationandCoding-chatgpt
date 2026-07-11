import type {
  Bed,
  HospitalData,
  Patient,
  PatientFormErrors,
  PatientFormValues,
  PatientStatus,
  Room,
} from "./hospital-types";

export interface PatientFilters {
  query: string;
  status: PatientStatus | "all";
}

export function filterPatients(patients: Patient[], filters: PatientFilters) {
  const query = filters.query.trim().toLocaleLowerCase();

  return patients.filter((patient) => {
    const searchableText = [
      patient.hn,
      patient.firstName,
      patient.lastName,
      `${patient.firstName} ${patient.lastName}`,
      ...patient.conditions.map((condition) => condition.name),
    ]
      .join(" ")
      .toLocaleLowerCase();

    return (
      (!query || searchableText.includes(query)) &&
      (filters.status === "all" || patient.status === filters.status)
    );
  });
}

export function validatePatient(values: PatientFormValues): PatientFormErrors {
  return {
    ...(values.hn.trim() ? {} : { hn: "กรุณาระบุ HN" }),
    ...(values.firstName.trim() ? {} : { firstName: "กรุณาระบุชื่อ" }),
    ...(values.lastName.trim() ? {} : { lastName: "กรุณาระบุนามสกุล" }),
    ...(values.dateOfBirth ? {} : { dateOfBirth: "กรุณาระบุวันเกิด" }),
  };
}

export function assignPatientToBed(data: HospitalData, patientId: string, bedId: string) {
  const targetBed = findBed(data.rooms, bedId);
  if (!targetBed || targetBed.status !== "available") {
    return { data, success: false };
  }

  return {
    success: true,
    data: {
      ...data,
      rooms: data.rooms.map((room) => ({
        ...room,
        beds: room.beds.map((bed) => {
          if (bed.id === bedId) return { ...bed, status: "occupied" as const, patientId };
          if (bed.patientId === patientId) return { ...bed, status: "available" as const, patientId: undefined };
          return bed;
        }),
      })),
    },
  };
}

function findBed(rooms: Room[], bedId: string): Bed | undefined {
  return rooms.flatMap((room) => room.beds).find((bed) => bed.id === bedId);
}

export function createHospitalStore(initialData: HospitalData) {
  const rooms = structuredClone(initialData.rooms);

  return {
    getBed(bedId: string) {
      return findBed(rooms, bedId);
    },
    getPatientBed(patientId: string) {
      return rooms.flatMap((room) => room.beds).find((bed) => bed.patientId === patientId);
    },
    assignBed(patientId: string, bedId: string) {
      const bed = findBed(rooms, bedId);
      if (!bed || bed.status !== "available") {
        throw new Error("เตียงนี้ไม่พร้อมใช้งาน");
      }

      const existingBed = this.getPatientBed(patientId);
      if (existingBed) {
        existingBed.status = "available";
        delete existingBed.patientId;
      }

      bed.status = "occupied";
      bed.patientId = patientId;
    },
    moveBed(patientId: string, bedId: string) {
      this.assignBed(patientId, bedId);
    },
  };
}
