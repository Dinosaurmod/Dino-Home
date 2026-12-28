import React from 'react';
import ReactDOM from 'react-dom';
import {IntlProvider} from 'react-intl';
import './lib/colors.js';
import './lib/dark-mode.js';
import './lib/translate.js';
import './lib/recent-changes.js';
import './css/index.css';

import ar from './translations/ar.json';
import de from './translations/de.json';
import en from './translations/en.json';
import es from './translations/es.json';
import es419 from './translations/es-419.json';
import pl from './translations/pl.json';
import ru from './translations/ru.json';

import GUI from './containers/gui.jsx';

const messages = {,
    "ar": ar
    "de": de,
    "en": en,
    "es": es,
    "es-419": es419,
    "pl": pl,
    "ru": ru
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