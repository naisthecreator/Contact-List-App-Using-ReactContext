import { useState } from "react";
import { Link } from "react-router-dom";
import { useContacts } from "../store/ContactContext.jsx";
import ContactCard from "../components/ContactCard.jsx";
import ConfirmModal from "../components/ConfirmModal.jsx";

export default function Contact() {
  const { contacts, loading, error, deleteContact } = useContacts();
  const [pending, setPending] = useState(null);

  const confirmDelete = async () => {
    const target = pending;
    setPending(null);
    if (target) await deleteContact(target.id);
  };

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="h3 mb-0">Contacts</h1>
        <Link to="/add" className="btn btn-success">
          <i className="fa-solid fa-plus me-2"></i>Add new contact
        </Link>
      </div>

      {loading && <p className="text-muted">Loading contacts…</p>}

      {error && <div className="alert alert-danger">{error}</div>}

      {!loading && !error && contacts.length === 0 && (
        <div className="text-center text-muted py-5">
          <p className="mb-0">No contacts yet. Add your first one!</p>
        </div>
      )}

      {contacts.map((contact) => (
        <ContactCard key={contact.id} contact={contact} onDelete={setPending} />
      ))}

      <ConfirmModal
        show={pending !== null}
        title="Delete contact"
        message={`Are you sure you want to delete ${pending?.name}? This action cannot be undone.`}
        onConfirm={confirmDelete}
        onCancel={() => setPending(null)}
      />
    </div>
  );
}
