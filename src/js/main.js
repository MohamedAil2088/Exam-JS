
import { Sidebar } from './Sidebar.js';
import { Navigation } from './Navigation.js';
import { MealSection } from './MealSection.js';
import { MealDetails } from './MealDetails.js';
import { FoodSeaction } from './FoodSeaction.js';
import { ProductsSection } from './ProductsSection.js';
export const loadingScreen = document.getElementById('app-loading-overlay');
const header = document.getElementById('header');
const headerH1 = header.querySelector('div').querySelector('h1');
const headerP = header.querySelector('div').querySelector('p');
export const sidebar = new Sidebar();
export const sectionsNavigation = new Navigation();

export const mealSection = new MealSection();
export const mealDetails = new MealDetails();
const productsSection = new ProductsSection();
export const foodLogSection = new FoodSeaction();
export function showCurrentSection(section) {
    if (section === 'home') {
        headerH1.textContent = 'Meals & Recipes';
        headerP.textContent = 'Discover delicious and nutritious recipes tailored for you';
        mealSection.showSection();
        if (mealDetails) {
            mealDetails.hideSection();
        }
        productsSection.hideSection();
        foodLogSection.hideSection();

    }
    else if (section === 'products') {
        headerH1.textContent = 'Product Scanner';
        headerP.textContent = 'Search packaged foods by name or barcode';
        if (mealDetails) {
            mealDetails.hideSection();
        }
        mealSection.hideSection();
        productsSection.showSection();
        foodLogSection.hideSection();
    }
    else if (section === 'foodlog') {
        headerH1.textContent = 'Food Log';
        headerP.textContent = 'Track your daily nutrition and food intake';
        if (mealDetails) {
            mealDetails.hideSection();
        }
        mealSection.hideSection();
        productsSection.hideSection();
        foodLogSection.showSection();
    }


}
window.addEventListener('DOMContentLoaded', () => {
    if (sectionsNavigation.lastSection) {
        sectionsNavigation.setActiveSection(sectionsNavigation.lastSection);
    }
    else {
        sectionsNavigation.setActiveSection('home');
    }
});


