import React, { useEffect } from 'react';
import { asset } from '../../assets';
import { useTitle } from '../../hooks';
import './Video.scss';

const Video: React.FC = () => {
    const { updateTitle } = useTitle();
    useEffect(() => {
        updateTitle(' ');
    }, [updateTitle]);
    return (
        <div className="video">
            <video src={`${asset('videos')}/calibration.mp4`} autoPlay muted playsInline loop />
        </div>
    );
};

export default Video;
