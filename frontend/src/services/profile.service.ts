import type { ProfileData } from "../types/profile";
import api from "./api";

type ProfileAccount = {
  fullName: string;
  email: string;
  role: string;
  companyName: string | null;
  organizationName: string | null;
  contact: string | null;
  location: string | null;
  city: string | null;
  state: string | null;
  country: string | null;
};

function toProfile(user: ProfileAccount): ProfileData {
  return {
    name: user.fullName,
    email: user.email,
    role: user.role,
    companyName: user.companyName ?? "",
    organizationName: user.organizationName ?? "",
    contact: user.contact ?? "",
    location: user.location ?? "",
    city: user.city ?? "",
    state: user.state ?? "",
    country: user.country ?? "",
    timezone: "Asia/Kuala_Lumpur",
    timeFormat: "24 hours",
    language: "English",
    theme: "Light",
  };
}

type ProfileResponse = { data: { user: ProfileAccount } };

export async function getProfile(signal: AbortSignal) {
  const response = await api.get<ProfileResponse>("/auth/me", { signal });
  return toProfile(response.data.data.user);
}

export async function updateProfile(profile: ProfileData) {
  const response = await api.patch<ProfileResponse>("/auth/me", {
    fullName: profile.name,
    companyName: profile.companyName,
    organizationName: profile.organizationName,
    contact: profile.contact,
    location: profile.location,
    city: profile.city,
    state: profile.state,
    country: profile.country,
  });
  return toProfile(response.data.data.user);
}
