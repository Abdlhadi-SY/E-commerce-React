import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import {BrowserRouter} from 'react-router-dom';
import MenuContext from './Contexts/MenuContext';
import SearchContext from './Contexts/SearchContext';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <BrowserRouter>
        <MenuContext>
            <SearchContext>
                <App/>
            </SearchContext>
        </MenuContext>
    </BrowserRouter>
    );


reportWebVitals();
