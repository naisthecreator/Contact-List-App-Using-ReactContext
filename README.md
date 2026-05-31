# Contact List App (React + Context API)

A small contact manager built with React and the Context API. It performs full
CRUD against the [4Geeks Contact List API](https://playground.4geeks.com/contact/docs):
create, read, update and delete contacts, with a confirmation modal before
deleting.

## Stack

- React 18 + Vite
- React Router for navigation
- Context API (`useReducer`) for global state and API calls
- Bootstrap 5 + Font Awesome for styling

## Structure

```
src/
  components/
    ContactCard.jsx     Displays a single contact
    ConfirmModal.jsx    Reusable confirmation dialog
  views/
    Contact.jsx         Lists all contacts
    AddContact.jsx      Form to create or edit a contact
  store/
    ContactContext.jsx  Context provider with CRUD logic
  App.jsx               Routes
  main.jsx              Entry point
```

## Getting started

```bash
npm install
npm run dev
```

Then open the URL printed in the terminal.

All contacts are stored under a single agenda (slug `my-contact-list`), which is
created automatically on first load. To use your own agenda, change `AGENDA_SLUG`
in `src/store/ContactContext.jsx`.
