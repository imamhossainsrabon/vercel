import Link from 'next/link';
import React from 'react';

const NotFoundPage = () => {
    return (
        <div>
            <h2 className='text-4xl font-bold text-center text-white'>Not Found Page</h2>
            <Link href={'/'}><button className='btn btn-primary'>Go To Home</button></Link>
        </div>
    );
};

export default NotFoundPage;