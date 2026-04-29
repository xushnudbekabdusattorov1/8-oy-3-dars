import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useUserStore } from "../store/user.store";
import { useUpdateProfile } from "../hooks/api/useUpdateProfile";
 
const STEPS = ["My account", "Security", "Make Payment"];
 
// ─── Eye icon ─────────────────────────────────────────────────────────────────
function EyeIcon({ open }) {
  return open ? (
    <svg className="w-4 h-4" fill="none" stroke="#888" strokeWidth="1.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ) : (
    <svg className="w-4 h-4" fill="none" stroke="#888" strokeWidth="1.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round"
        d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
      <line x1="1" y1="1" x2="23" y2="23" strokeLinecap="round" />
    </svg>
  );
}
 
// ─── Input with focus effect ──────────────────────────────────────────────────
function StyledInput({ type = "text", placeholder, register, name, suffix }) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ position: "relative" }}>
      <input
        type={type}
        placeholder={placeholder}
        {...(register ? register(name) : {})}
        className="w-full px-4 py-3 rounded-lg text-sm outline-none"
        style={{
          background: "#242424",
          border: `1px solid ${focused ? "#2a6fdb" : "#2e2e2e"}`,
          color: "#ddd",
          paddingRight: suffix ? "44px" : undefined,
          transition: "border-color 0.2s",
        }}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
      {suffix && (
        <span style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)" }}>
          {suffix}
        </span>
      )}
    </div>
  );
}
 
// ─── Password field ───────────────────────────────────────────────────────────
function PasswordField({ label, name, register, hint }) {
  const [show, setShow] = useState(false);
  return (
    <div className="mb-5">
      <label className="block text-sm font-medium mb-2" style={{ color: "#888" }}>{label}</label>
      <StyledInput
        type={show ? "text" : "password"}
        register={register}
        name={name}
        suffix={
          <button type="button" onClick={() => setShow((v) => !v)} style={{ background: "none", border: "none", cursor: "pointer", display: "flex" }}>
            <EyeIcon open={show} />
          </button>
        }
      />
      {hint && <p className="text-xs mt-1.5" style={{ color: "#444" }}>{hint}</p>}
    </div>
  );
}
 
// ─── Card icons ───────────────────────────────────────────────────────────────
function VisaIcon() {
  return (
    <svg viewBox="0 0 50 16" width="50" height="16" fill="none">
      <text x="0" y="13" fontFamily="Arial" fontWeight="bold" fontSize="14" fill="#1a1f71">VISA</text>
    </svg>
  );
}
function MasterIcon() {
  return (
    <svg viewBox="0 0 36 24" width="36" height="24">
      <circle cx="13" cy="12" r="10" fill="#EB001B" />
      <circle cx="23" cy="12" r="10" fill="#F79E1B" />
      <path d="M18 4.8a10 10 0 0 1 0 14.4A10 10 0 0 1 18 4.8z" fill="#FF5F00" />
    </svg>
  );
}
 
// ─── Saved payment card ───────────────────────────────────────────────────────
function SavedCard({ type, last4, expiry, isDefault, onSetDefault, onRemove }) {
  return (
    <div
      className="flex items-center justify-between rounded-lg px-4 py-3 mb-3"
      style={{ background: "#242424", border: `1px solid ${isDefault ? "#2a6fdb" : "#2e2e2e"}` }}
    >
      <div className="flex items-center gap-3">
        {type === "visa" ? <VisaIcon /> : <MasterIcon />}
        <div>
          <p className="text-sm text-white">•••• •••• •••• {last4}</p>
          <p className="text-xs" style={{ color: "#666" }}>Expires {expiry}</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        {isDefault ? (
          <span className="text-xs px-2 py-1 rounded" style={{ background: "#1e3a6e", color: "#5b9cf6" }}>Default</span>
        ) : (
          <button
            type="button"
            onClick={onSetDefault}
            className="text-xs cursor-pointer"
            style={{ background: "none", border: "none", color: "#555" }}
          >
            Set default
          </button>
        )}
        <button
          type="button"
          onClick={onRemove}
          className="text-xs cursor-pointer"
          style={{ background: "none", border: "none", color: "#c0392b" }}
        >
          Remove
        </button>
      </div>
    </div>
  );
}
 
// ─── Step header ──────────────────────────────────────────────────────────────
function StepHeader({ currentStep, setStep }) {
  return (
    <div className="flex border-b" style={{ background: "#222222", borderColor: "#2e2e2e" }}>
      {STEPS.map((label, i) => {
        const active = currentStep === i;
        const done = currentStep > i;
        return (
          <div
            key={i}
            className="flex flex-1 items-center gap-3 px-6 py-4 cursor-pointer border-r"
            style={{
              borderColor: "#2e2e2e",
              background: active ? "#191919" : "#222222",
              transition: "background 0.2s",
            }}
            onClick={() => setStep(i)}
          >
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0"
              style={{
                background: active ? "#2a6fdb" : done ? "#1b4a9a" : "#2e2e2e",
                color: active || done ? "#fff" : "#555",
              }}
            >
              {done ? "✓" : i + 1}
            </div>
            <span
              className="text-sm font-semibold"
              style={{ color: active ? "#fff" : done ? "#aaa" : "#555" }}
            >
              {label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
 
// ═══════════════════════════════════════════════════════════════════════════════
// STEP 1 — My Account
// ═══════════════════════════════════════════════════════════════════════════════
function AccountStep({ user, form, imgUrl, setImgUrl, isPending }) {
  return (
    <form
      onSubmit={form.handleSubmit((data) => {
        const fd = new FormData();
        fd.append("firstname", data.firstname);
        fd.append("lastname", data.lastname);
        fd.append("phone_number", data.phone_number);
        fd.append("email", data.email);
        if (data.file?.[0]) fd.append("avatar", data.file[0]);
      })}
      className="flex gap-12 px-12 py-10 items-start"
    >
      {/* Avatar */}
      <div className="flex flex-col items-center shrink-0">
        <div
          className="w-32 h-32 rounded-full overflow-hidden border-2 flex items-center justify-center"
          style={{ background: "#1a2540", borderColor: "#2e2e2e" }}
        >
          {imgUrl ? (
            <img className="w-full h-full object-cover" src={imgUrl} alt="profile" />
          ) : (
            <span className="text-4xl font-bold" style={{ color: "#4a7fd4" }}>
              {`${user?.firstname?.slice(0, 1) ?? ""} ${user?.lastname?.slice(0, 1) ?? ""}`}
            </span>
          )}
        </div>
        <label
          htmlFor="file"
          className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer -mt-4 ml-20 relative z-10 border-2"
          style={{ background: "#2a2a2a", borderColor: "#191919" }}
        >
          <svg className="w-4 h-4" fill="none" stroke="#888" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
            <circle cx="12" cy="13" r="4" />
          </svg>
          <input {...form.register("file")} id="file" className="hidden" type="file" />
        </label>
      </div>
 
      {/* Fields */}
      <div className="flex-1">
        <h2 className="text-xl font-semibold text-white mb-7">My profile</h2>
 
        {[
          { label: "First Name", name: "firstname", hint: "Please enter your first name." },
          { label: "Last Name", name: "lastname", hint: "Please enter your last name." },
        ].map(({ label, name, hint }) => (
          <div className="mb-5" key={name}>
            <label className="block text-sm font-medium mb-2" style={{ color: "#888" }}>{label}</label>
            <StyledInput register={form.register} name={name} />
            <p className="text-xs mt-1.5" style={{ color: "#444" }}>{hint}</p>
          </div>
        ))}
 
        <div className="grid grid-cols-2 gap-5 mb-5">
          {[
            { label: "Phone", name: "phone_number", hint: "Please enter your phone number." },
            { label: "Email", name: "email", hint: "Please enter your email address." },
          ].map(({ label, name, hint }) => (
            <div key={name}>
              <label className="block text-sm font-medium mb-2" style={{ color: "#888" }}>{label}</label>
              <StyledInput register={form.register} name={name} />
              <p className="text-xs mt-1.5" style={{ color: "#444" }}>{hint}</p>
            </div>
          ))}
        </div>
 
        <div className="flex justify-end mt-3">
          <button
            type="submit"
            disabled={isPending}
            className="px-8 py-3 rounded-lg text-sm font-semibold text-white cursor-pointer"
            style={{ background: "#1e4fa8", border: "none", opacity: isPending ? 0.6 : 1 }}
            onMouseOver={(e) => (e.currentTarget.style.background = "#2a6fdb")}
            onMouseOut={(e) => (e.currentTarget.style.background = "#1e4fa8")}
          >
            {isPending ? "Saving…" : "Save Changes"}
          </button>
        </div>
      </div>
    </form>
  );
}
 
// ═══════════════════════════════════════════════════════════════════════════════
// STEP 2 — Security
// ═══════════════════════════════════════════════════════════════════════════════
function SecurityStep() {
  const form = useForm();
  const [saved, setSaved] = useState(false);
  const [twoFA, setTwoFA] = useState(false);
 
  const onSubmit = (data) => {
    if (data.new_password !== data.confirm_password) {
      form.setError("confirm_password", { message: "Passwords do not match" });
      return;
    }
    // TODO: call API
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
    form.reset();
  };
 
  return (
    <div className="px-12 py-10">
      <h2 className="text-xl font-semibold text-white mb-7">Security settings</h2>
 
      {/* Change password */}
      <div className="rounded-xl p-6 mb-6" style={{ background: "#222", border: "1px solid #2e2e2e" }}>
        <h3 className="text-sm font-semibold text-white mb-5">Change password</h3>
 
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <PasswordField
            label="Current password"
            name="current_password"
            register={form.register}
            hint="Enter your existing password."
          />
          <PasswordField
            label="New password"
            name="new_password"
            register={form.register}
            hint="At least 8 characters with a mix of letters, numbers & symbols."
          />
          <PasswordField
            label="Confirm new password"
            name="confirm_password"
            register={form.register}
          />
          {form.formState.errors.confirm_password && (
            <p className="text-xs mb-3" style={{ color: "#e74c3c" }}>
              {form.formState.errors.confirm_password.message}
            </p>
          )}
 
          <div className="flex items-center justify-between mt-2">
            {saved && <span className="text-xs" style={{ color: "#27ae60" }}>Password updated successfully!</span>}
            <div className="ml-auto">
              <button
                type="submit"
                className="px-8 py-3 rounded-lg text-sm font-semibold text-white cursor-pointer"
                style={{ background: "#1e4fa8", border: "none" }}
                onMouseOver={(e) => (e.currentTarget.style.background = "#2a6fdb")}
                onMouseOut={(e) => (e.currentTarget.style.background = "#1e4fa8")}
              >
                Update password
              </button>
            </div>
          </div>
        </form>
      </div>
 
      {/* 2FA */}
      <div className="rounded-xl p-6 mb-6" style={{ background: "#222", border: "1px solid #2e2e2e" }}>
        <div className="flex items-center justify-between mb-2">
          <div>
            <h3 className="text-sm font-semibold text-white">Two-factor authentication</h3>
            <p className="text-xs mt-1" style={{ color: "#555" }}>
              Add an extra layer of security to your account.
            </p>
          </div>
          {/* Toggle */}
          <button
            type="button"
            onClick={() => setTwoFA((v) => !v)}
            style={{
              width: 44,
              height: 24,
              borderRadius: 12,
              background: twoFA ? "#2a6fdb" : "#2e2e2e",
              border: "none",
              cursor: "pointer",
              position: "relative",
              transition: "background 0.2s",
              flexShrink: 0,
            }}
          >
            <span
              style={{
                position: "absolute",
                top: 3,
                left: twoFA ? 22 : 3,
                width: 18,
                height: 18,
                borderRadius: "50%",
                background: "#fff",
                transition: "left 0.2s",
              }}
            />
          </button>
        </div>
        {twoFA && (
          <p className="text-xs mt-3 px-3 py-2 rounded" style={{ background: "#1a3a6e", color: "#5b9cf6" }}>
            Two-factor authentication is enabled. You'll be asked for a code on each login.
          </p>
        )}
      </div>
 
      {/* Active sessions */}
      <div className="rounded-xl p-6" style={{ background: "#222", border: "1px solid #2e2e2e" }}>
        <h3 className="text-sm font-semibold text-white mb-4">Active sessions</h3>
        {[
          { device: "Chrome · Windows 11", location: "Tashkent, UZ", time: "Now", current: true },
          { device: "Safari · iPhone 15", location: "Tashkent, UZ", time: "2 hours ago", current: false },
        ].map((s, i) => (
          <div key={i} className="flex items-center justify-between py-3" style={{ borderTop: i > 0 ? "1px solid #2e2e2e" : undefined }}>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#2e2e2e" }}>
                <svg className="w-4 h-4" fill="none" stroke="#888" strokeWidth="1.5" viewBox="0 0 24 24">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                  <path d="M8 21h8M12 17v4" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-white">{s.device}</p>
                <p className="text-xs" style={{ color: "#555" }}>{s.location} · {s.time}</p>
              </div>
            </div>
            {s.current ? (
              <span className="text-xs px-2 py-1 rounded" style={{ background: "#0f3d1f", color: "#27ae60" }}>Current</span>
            ) : (
              <button type="button" className="text-xs cursor-pointer" style={{ background: "none", border: "none", color: "#c0392b" }}>
                Revoke
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
 
// ═══════════════════════════════════════════════════════════════════════════════
// STEP 3 — Make Payment
// ═══════════════════════════════════════════════════════════════════════════════
function PaymentStep() {
  const [cards, setCards] = useState([
    { id: 1, type: "visa", last4: "4242", expiry: "08/27", isDefault: true },
    { id: 2, type: "master", last4: "8812", expiry: "12/25", isDefault: false },
  ]);
  const [showAdd, setShowAdd] = useState(false);
  const form = useForm();
  const [focused, setFocused] = useState({});
 
  const setDefault = (id) => setCards((prev) => prev.map((c) => ({ ...c, isDefault: c.id === id })));
  const removeCard = (id) => setCards((prev) => prev.filter((c) => c.id !== id));
 
  const onAddCard = (data) => {
    setCards((prev) => [
      ...prev,
      { id: Date.now(), type: "visa", last4: data.card_number.slice(-4), expiry: data.expiry, isDefault: false },
    ]);
    setShowAdd(false);
    form.reset();
  };
 
  const inputStyle = (name) => ({
    background: "#242424",
    border: `1px solid ${focused[name] ? "#2a6fdb" : "#2e2e2e"}`,
    color: "#ddd",
    transition: "border-color 0.2s",
  });
 
  return (
    <div className="px-12 py-10">
      <h2 className="text-xl font-semibold text-white mb-7">Payment methods</h2>
 
      {/* Saved cards */}
      <div className="rounded-xl p-6 mb-6" style={{ background: "#222", border: "1px solid #2e2e2e" }}>
        <h3 className="text-sm font-semibold text-white mb-4">Saved cards</h3>
        {cards.length === 0 && (
          <p className="text-sm" style={{ color: "#555" }}>No saved cards yet.</p>
        )}
        {cards.map((c) => (
          <SavedCard
            key={c.id}
            {...c}
            onSetDefault={() => setDefault(c.id)}
            onRemove={() => removeCard(c.id)}
          />
        ))}
 
        {/* Add card button */}
        {!showAdd && (
          <button
            type="button"
            onClick={() => setShowAdd(true)}
            className="flex items-center gap-2 mt-2 text-sm cursor-pointer"
            style={{ background: "none", border: "none", color: "#2a6fdb" }}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="16" />
              <line x1="8" y1="12" x2="16" y2="12" />
            </svg>
            Add new card
          </button>
        )}
      </div>
 
      {/* Add card form */}
      {showAdd && (
        <div className="rounded-xl p-6 mb-6" style={{ background: "#222", border: "1px solid #2a6fdb" }}>
          <h3 className="text-sm font-semibold text-white mb-5">New card details</h3>
          <form onSubmit={form.handleSubmit(onAddCard)}>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2" style={{ color: "#888" }}>Cardholder name</label>
              <input
                type="text"
                placeholder="John Doe"
                {...form.register("cardholder_name", { required: true })}
                className="w-full px-4 py-3 rounded-lg text-sm outline-none"
                style={inputStyle("cardholder_name")}
                onFocus={() => setFocused((p) => ({ ...p, cardholder_name: true }))}
                onBlur={() => setFocused((p) => ({ ...p, cardholder_name: false }))}
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2" style={{ color: "#888" }}>Card number</label>
              <input
                type="text"
                placeholder="0000 0000 0000 0000"
                maxLength={19}
                {...form.register("card_number", { required: true })}
                className="w-full px-4 py-3 rounded-lg text-sm outline-none"
                style={inputStyle("card_number")}
                onFocus={() => setFocused((p) => ({ ...p, card_number: true }))}
                onBlur={() => setFocused((p) => ({ ...p, card_number: false }))}
              />
            </div>
            <div className="grid grid-cols-2 gap-4 mb-5">
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: "#888" }}>Expiry date</label>
                <input
                  type="text"
                  placeholder="MM/YY"
                  maxLength={5}
                  {...form.register("expiry", { required: true })}
                  className="w-full px-4 py-3 rounded-lg text-sm outline-none"
                  style={inputStyle("expiry")}
                  onFocus={() => setFocused((p) => ({ ...p, expiry: true }))}
                  onBlur={() => setFocused((p) => ({ ...p, expiry: false }))}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: "#888" }}>CVV</label>
                <input
                  type="password"
                  placeholder="•••"
                  maxLength={4}
                  {...form.register("cvv", { required: true })}
                  className="w-full px-4 py-3 rounded-lg text-sm outline-none"
                  style={inputStyle("cvv")}
                  onFocus={() => setFocused((p) => ({ ...p, cvv: true }))}
                  onBlur={() => setFocused((p) => ({ ...p, cvv: false }))}
                />
              </div>
            </div>
            <div className="flex gap-3 justify-end">
              <button
                type="button"
                onClick={() => setShowAdd(false)}
                className="px-6 py-3 rounded-lg text-sm font-semibold cursor-pointer"
                style={{ background: "#2e2e2e", border: "none", color: "#aaa" }}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-8 py-3 rounded-lg text-sm font-semibold text-white cursor-pointer"
                style={{ background: "#1e4fa8", border: "none" }}
                onMouseOver={(e) => (e.currentTarget.style.background = "#2a6fdb")}
                onMouseOut={(e) => (e.currentTarget.style.background = "#1e4fa8")}
              >
                Add card
              </button>
            </div>
          </form>
        </div>
      )}
 
      {/* Billing summary */}
      <div className="rounded-xl p-6" style={{ background: "#222", border: "1px solid #2e2e2e" }}>
        <h3 className="text-sm font-semibold text-white mb-4">Billing summary</h3>
        <div className="flex justify-between py-2" style={{ borderBottom: "1px solid #2e2e2e" }}>
          <span className="text-sm" style={{ color: "#888" }}>Current plan</span>
          <span className="text-sm text-white font-semibold">Pro · $19/mo</span>
        </div>
        <div className="flex justify-between py-2" style={{ borderBottom: "1px solid #2e2e2e" }}>
          <span className="text-sm" style={{ color: "#888" }}>Next billing date</span>
          <span className="text-sm text-white">May 29, 2025</span>
        </div>
        <div className="flex justify-between py-2">
          <span className="text-sm" style={{ color: "#888" }}>Default card</span>
          <span className="text-sm text-white">Visa •••• 4242</span>
        </div>
        <div className="flex justify-end mt-4">
          <button
            type="button"
            className="px-8 py-3 rounded-lg text-sm font-semibold text-white cursor-pointer"
            style={{ background: "#1e4fa8", border: "none" }}
            onMouseOver={(e) => (e.currentTarget.style.background = "#2a6fdb")}
            onMouseOut={(e) => (e.currentTarget.style.background = "#1e4fa8")}
          >
            Pay now
          </button>
        </div>
      </div>
    </div>
  );
}
 
// ═══════════════════════════════════════════════════════════════════════════════
// ROOT
// ═══════════════════════════════════════════════════════════════════════════════
export default function Profile() {
  const { user } = useUserStore();
  const { isPending, mutateAsync } = useUpdateProfile();
  const [imgUrl, setImgUrl] = useState(null);
  const [step, setStep] = useState(0);
 
  const form = useForm({
    defaultValues: {
      firstname: user?.firstname ?? "",
      lastname: user?.lastname ?? "",
      phone_number: user?.phone_number ?? "",
      email: user?.email ?? "",
    },
  });
 
  useEffect(() => {
    const file = form.getValues("file");
    if (file?.[0]) {
      const reader = new FileReader();
      reader.onloadend = () => setImgUrl(reader.result);
      reader.readAsDataURL(file[0]);
    }
  }, [form.watch("file")]);
 
  useEffect(() => {
    if (user) {
      form.setValue("firstname", user.firstname);
      form.setValue("lastname", user.lastname);
      form.setValue("phone_number", user.phone);
      form.setValue("email", user.email);
    }
  }, [user]);
 
  useEffect(() => {
    if (user?.avatar) setImgUrl(`http://localhost:3000${user.avatar}`);
  }, [user]);
 
  return (
    <div className="min-h-screen font-sans" style={{ background: "#191919" }}>
      <StepHeader currentStep={step} setStep={setStep} />
 
      {step === 0 && (
        <AccountStep
          user={user}
          form={form}
          imgUrl={imgUrl}
          setImgUrl={setImgUrl}
          isPending={isPending}
        />
      )}
      {step === 1 && <SecurityStep />}
      {step === 2 && <PaymentStep />}
    </div>
  );
}