import axios from 'axios';
import React, { useState } from 'react';

const HTTPRequests = () => {
    const [contacts, setContacts] = useState([]);
    const [error, setError] = useState('');
    const [newContact, setNewContact] = useState('');
    const [editContactId, setEditContactId] = useState(null);
    const [updatedContactName, setUpdatedContactName] = useState('');

    const handleGetContacts = () => {
        axios.get('https://jsonplaceholder.typicode.com/users')
            .then((res) => {
                console.log("Fetched contacts:", res.data);
                setContacts(res.data);
            })
            .catch((err) => {
                console.log("Error fetching contacts:", err);
                setError('Failed to fetch contacts.');
            });
    };

    
    const handleAddContact = () => {
        if (!newContact) {
            setError('Please enter a contact name.');
            return;
        }

        const contactData = { name: newContact };

        axios.post('https://jsonplaceholder.typicode.com/users', contactData)
            .then((res) => {
                console.log("Added contact:", res.data);
                setContacts([...contacts, res.data]);
                setNewContact('');
                setError('');
            })
            .catch((err) => {
                console.log("Error adding contact:", err);
                setError('Failed to add new contact.');
            });
    };
    
    const handleUpdateContact = (id) => {
        if (!updatedContactName) {
            setError('Please enter a new name for the contact.');
            return;
        }

        const updatedData = { name: updatedContactName };

        axios.put(`https://jsonplaceholder.typicode.com/users/${id}`, updatedData)
            .then((res) => {
                console.log("Updated contact:", res.data);
                setContacts(contacts.map(contact => (contact.id === id ? { ...contact, name: updatedContactName } : contact)));
                setUpdatedContactName('');
                setEditContactId(null); // Reset edit state
                setError('');
            })
            .catch((err) => {
                console.log("Error updating contact:", err);
                setError('Failed to update contact.');
            });
    };

    // Handle deleting a contact
    const handleDeleteContact = (id) => {
        axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`)
            .then(() => {
                console.log("Deleted contact with ID:", id);
                setContacts(contacts.filter(contact => contact.id !== id));
                setError('');
            })
            .catch((err) => {
                console.log("Error deleting contact:", err);
                setError('Failed to delete contact.');
            });
    };

    return (
        <div>
            <h1>Contact Manager</h1>
            <button onClick={handleGetContacts}>Fetch Contacts</button>
            <div>
                <input
                    type="text"
                    placeholder="Enter new contact name"
                    value={newContact}
                    onChange={(e) => setNewContact(e.target.value)}
                />
                <button onClick={handleAddContact}>Add Contact</button>
            </div>
            
            {editContactId && (
                <div>
                    <input
                        type="text"
                        placeholder="Update contact name"
                        value={updatedContactName}
                        onChange={(e) => setUpdatedContactName(e.target.value)}
                    />
                    <button onClick={() => handleUpdateContact(editContactId)}>Update Contact</button>
                    <button onClick={() => {setEditContactId(null); setUpdatedContactName('');}}>Cancel</button>
                </div>
            )}

            {error && <p style={{ color: 'red' }}>{error}</p>}
            
            <ul>
                {contacts.map((contact) => (
                    <li key={contact.id}>
                        {contact.name}
                        <button onClick={() => {setEditContactId(contact.id); setUpdatedContactName(contact.name);}}>Edit</button>
                        <button onClick={() => handleDeleteContact(contact.id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default HTTPRequests;