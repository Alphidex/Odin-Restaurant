import './styles/main.css';

import { createElement } from './utility.js';
import { createHomePage } from './home.js';
import { createMenuPage } from './menu.js';
import { createContactPage } from './contact.js';

const $app = document.querySelector('#app');
const $page = createElement('div', {id: 'page'});
const $buttons = createElement('div', {id: 'buttons'});
const $homeButton = createElement('button', {text: 'Home', id: 'home-button'});
const $menuButton = createElement('button', {text: 'Menu', id: 'menu-button'});
const $contactButton = createElement('button', {text: 'Contact', id: 'contact-button'});
const $footer = createElement('footer', {text: '© Odin Restaurant - Attribution to Copilot for Styling', id: 'footer'});
$app.append($buttons, $page, $footer);
$buttons.append($homeButton, $menuButton, $contactButton);


function renderHome() {
	$page.innerHTML = '';
	createHomePage($page);
} renderHome();

function renderMenu() { 
	$page.innerHTML = '';
	createMenuPage($page);
}

function renderContact() { 
	$page.innerHTML = '';
	createContactPage($page);
}

$homeButton.addEventListener('click', renderHome);
$menuButton.addEventListener('click', renderMenu);
$contactButton.addEventListener('click', renderContact);
