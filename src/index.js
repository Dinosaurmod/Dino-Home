import React from 'react';
import ReactDOM from 'react-dom';
import {IntlProvider} from 'react-intl';
import './lib/colors.js';
import './lib/dark-mode.js';
import './lib/translate.js';
import './lib/recent-changes.js';
import './css/index.css';

import de from './translations/de.json';
import en from './translations/en.json';
import es from './translations/es.json';
import es419 from './translations/es-419.json';
import pl from './translations/pl.json';

import GUI from './containers/gui.jsx';

const messages = {
    "de": de,
    "en": en,
    "es": es,
    "es-419": es419,
    "pl": pl
};

const chosenLocale = localStorage.getItem('chosenLocale') || 'en';
const root = document.getElementById('root');
const locale = messages[chosenLocale] ? chosenLocale : 'en';

const renderApp = (selectedLocale) => {
    const supportedLocale = messages[selectedLocale] ? selectedLocale : 'en';
    document.documentElement.lang = supportedLocale;

    ReactDOM.render(
        <IntlProvider key={supportedLocale} locale={supportedLocale} messages={messages[supportedLocale]}>
            <GUI />
        </IntlProvider>,
        root
    );
};

renderApp(locale);

window.addEventListener('dino-locale-change', (event) => {
    const selectedLocale = event.detail && event.detail.locale;
    if (!messages[selectedLocale]) return;

    localStorage.setItem('chosenLocale', selectedLocale);
    renderApp(selectedLocale);
});