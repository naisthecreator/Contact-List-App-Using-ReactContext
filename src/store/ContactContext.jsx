import { createContext, useContext, useReducer, useEffect, useCallback } from "react";

// All contacts live under a single agenda identified by this slug.
const API_BASE = "https://playground.4geeks.com/contact";
const AGENDA_SLUG = "my-contact-list";

const initialState = {
  contacts: [],
  loading: false,
  error: null,
};

function reducer(state, action) {
  switch (action.type) {
    case "loading":
      return { ...state, loading: true, error: null };
    case "set_contacts":
      return { ...state, loading: false, contacts: action.payload };
    case "error":
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
}

const ContactContext = createContext(null);

export function ContactProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Make sure the agenda exists, then return the current list of contacts.
  const loadContacts = useCallback(async () => {
    dispatch({ type: "loading" });
    try {
      let res = await fetch(`${API_BASE}/agendas/${AGENDA_SLUG}/contacts`);

      // If the agenda has never been created, create it and retry once.
      if (res.status === 404) {
        await fetch(`${API_BASE}/agendas/${AGENDA_SLUG}`, { method: "POST" });
        res = await fetch(`${API_BASE}/agendas/${AGENDA_SLUG}/contacts`);
      }

      if (!res.ok) throw new Error("Could not load contacts.");

      const data = await res.json();
      dispatch({ type: "set_contacts", payload: data.contacts ?? [] });
    } catch (err) {
      dispatch({ type: "error", payload: err.message });
    }
  }, []);

  const createContact = useCallback(
    async (contact) => {
      const res = await fetch(`${API_BASE}/agendas/${AGENDA_SLUG}/contacts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contact),
      });
      if (!res.ok) throw new Error("Could not create contact.");
      await loadContacts();
    },
    [loadContacts]
  );

  const updateContact = useCallback(
    async (id, contact) => {
      const res = await fetch(
        `${API_BASE}/agendas/${AGENDA_SLUG}/contacts/${id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(contact),
        }
      );
      if (!res.ok) throw new Error("Could not update contact.");
      await loadContacts();
    },
    [loadContacts]
  );

  const deleteContact = useCallback(
    async (id) => {
      const res = await fetch(
        `${API_BASE}/agendas/${AGENDA_SLUG}/contacts/${id}`,
        { method: "DELETE" }
      );
      if (!res.ok) throw new Error("Could not delete contact.");
      await loadContacts();
    },
    [loadContacts]
  );

  useEffect(() => {
    loadContacts();
  }, [loadContacts]);

  const value = {
    ...state,
    loadContacts,
    createContact,
    updateContact,
    deleteContact,
  };

  return (
    <ContactContext.Provider value={value}>{children}</ContactContext.Provider>
  );
}

export function useContacts() {
  const context = useContext(ContactContext);
  if (!context) {
    throw new Error("useContacts must be used within a ContactProvider.");
  }
  return context;
}
