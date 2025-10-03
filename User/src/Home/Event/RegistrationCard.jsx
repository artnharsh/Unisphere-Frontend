import { useEffect, useState } from "react";

export default function RegistrationCard({
  open,
  event,
  user,
  onClose,
  onRegister, // async (payload) => Promise<void>
}) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    prn: "",
    department: "",
    year: "FY",
    division: "A",
    phone: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      setForm({
        name: user?.name || "",
        email: user?.email || "",
        prn: user?.prn || "",
        department: user?.department || "",
        year: user?.year || "FY",
        division: user?.division || "A",
        phone: user?.phone || "",
      });
      setError("");
      setSubmitting(false);
    }
  }, [open, user]);

  if (!open) return null;

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const validPhone = /^\d{10}$/.test(form.phone);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validPhone) {
      setError("Enter a valid 10-digit phone number.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      await onRegister?.({
        eventId: event?.id,
        ...form,
      });
      // Parent should set the event as registered and close the modal.
      onClose?.();
    } catch (err) {
      setError(err?.message || "Registration failed. Try again.");
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100]">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40"
        onClick={() => !submitting && onClose?.()}
      />
      {/* Modal */}
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-gray-200 overflow-hidden">
          {/* Header */}
          <div className="flex items-center gap-3 p-5 border-b">
            {event?.image ? (
              <img
                src={event.image}
                alt={event?.title || "Event"}
                className="h-12 w-12 rounded-lg object-cover"
              />
            ) : (
              <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-indigo-500 to-blue-600" />
            )}
            <div className="min-w-0">
              <h3 className="text-base font-semibold text-gray-900 truncate">
                Register for {event?.title || "Event"}
              </h3>
              <p className="text-xs text-gray-500">
                {event?.date} {event?.time ? `• ${event.time}` : ""}
              </p>
            </div>
            <button
              type="button"
              onClick={() => !submitting && onClose?.()}
              className="ml-auto inline-flex h-8 w-8 items-center justify-center rounded-md text-gray-500 hover:bg-gray-100"
              aria-label="Close"
              disabled={submitting}
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                stroke="currentColor"
                fill="none"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-5 space-y-4">
            {/* Autofilled details (readonly) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-700">
                  Name
                </label>
                <input
                  name="name"
                  value={form.name}
                  readOnly
                  className="mt-1 w-full rounded-lg border-gray-300 bg-gray-50 text-gray-700 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700">
                  Email
                </label>
                <input
                  name="email"
                  value={form.email}
                  readOnly
                  className="mt-1 w-full rounded-lg border-gray-300 bg-gray-50 text-gray-700 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700">
                  PRN
                </label>
                <input
                  name="prn"
                  value={form.prn}
                  readOnly
                  className="mt-1 w-full rounded-lg border-gray-300 bg-gray-50 text-gray-700 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700">
                  Department
                </label>
                <input
                  name="department"
                  value={form.department}
                  readOnly
                  className="mt-1 w-full rounded-lg border-gray-300 bg-gray-50 text-gray-700 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700">
                  Year
                </label>
                <select
                  name="year"
                  value={form.year}
                  onChange={onChange}
                  className="mt-1 w-full rounded-lg border-gray-300 text-sm"
                >
                  <option value="FY">FY</option>
                  <option value="SY">SY</option>
                  <option value="TY">TY</option>
                  <option value="BTech">BTech</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700">
                  Division
                </label>
                <select
                  name="division"
                  value={form.division}
                  onChange={onChange}
                  className="mt-1 w-full rounded-lg border-gray-300 text-sm"
                >
                  <option value="A">A</option>
                  <option value="B">B</option>
                  <option value="C">C</option>
                  <option value="D">D</option>
                </select>
              </div>
            </div>

            {/* Phone (required) */}
            <div>
              <label className="block text-xs font-medium text-gray-700">
                Phone Number (10 digits)
              </label>
              <input
                name="phone"
                value={form.phone}
                onChange={onChange}
                placeholder="9876543210"
                inputMode="numeric"
                pattern="\d{10}"
                className={`mt-1 w-full rounded-lg border text-sm ${
                  form.phone && !validPhone
                    ? "border-red-400 focus:ring-red-500 focus:border-red-500"
                    : "border-gray-300 focus:ring-indigo-500 focus:border-indigo-500"
                }`}
              />
              {form.phone && !validPhone && (
                <p className="mt-1 text-xs text-red-600">
                  Please enter a valid 10-digit number.
                </p>
              )}
            </div>

            {error && (
              <div className="rounded-lg bg-red-50 border border-red-200 p-2 text-xs text-red-700">
                {error}
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                className="px-4 py-2 text-sm rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50"
                onClick={() => !submitting && onClose?.()}
                disabled={submitting}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!validPhone || submitting}
                className={`px-4 py-2 text-sm font-semibold rounded-lg text-white transition ${
                  !validPhone || submitting
                    ? "bg-indigo-300 cursor-not-allowed"
                    : "bg-indigo-600 hover:bg-indigo-700"
                }`}
              >
                {submitting ? "Registering..." : "Register"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
