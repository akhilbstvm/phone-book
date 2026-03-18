const contactForm = document.getElementById('contactForm');
const contactIdInput = document.getElementById('contactId');
const nameInput = document.getElementById('nameInput');
const phoneInput = document.getElementById('phoneInput');
const contactList = document.getElementById('contactList');
const searchInput = document.getElementById('searchInput');
const submitBtn = document.getElementById('submitBtn');

let contacts = []; 


async function fetchContacts() {
    try {
        
        const response = await fetch('./data/contacts.json');
        
        
        if (!response.ok) {
            throw new Error('Could not fetch data. Status: ' + response.status);
        }
        
        contacts = await response.json();
        renderContacts(contacts);
    } catch (error) {
        console.error('Fetch Error:', error);
        alert('Failed to load initial contacts. Ensure you are running a local server.');
    }
}


function renderContacts(dataToRender) {
    contactList.innerHTML = ''; 
    dataToRender.forEach(contact => {
        const li = document.createElement('li');
        
        li.innerHTML = `
            <div class="contact-info">
                <span>${contact.name}</span> <br> 
                <small>${contact.phone}</small>
            </div>
            <div class="action-buttons">
                <button class="edit-btn" onclick="editContact(${contact.id})">Edit</button>
                <button class="delete-btn" onclick="deleteContact(${contact.id})">Delete</button>
            </div>
        `;
        
        contactList.appendChild(li);
    });
}


contactForm.addEventListener('submit', function(e) {
    e.preventDefault(); 

    
    if (nameInput.value.trim() === '' || phoneInput.value.trim() === '') {
        alert('Please fill in both Name and Phone fields.');
        return;
    }

    const idValue = contactIdInput.value;
    
    if (idValue === '') {
        
        const newContact = {
            id: Date.now(), 
            name: nameInput.value,
            phone: phoneInput.value
        };
        contacts.push(newContact);
    } else {
        
        const index = contacts.findIndex(c => c.id == idValue);
        if (index !== -1) {
            contacts[index].name = nameInput.value;
            contacts[index].phone = phoneInput.value;
        }
        
        submitBtn.textContent = 'Add Contact';
        contactIdInput.value = '';
    }

    contactForm.reset();
    renderContacts(contacts);
});


function deleteContact(id) {
    
    contacts = contacts.filter(contact => contact.id !== id);
    renderContacts(contacts);
}


function editContact(id) {
    const contact = contacts.find(c => c.id === id);
    if (contact) {
        nameInput.value = contact.name;
        phoneInput.value = contact.phone;
        contactIdInput.value = contact.id;
        submitBtn.textContent = 'Update Contact';
    }
}


searchInput.addEventListener('input', function(e) {
    const searchTerm = e.target.value.toLowerCase();
    
    const filteredContacts = contacts.filter(contact => {
        return contact.name.toLowerCase().includes(searchTerm) || 
               contact.phone.includes(searchTerm);
    });
    
    renderContacts(filteredContacts);
});

fetchContacts();