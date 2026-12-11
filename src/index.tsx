import React from 'react';
import ReactDOM from 'react-dom';
import { HashRouter } from 'react-router-dom';
import App from './App';
import { SocketProvider } from './context/Socket';
import { TitleProvider } from './context/Title';
import './index.css';

ReactDOM.render(
    <HashRouter>
        <SocketProvider>
            <TitleProvider>
                <App />
            </TitleProvider>
        </SocketProvider>
    </HashRouter>,
    document.getElementById('root'),
);
