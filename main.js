const translations = {
    en: {
        title: "Welcome to the site!",
        description: "This is a simple translator example."
    },
    ru: {
        title: "Добро пожаловать на сайт!",
        description: "Это пример простого переводчика."
    }
};

const languageSelect = document.getElementById('languageSelect');
const title = document.getElementById('title');
const description = document.getElementById('description');

languageSelect.addEventListener('change', function () {
    const lang = languageSelect.value;
    title.textContent = translations[lang].title;
    description.textContent = translations[lang].description;
});