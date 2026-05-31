import { useNavigate } from "react-router-dom";

export default function ContactCard({ contact, onDelete }) {
  const navigate = useNavigate();

  return (
    <div className="card mb-3 shadow-sm">
      <div className="card-body">
        <div className="row align-items-center g-3">
          <div className="col-auto">
            <img
              src={`https://i.pravatar.cc/120?u=${contact.id}`}
              alt={contact.name}
              className="rounded-circle"
              width="96"
              height="96"
            />
          </div>

          <div className="col">
            <h5 className="card-title mb-2">{contact.name}</h5>
            <ul className="list-unstyled text-muted mb-0 small">
              <li>
                <i className="fa-solid fa-location-dot fa-fw me-2"></i>
                {contact.address || "—"}
              </li>
              <li>
                <i className="fa-solid fa-phone fa-fw me-2"></i>
                {contact.phone || "—"}
              </li>
              <li>
                <i className="fa-solid fa-envelope fa-fw me-2"></i>
                {contact.email || "—"}
              </li>
            </ul>
          </div>

          <div className="col-auto">
            <button
              className="btn btn-outline-secondary me-2"
              aria-label="Edit contact"
              onClick={() => navigate(`/add?id=${contact.id}`)}
            >
              <i className="fa-solid fa-pencil"></i>
            </button>
            <button
              className="btn btn-outline-danger"
              aria-label="Delete contact"
              onClick={() => onDelete(contact)}
            >
              <i className="fa-solid fa-trash"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
