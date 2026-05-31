import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useContacts } from "../store/ContactContext.jsx";

const EMPTY = { name: "", email: "", phone: "", address: "" };

export default function AddContact() {
  const { contacts, createContact, updateContact } = useContacts();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get("id");
  const isEditing = editId !== null;

  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  // When editing, pre-fill the form from the contact already in context.
  useEffect(() => {
    if (!isEditing) return;
    const existing = contacts.find((c) => String(c.id) === String(editId));
    if (existing) {
      setForm({
        name: existing.name ?? "",
        email: existing.email ?? "",
        phone: existing.phone ?? "",
        address: existing.address ?? "",
      });
    }
  }, [isEditing, editId, contacts]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError(null);
    try {
      if (isEditing) {
        await updateContact(editId, form);
      } else {
        await createContact(form);
      }
      navigate("/");
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  };

  return (
    <div className="container py-4">
      <h1 className="h3 mb-4 text-center">
        {isEditing ? "Edit contact" : "Add a new contact"}
      </h1>

      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          {error && <div className="alert alert-danger">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                className="form-control"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className="form-control"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label htmlFor="phone" className="form-label">
                Phone
              </label>
              <input
                id="phone"
                name="phone"
                type="text"
                className="form-control"
                placeholder="Phone"
                value={form.phone}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label htmlFor="address" className="form-label">
                Address
              </label>
              <input
                id="address"
                name="address"
                type="text"
                className="form-control"
                placeholder="Address"
                value={form.address}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn btn-primary w-100" disabled={saving}>
              {saving ? "Saving…" : "Save"}
            </button>

            <button
              type="button"
              className="btn btn-link w-100 mt-2"
              onClick={() => navigate("/")}
            >
              Back to contacts
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
