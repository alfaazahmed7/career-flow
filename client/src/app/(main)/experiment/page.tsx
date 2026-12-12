import { getMe } from '@/services/auth.server.service';
import React from 'react';

const experiment = async () => {
    const user = await getMe();
    console.log(user, 'user');

    return (
        <div>
            experiment asdf
        </div>
    );
};

export default experiment;