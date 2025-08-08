let phoneBooks = [];
function addContact(name, phone, email) {
    const contact = {
        name: name,
        phone: phone,
        email: email
    };
    phoneBooks.push(contact);
}

function displayContact() {
    console.log("===== DANH BẠ =====");
    if (phoneBooks.length === 0) {
        console.log("Danh bạ trống.");
    } else {
        for (let contact of phoneBooks) {
            console.log(`Tên: ${contact.name}`);
            console.log(`Số điện thoại: ${contact.phone}`);
            console.log(`Email: ${contact.email}`);
            console.log("-------------------");
        }
    }
}

addContact("Minh", "0123456789", "minh@example.com");
addContact("Lan", "0987654321", "lan@example.com");
displayContact();
