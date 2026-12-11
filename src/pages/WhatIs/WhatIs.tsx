import React, { useEffect } from 'react';
import { useTitle } from '../../hooks';
import './WhatIs.scss';
import { asset } from '../../assets';

const WhatIs: React.FC = () => {
    const { updateTitle } = useTitle();
    const urlPrefix =
        asset('icons');
    useEffect(() => {
        updateTitle('Automatización de un banco de pruebas de un motor a combustión');
    }, [updateTitle]);
    return (
        <div className="slide">
            <div className="asks">
                <div className="ask">
                    <img className="icon" alt="ask-icon" src={`${urlPrefix}/ask-2.png`} />
                    Qué es un banco de pruebas genérico
                </div>
                <div className="ask">
                    Para qué sirve
                    <img className="icon" alt="ask-icon" src={`${urlPrefix}/ask-2.png`} />
                </div>
            </div>
            <hr />
        </div>
    );
};

export default WhatIs;
