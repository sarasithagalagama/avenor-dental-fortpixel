import { create } from "zustand";
import { BookingState } from "@/types";

interface BookingStore extends BookingState {
  setService: (slug: string | null) => void;
  setDoctor: (slug: string | null) => void;
  setDate: (date: string | null) => void;
  setTime: (time: string | null) => void;
  setPatientDetails: (details: {
    patientName: string;
    patientEmail: string;
    patientPhone: string;
  }) => void;
  generateReference: () => string;
  resetBooking: () => void;
}

const initialState: BookingState = {
  serviceSlug: "dental-examination",
  doctorSlug: "any",
  selectedDate: null,
  selectedTime: null,
  patientName: "",
  patientEmail: "",
  patientPhone: "",
  referenceCode: null,
};

export const useBookingStore = create<BookingStore>((set) => ({
  ...initialState,
  setService: (serviceSlug) =>
    set({
      serviceSlug,
      selectedTime: null,
    }),
  setDoctor: (doctorSlug) =>
    set({
      doctorSlug,
      selectedTime: null,
    }),
  setDate: (selectedDate) =>
    set({
      selectedDate,
      selectedTime: null,
    }),
  setTime: (selectedTime) => set({ selectedTime }),
  setPatientDetails: ({ patientName, patientEmail, patientPhone }) =>
    set({ patientName, patientEmail, patientPhone }),
  generateReference: () => {
    const code = `AVN-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${new Date()
      .getFullYear()
      .toString()
      .slice(-2)}`;
    set({ referenceCode: code });
    return code;
  },
  resetBooking: () => set(initialState),
}));
