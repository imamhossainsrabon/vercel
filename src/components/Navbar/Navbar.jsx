
import logoImg from '@/assets/logo.png'
import Image from 'next/image';
import { FaGithub } from 'react-icons/fa';
import MyLink from './MyLink';

const Navbar = () => {
    const navItems = [
        {path: '/',text: 'Home',},
        {path: '/apps',text: 'Apps',},
        {path: '/installation',text: 'Installation',},
        {path: '/dashboard',text: 'Dashboard',},
    ]
    return (
        <nav className='py-5 shadow'>
            <div className='w-full max-w-[1400px] mx-auto flex justify-between items-center'>
                <Image src={logoImg} className='w-[60px]' alt="Logo" />
            <ul className='flex gap-4'>                

                {navItems.map((item,index)=> <MyLink key={index} href={item.path} text={item.text}></MyLink>)}
            </ul>
            <div>
                <button className='btn bg-purple-500'><FaGithub />  Contribute</button>
            </div>
            </div>
        </nav>
    );
};

export default Navbar;