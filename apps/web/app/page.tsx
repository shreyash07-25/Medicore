"use client";

import { useEffect, useState } from "react";
import {
  CalendarDays,
  ClipboardList,
  CreditCard,
  FlaskConical,
  HeartPulse,
  LayoutDashboard,
  Menu,
  Plus,
  Search,
  Settings,
  Stethoscope,
  Users,
  FileText,
  Bell,
  ChevronRight,
  UserRound,
  X,
} from "lucide-react";

type Section =
  | "Dashboard"
  | "Patients"
  | "Doctors"
  | "Appointments"
  | "Encounters"
  | "Prescriptions"
  | "Laboratory"
  | "Billing"
  | "Settings";

type Patient = {
  id: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  condition: string;
  status: string;
};

const initialPatients: Patient[] = [
  { id: "PT1001", name: "Aarav Sharma", age: 32, gender: "Male", phone: "9876543210", condition: "Fever", status: "Active" },
  { id: "PT1002", name: "Priya Verma", age: 27, gender: "Female", phone: "9876543211", condition: "Migraine", status: "Active" },
  { id: "PT1003", name: "Rahul Kumar", age: 45, gender: "Male", phone: "9876543212", condition: "Diabetes", status: "Active" },
  { id: "PT1004", name: "Ananya Singh", age: 36, gender: "Female", phone: "9876543213", condition: "Hypertension", status: "Active" },
  { id: "PT1005", name: "Rohan Gupta", age: 52, gender: "Male", phone: "9876543214", condition: "Heart Checkup", status: "Active" },
];

type Doctor = {
  id: number;
  name: string;
  department: string;
  experience?: string;
  availability?: string;
};

const initialDoctors: Doctor[] = [
  { id: 1, name: "Dr. Amit Verma", department: "Cardiology", experience: "12 years", availability: "Available" },
  { id: 2, name: "Dr. Neha Sharma", department: "Neurology", experience: "8 years", availability: "Available" },
  { id: 3, name: "Dr. Raj Malhotra", department: "Orthopedics", experience: "10 years", availability: "Busy" },
  { id: 4, name: "Dr. Priya Singh", department: "Pediatrics", experience: "6 years", availability: "Available" },
];

type Appointment = {
  id: string;
  patient: string;
  doctor: string;
  date: string;
  time: string;
  status: string;
};

const initialAppointments: Appointment[] = [
  { id: "APT1001", patient: "Aarav Sharma", doctor: "Dr. Amit Verma", date: "08 Dec 2026", time: "10:00 AM", status: "Confirmed" },
  { id: "APT1002", patient: "Priya Verma", doctor: "Dr. Neha Sharma", date: "08 Dec 2026", time: "11:30 AM", status: "Confirmed" },
  { id: "APT1003", patient: "Rahul Kumar", doctor: "Dr. Raj Malhotra", date: "08 Dec 2026", time: "01:00 PM", status: "Pending" },
  { id: "APT1004", patient: "Ananya Singh", doctor: "Dr. Priya Singh", date: "09 Dec 2026", time: "09:30 AM", status: "Confirmed" },
];

const navigation: { name: Section; icon: React.ElementType }[] = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Patients", icon: Users },
  { name: "Doctors", icon: Stethoscope },
  { name: "Appointments", icon: CalendarDays },
  { name: "Encounters", icon: ClipboardList },
  { name: "Prescriptions", icon: FileText },
  { name: "Laboratory", icon: FlaskConical },
  { name: "Billing", icon: CreditCard },
  { name: "Settings", icon: Settings },
];

export default function Home() {
  const [section, setSection] = useState<Section>("Dashboard");
  const [patients, setPatients] = useState(initialPatients);
  const [doctors, setDoctors] = useState<Doctor[]>(initialDoctors);
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);
  const [showAppointmentForm, setShowAppointmentForm] = useState(false);

  useEffect(() => {
    fetch("http://localhost:5000/api/doctors")
      .then((response) => {
        if (!response.ok) throw new Error("Failed to fetch doctors");
        return response.json();
      })
      .then((data) => {
        setDoctors(data);
      })
      .catch((error) => console.error("Doctor API error:", error));
  }, []);

  useEffect(() => {
    fetch("http://localhost:5000/api/appointments")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch appointments");
        }
        return response.json();
      })
      .then((data) => {
        setAppointments(
          data.map((appointment: Omit<Appointment, "id" | "date"> & {
            id: number | string;
            date: string;
          }) => ({
            ...appointment,
            id: `APT${appointment.id}`,
            date: new Date(`${appointment.date}T00:00:00`).toLocaleDateString(
              "en-GB",
              {
                day: "2-digit",
                month: "short",
                year: "numeric",
              }
            ),
          }))
        );
      })
      .catch((error) => {
        console.error("Appointment API error:", error);
      });
  }, []);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  // Fetch patients from Express backend
  useEffect(() => {
    fetch("http://localhost:5000/api/patients")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch patients");
        }
        return response.json();
      })
      .then((data) => {
        setPatients(
          data.map((patient: Patient) => ({
            ...patient,
            id: String(patient.id),
            status: patient.status || "Active",
          }))
        );
      })
      .catch((error) => {
        console.error("Patient API error:", error);
      });
  }, []);

  const filteredPatients = patients.filter((patient) =>
    `${patient.name} ${patient.id} ${patient.phone}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // Add patient through Express backend
  async function addPatient(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);

    const newPatient = {
      name: String(form.get("name")),
      age: Number(form.get("age")),
      gender: String(form.get("gender")),
      phone: String(form.get("phone")),
      condition: String(form.get("condition")),
    };

    try {
      const response = await fetch("http://localhost:5000/api/patients", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newPatient),
      });

      if (!response.ok) {
        throw new Error("Failed to save patient");
      }

      const savedPatient = await response.json();

      setPatients((previous) => [
        ...previous,
        {
          ...savedPatient,
          id: String(savedPatient.id),
          status: "Active",
        },
      ]);

      setShowForm(false);
    } catch (error) {
      console.error("Patient save error:", error);
      alert("Unable to save patient. Check whether the backend is running.");
    }
  }

  async function addAppointment(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);

    const newAppointment = {
      patient: String(form.get("patient")),
      doctor: String(form.get("doctor")),
      date: String(form.get("date")),
      time: String(form.get("time")),
    };

    try {
      const response = await fetch("http://localhost:5000/api/appointments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newAppointment),
      });

      if (!response.ok) {
        throw new Error("Failed to book appointment");
      }

      const savedAppointment = await response.json();

      setAppointments((previous) => [
        ...previous,
        {
          ...savedAppointment,
          id: `APT${savedAppointment.id}`,
          date: new Date(`${savedAppointment.date}T00:00:00`).toLocaleDateString(
            "en-GB",
            {
              day: "2-digit",
              month: "short",
              year: "numeric",
            }
          ),
        },
      ]);

      setShowAppointmentForm(false);
    } catch (error) {
      console.error("Appointment booking error:", error);
      alert("Unable to book appointment. Check whether the backend is running.");
    }
  }

  function headingDescription() {
    const descriptions: Record<Section, string> = {
      Dashboard: "Here's what's happening at your hospital today.",
      Patients: "Manage patient information and medical records.",
      Doctors: "View doctors and their department information.",
      Appointments: "Manage and track patient appointments.",
      Encounters: "View patient consultations and clinical records.",
      Prescriptions: "Manage patient prescriptions and medications.",
      Laboratory: "Track laboratory tests and their results.",
      Billing: "Manage hospital invoices and payments.",
      Settings: "Manage your hospital application preferences.",
    };

    return descriptions[section];
  }

  return (
    <div className="min-h-screen bg-[#f5f7fb]">
      {mobileMenu && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setMobileMenu(false)}
        />
      )}

      <aside
        className={`sidebar z-50 transition-transform ${
          mobileMenu ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="mb-10 flex items-center justify-between px-3">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-600 p-2">
              <HeartPulse size={24} />
            </div>
            <div className="brand-name">
              <h1 className="text-xl font-bold">MediCore</h1>
              <p className="text-xs text-slate-400">Hospital Management</p>
            </div>
          </div>

          <button
            className="lg:hidden"
            onClick={() => setMobileMenu(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <p className="nav-label mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Main Menu
        </p>

        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              onClick={() => {
                setSection(item.name);
                setSearch("");
                setShowForm(false);
                setMobileMenu(false);
              }}
              className={`nav-item ${
                section === item.name ? "active" : ""
              }`}
            >
              <Icon size={19} />
              <span className="nav-label">{item.name}</span>

              {section === item.name && (
                <ChevronRight className="nav-label ml-auto" size={16} />
              )}
            </button>
          );
        })}

        <div className="nav-label mt-12 rounded-xl bg-[#263b60] p-4">
          <p className="text-sm font-semibold">MediCore Hospital</p>
          <p className="mt-1 text-xs text-slate-400">Management Portal</p>
        </div>
      </aside>

      <main className="main-content">
        <header className="mb-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              className="rounded-lg bg-white p-2 shadow-sm lg:hidden"
              onClick={() => setMobileMenu(true)}
              aria-label="Open menu"
            >
              <Menu size={21} />
            </button>

            <div>
              <h2 className="text-2xl font-bold text-slate-800">
                {section}
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {headingDescription()}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              className="relative rounded-full bg-white p-3 shadow-sm"
              aria-label="Notifications"
            >
              <Bell size={19} className="text-slate-600" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
            </button>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                AD
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-semibold">Admin User</p>
                <p className="text-xs text-slate-500">Administrator</p>
              </div>
            </div>
          </div>
        </header>

        {section === "Dashboard" && (
          <>
            <div className="mb-7 rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-600 p-7 text-white">
              <p className="text-sm text-blue-100">Welcome back, Admin!</p>
              <h2 className="mt-2 text-2xl font-bold">
                Hospital Overview
              </h2>
              <p className="mt-2 text-sm text-blue-100">
                Manage patients, doctors and appointments from one place.
              </p>
              <button
                onClick={() => setSection("Appointments")}
                className="mt-5 rounded-lg bg-white px-5 py-2 text-sm font-semibold text-blue-700"
              >
                View Appointments
              </button>
            </div>

            <div className="mb-7 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { title: "Total Patients", value: patients.length, icon: Users, color: "bg-blue-100 text-blue-600" },
                { title: "Total Doctors", value: doctors.length, icon: Stethoscope, color: "bg-purple-100 text-purple-600" },
                { title: "Appointments", value: appointments.length, icon: CalendarDays, color: "bg-green-100 text-green-600" },
                { title: "Lab Tests", value: 18, icon: FlaskConical, color: "bg-orange-100 text-orange-600" },
              ].map((stat) => (
                <div className="stat-card" key={stat.title}>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-slate-500">{stat.title}</p>
                    <div className={`rounded-xl p-3 ${stat.color}`}>
                      <stat.icon size={21} />
                    </div>
                  </div>
                  <h3 className="mt-4 text-3xl font-bold">{stat.value}</h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Hospital records
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
              <div className="panel xl:col-span-2">
                <div className="mb-5 flex items-center justify-between">
                  <h3 className="font-bold">Recent Appointments</h3>
                  <button
                    onClick={() => setSection("Appointments")}
                    className="text-sm font-semibold text-blue-600"
                  >
                    View All
                  </button>
                </div>

                <DataTable
                  headers={["Patient", "Doctor", "Date", "Status"]}
                  rows={appointments.slice(0, 3).map((a) => [
                    a.patient,
                    a.doctor,
                    a.date,
                    a.status,
                  ])}
                />
              </div>

              <div className="panel">
                <h3 className="mb-5 font-bold">Hospital Overview</h3>
                {[
                  ["Cardiology", "12 patients"],
                  ["Neurology", "8 patients"],
                  ["Orthopedics", "15 patients"],
                  ["Pediatrics", "10 patients"],
                ].map(([name, count]) => (
                  <div
                    key={name}
                    className="flex justify-between border-b border-slate-100 py-4 text-sm"
                  >
                    <span className="text-slate-600">{name}</span>
                    <span className="font-semibold">{count}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {section === "Patients" && (
          <>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="relative w-full max-w-sm">
                <Search
                  className="absolute left-3 top-3 text-slate-400"
                  size={18}
                />
                <input
                  className="form-input pl-10"
                  placeholder="Search patients..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <button
                className="primary-btn flex items-center gap-2"
                onClick={() => setShowForm(!showForm)}
              >
                <Plus size={18} /> Add Patient
              </button>
            </div>

            {showForm && (
              <form
                onSubmit={addPatient}
                className="panel mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
              >
                <FormField label="Patient Name" name="name" required />
                <FormField label="Age" name="age" type="number" required />

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Gender
                  </label>
                  <select name="gender" className="form-input">
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>

                <FormField label="Phone" name="phone" required />
                <FormField label="Condition" name="condition" required />

                <div className="flex items-end gap-2">
                  <button className="primary-btn">Save Patient</button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="rounded-lg border px-4 py-2"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="panel overflow-x-auto">
              <DataTable
                headers={[
                  "Patient ID",
                  "Name",
                  "Age",
                  "Gender",
                  "Phone",
                  "Condition",
                  "Status",
                ]}
                rows={filteredPatients.map((p) => [
                  p.id,
                  p.name,
                  String(p.age),
                  p.gender,
                  p.phone,
                  p.condition,
                  p.status,
                ])}
              />

              {filteredPatients.length === 0 && (
                <p className="p-5 text-center text-sm text-slate-500">
                  No patients found.
                </p>
              )}
            </div>
          </>
        )}

        {section === "Doctors" && (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {doctors.map((doctor) => (
              <div className="panel" key={doctor.name}>
                <div className="mb-4 flex items-center gap-4">
                  <div className="rounded-full bg-blue-100 p-4 text-blue-700">
                    <UserRound size={25} />
                  </div>
                  <div>
                    <h3 className="font-bold">{doctor.name}</h3>
                    <p className="text-sm text-slate-500">
                      {doctor.department}
                    </p>
                  </div>
                </div>
                <p className="mb-3 text-sm text-slate-600">
                  Experience: {doctor.experience}
                </p>
                <Status value={doctor.availability} />
              </div>
            ))}
          </div>
        )}

        {section === "Appointments" && (
          <div className="panel overflow-x-auto">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-bold">Appointment Schedule</h3>
              <button
                className="primary-btn flex items-center gap-2"
                onClick={() => setShowAppointmentForm(!showAppointmentForm)}
              >
                <Plus size={18} /> Book Appointment
              </button>
            </div>

            {showAppointmentForm && (
              <form
                onSubmit={addAppointment}
                className="mb-6 grid grid-cols-1 gap-4 rounded-xl border p-5 sm:grid-cols-2"
              >
                <div>
                  <label className="mb-2 block text-sm font-medium">Patient</label>
                  <select name="patient" className="form-input" required>
                    <option value="">Select Patient</option>
                    {patients.map((patient) => (
                      <option key={patient.id} value={patient.name}>
                        {patient.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">Doctor</label>
                  <select name="doctor" className="form-input" required>
                    <option value="">Select Doctor</option>
                    {doctors.map((doctor) => (
                      <option key={doctor.id} value={doctor.name}>
                        {doctor.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">Date</label>
                  <input
                    type="date"
                    name="date"
                    className="form-input"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">Time</label>
                  <input
                    type="time"
                    name="time"
                    className="form-input"
                    required
                  />
                </div>

                <div className="flex items-end gap-2 sm:col-span-2">
                  <button type="submit" className="primary-btn">
                    Save Appointment
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowAppointmentForm(false)}
                    className="rounded-lg border px-4 py-2"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <DataTable
              headers={[
                "Appointment ID",
                "Patient",
                "Doctor",
                "Date",
                "Time",
                "Status",
              ]}
              rows={appointments.map((a) => [
                a.id,
                a.patient,
                a.doctor,
                a.date,
                a.time,
                a.status,
              ])}
            />
          </div>
        )}

        {section === "Encounters" && (
          <div className="panel overflow-x-auto">
            <h3 className="mb-5 font-bold">Patient Encounters</h3>
            <DataTable
              headers={["Encounter ID", "Patient", "Doctor", "Date", "Diagnosis"]}
              rows={[
                ["ENC1001", "Aarav Sharma", "Dr. Amit Verma", "08 Dec 2026", "Viral Fever"],
                ["ENC1002", "Priya Verma", "Dr. Neha Sharma", "07 Dec 2026", "Migraine"],
                ["ENC1003", "Rahul Kumar", "Dr. Raj Malhotra", "06 Dec 2026", "Type 2 Diabetes"],
              ]}
            />
          </div>
        )}

        {section === "Prescriptions" && (
          <div className="panel overflow-x-auto">
            <h3 className="mb-5 font-bold">Prescriptions</h3>
            <DataTable
              headers={["Prescription ID", "Patient", "Medication", "Doctor", "Date"]}
              rows={[
                ["RX1001", "Aarav Sharma", "Paracetamol 500mg", "Dr. Amit Verma", "08 Dec 2026"],
                ["RX1002", "Priya Verma", "Sumatriptan", "Dr. Neha Sharma", "07 Dec 2026"],
                ["RX1003", "Rahul Kumar", "Metformin 500mg", "Dr. Raj Malhotra", "06 Dec 2026"],
              ]}
            />
          </div>
        )}

        {section === "Laboratory" && (
          <div className="panel overflow-x-auto">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-bold">Laboratory Test Records</h3>
              <button
                className="primary-btn"
                onClick={() => alert("Lab order form will be added later.")}
              >
                <Plus size={17} className="mr-1 inline" /> New Test
              </button>
            </div>

            <DataTable
              headers={["Test ID", "Patient", "Test", "Date", "Result", "Status"]}
              rows={[
                ["LAB1001", "Aarav Sharma", "Blood Test", "08 Dec 2026", "Normal", "Completed"],
                ["LAB1002", "Priya Verma", "MRI Scan", "08 Dec 2026", "Pending", "Processing"],
                ["LAB1003", "Rahul Kumar", "Blood Sugar", "07 Dec 2026", "145 mg/dL", "Completed"],
              ]}
            />
          </div>
        )}

        {section === "Billing" && (
          <div className="panel overflow-x-auto">
            <h3 className="mb-5 font-bold">Billing and Invoices</h3>
            <DataTable
              headers={["Invoice ID", "Patient", "Date", "Amount", "Payment Status"]}
              rows={[
                ["INV1001", "Aarav Sharma", "08 Dec 2026", "₹2,500", "Paid"],
                ["INV1002", "Priya Verma", "08 Dec 2026", "₹4,000", "Pending"],
                ["INV1003", "Rahul Kumar", "07 Dec 2026", "₹1,800", "Paid"],
                ["INV1004", "Ananya Singh", "07 Dec 2026", "₹3,200", "Pending"],
              ]}
            />
          </div>
        )}

        {section === "Settings" && (
          <div className="panel max-w-2xl">
            <h3 className="mb-6 font-bold">Hospital Settings</h3>
            <div className="space-y-5">
              <FormField
                label="Hospital Name"
                name="hospital"
                defaultValue="MediCore Hospital"
              />
              <FormField
                label="Email Address"
                name="email"
                defaultValue="admin@medicore.com"
              />
              <FormField
                label="Contact Number"
                name="contact"
                defaultValue="9876543210"
              />
              <FormField
                label="Hospital Address"
                name="address"
                defaultValue="New Delhi, India"
              />
              <button
                className="primary-btn"
                onClick={() => alert("Settings saved (demo).")}
              >
                Save Changes
              </button>
            </div>
          </div>
        )}

        <footer className="mt-10 border-t border-slate-200 pt-5 text-center text-xs text-slate-400">
          © 2026 MediCore Hospital Management Platform. Demo application.
        </footer>
      </main>
    </div>
  );
}

function DataTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: string[][];
}) {
  return (
    <table className="data-table min-w-[650px]">
      <thead>
        <tr>
          {headers.map((header) => (
            <th key={header}>{header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, index) => (
          <tr key={index}>
            {row.map((cell, i) => (
              <td key={i}>
                {i === row.length - 1 ? (
                  <Status value={cell} />
                ) : (
                  cell
                )}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Status({ value }: { value: string }) {
  const positive = [
    "Active",
    "Available",
    "Confirmed",
    "Paid",
    "Completed",
  ];

  return (
    <span
      className={`status ${
        positive.includes(value)
          ? ""
          : "bg-amber-100 text-amber-700"
      }`}
    >
      {value}
    </span>
  );
}

function FormField({
  label,
  name,
  type = "text",
  required = false,
  defaultValue,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  defaultValue?: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium">
        {label}
      </label>
      <input
        className="form-input"
        name={name}
        type={type}
        defaultValue={defaultValue}
        required={required}
      />
    </div>
  );
}
