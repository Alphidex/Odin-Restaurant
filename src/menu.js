import './styles/menu.css';
import balognese from '../images/bolognese.jpg';
import margherita from '../images/margherita.jpg';
import lemonade from '../images/lemonade.jpg';
import icedCoffee from '../images/iced-coffee.jpg';
import { createElement } from './utility.js';

function createItem(name, description, price, image) {
    const $item = createElement('div', {class: 'food-item'});
    const $itemName = createElement('h3', {text: name, class: 'food-item-name'});
    const $itemDescription = createElement('p', {text: description, class: 'food-item-description'});
    const $itemPrice = createElement('p', {text: price, class: 'food-item-price'});
    const $itemImage = createElement('img', {class: 'food-item-image', src: image});

    $item.append($itemName, $itemDescription, $itemPrice, $itemImage);
    return $item;
}

function createMenuPage($page) {
    const $header = createElement('header', {text: 'Menu', id: 'menu-header'});
    const $foodHeader = createElement('h2', {text: 'Food', id: 'food-header'});
    const foodItem = createItem(
        'Spaghetti Bolognese',
        'Classic Italian pasta dish with rich meat sauce.',
        '$12.99',
        balognese
    );

    const foodItem2 = createItem(
        'Margherita Pizza',
        'Tomato, fresh mozzarella, basil, and extra-virgin olive oil.',
        '$10.99',
        margherita
    );

    const $drinksHeader = createElement('h2', {text: 'Drinks', id: 'drinks-header'});
    const drinkItem1 = createItem(
        'Fresh Lemonade',
        'House-made lemonade with a hint of mint.',
        '$3.99',
        lemonade
    );

    const drinkItem2 = createItem(
        'Iced Coffee',
        'Chilled brewed coffee served over ice.',
        '$2.99',
        icedCoffee
    );

    $page.append(
        $header,
        $foodHeader,
        foodItem,
        foodItem2,
        $drinksHeader,
        drinkItem1,
        drinkItem2
    );
}

export { createMenuPage };