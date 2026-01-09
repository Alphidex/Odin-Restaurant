import './styles/contact.css';
import { createElement } from "./utility.js";

function createContactPage($page) {
    const $header = createElement('header', { text: 'Contact Us', id: 'contact-header' });
    const $contactInfo = createElement('div', { class: 'contact-info' });
    const $phone = createElement('p', { text: 'Phone: (123) 456-7890', class: 'contact-item' });
    const $email = createElement('p', { text: 'Email: contact@restaurant.com', class: 'contact-item' });
    const $address = createElement('p', { text: 'Address: 123 Food St, Flavor Town, FT 45678', class: 'contact-item' });

    $page.append($header, $contactInfo);
    $contactInfo.append($phone, $email, $address);
}

export { createContactPage };