// =============================================================================
// exercices_js.js — Exercices de JavaScript moderne (TP1)
// Script autonome (node exercices_js.js), indépendant de l'API : rappels ES6
// utilisés partout ensuite (destructuring de req.body, arrow functions…).
// =============================================================================

// --- Données ---
const products = [
    { name: 'Keyboard', price: 45 },
    { name: 'Monitor', price: 320 },
    { name: 'Mouse', price: 25 }
];

// [NOTION: Destructuring] (TP1) Extrait des propriétés d'un objet dans des variables ; même syntaxe que const { title } = req.body.
const { name, price } = products[0];
console.log(name, price);

// [NOTION: Array.find] (TP1) Renvoie le PREMIER élément qui satisfait la condition (ou undefined).
const mouse = products.find(product => product.name === 'Mouse');
console.log(mouse.price);

// [NOTION: Array.filter] (TP1) Renvoie un NOUVEAU tableau avec tous les éléments qui satisfont la condition.
const cheapProducts = products.filter(product => product.price < 100);
console.log(cheapProducts);

// [NOTION: Arrow function] (TP1) Fonction fléchée à retour implicite : prix avec 10 % de remise.
const withDiscount = price => price * 0.9;
console.log(withDiscount(320));
