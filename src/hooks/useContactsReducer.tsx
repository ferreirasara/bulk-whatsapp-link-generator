import { useReducer } from 'react';

interface Contact {
  name?: string;
  phone: string;
}

export interface ContactsState {
  message: string;
  contacts: Contact[];
}

type SET_MESSAGE = { type: 'set-message'; payload: string };
type ADD_CONTACT = { type: 'add-contact' };
type REMOVE_CONTACT = { type: 'remove-contact', payload: number };
type EDIT_CONTACT = { type: 'edit-contact', payload: { contact: Contact, index: number } };
type ContactsAction = SET_MESSAGE | ADD_CONTACT | REMOVE_CONTACT | EDIT_CONTACT;

const contactsReducer = (state: ContactsState, action: ContactsAction): ContactsState => {
  switch (action.type) {
    case 'set-message':
      return { ...state, message: action.payload };
    case 'add-contact':
      return { ...state, contacts: [...state.contacts, { phone: '', name: '' }] };
    case 'remove-contact':
      if (state.contacts.length > 1)
        return { ...state, contacts: state.contacts.filter((_, i) => i !== action.payload) };
      else
        return state;
    case 'edit-contact':
      return { ...state, contacts: [...state.contacts.slice(0, action.payload.index), action.payload.contact, ...state.contacts.slice(action.payload.index + 1)] };
    default:
      return state;
  }
}

const useContactsReducer = () => {
  const reducer = useReducer(contactsReducer, { message: '', contacts: [{ name: '', phone: '' }] });
  return reducer;
}

export default useContactsReducer;
