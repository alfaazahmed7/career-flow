import { getMe } from '@/services/auth/auth.server.service';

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