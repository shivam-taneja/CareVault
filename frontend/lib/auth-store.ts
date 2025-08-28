import CryptoJS from "crypto-js"
import { create } from "zustand"
import { persist } from "zustand/middleware"

const ENCRYPTION_KEY = "carevault-2024-secure-key"

function encryptWallet(wallet: string): string {
  return CryptoJS.AES.encrypt(wallet, ENCRYPTION_KEY).toString()
}

function decryptWallet(encryptedWallet: string): string {
  try {
    const bytes = CryptoJS.AES.decrypt(encryptedWallet, ENCRYPTION_KEY)
    return bytes.toString(CryptoJS.enc.Utf8)
  } catch {
    return ""
  }
}

interface PatientAuth {
  isAuthenticated: boolean
  walletAddress: string
  patientName: string
  onboardingComplete: boolean
}

interface DoctorAuth {
  isAuthenticated: boolean
  doctorId: string
  doctorName: string
  hospitalName: string
}

interface AuthState {
  patient: PatientAuth
  doctor: DoctorAuth

  // Actions
  setPatientAuth: (auth: Partial<PatientAuth>) => void
  setDoctorAuth: (auth: Partial<DoctorAuth>) => void
  clearPatientAuth: () => void
  clearDoctorAuth: () => void
  clearAllAuth: () => void
}

const initialPatientState: PatientAuth = {
  isAuthenticated: false,
  walletAddress: "",
  patientName: "",
  onboardingComplete: false,
}

const initialDoctorState: DoctorAuth = {
  isAuthenticated: false,
  doctorId: "",
  doctorName: "",
  hospitalName: "",
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      patient: initialPatientState,
      doctor: initialDoctorState,

      setPatientAuth: (auth) =>
        set((state) => ({
          patient: {
            ...state.patient,
            ...auth,
            ...(auth.walletAddress && {
              walletAddress: encryptWallet(auth.walletAddress),
            }),
          },
        })),

      setDoctorAuth: (auth) =>
        set((state) => ({
          doctor: { ...state.doctor, ...auth },
        })),

      clearPatientAuth: () => set({ patient: initialPatientState }),

      clearDoctorAuth: () => set({ doctor: initialDoctorState }),

      clearAllAuth: () =>
        set({
          patient: initialPatientState,
          doctor: initialDoctorState,
        }),
    }),
    {
      name: "carevault-auth",
      partialize: (state) => ({
        doctor: state.doctor,
        patient: state.patient,
      }),
    },
  ),
)

export const usePatientAuth = () => useAuthStore((state) => state.patient)
export const usePatientAuthStatus = () => useAuthStore((state) => state.patient.isAuthenticated)
export const usePatientWallet = () =>
  useAuthStore((state) => {
    const encryptedWallet = state.patient.walletAddress
    return encryptedWallet ? decryptWallet(encryptedWallet) : ""
  })
export const usePatientName = () => useAuthStore((state) => state.patient.patientName)
export const useOnboardingStatus = () => useAuthStore((state) => state.patient.onboardingComplete)

export const useDoctorAuth = () => useAuthStore((state) => state.doctor)
export const useDoctorAuthStatus = () => useAuthStore((state) => state.doctor.isAuthenticated)
export const useDoctorName = () => useAuthStore((state) => state.doctor.doctorName)
export const useDoctorId = () => useAuthStore((state) => state.doctor.doctorId)

export const useAuthActions = () =>
  useAuthStore((state) => ({
    setPatientAuth: state.setPatientAuth,
    setDoctorAuth: state.setDoctorAuth,
    clearPatientAuth: state.clearPatientAuth,
    clearDoctorAuth: state.clearDoctorAuth,
    clearAllAuth: state.clearAllAuth,
  }))
