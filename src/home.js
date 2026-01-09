import './styles/home.css';
import { createElement } from './utility.js';

function createHomePage($page) {
    const $header = createElement('header', {text: 'Odin Restaurant', id: 'home-header'});
    const $introContainer = createElement('div', {id: 'intro-container'});
    const $intro = createElement('p', {text: 'Welcome to the best restaurant in town!', id: 'intro'});
    const $hoursContainer = createElement('div', {id: 'hours-container'});
    const $hours = createElement('p', {text: 'Open daily from 10am to 10pm', id: 'hours'});
    const $locationContainer = createElement('div', {id: 'location-container'});
    const $location = createElement('p', {text: '123 Main St, Anytown, USA', id: 'location'});

    $page.append($header, $introContainer, $hoursContainer, $locationContainer);
    $introContainer.append($intro);
    $hoursContainer.append($hours);
    $locationContainer.append($location);
}

export { createHomePage };