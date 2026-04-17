import heroBannerImage from '../../assets/hero.png'
import googlePlayIcon from '../../assets/google-play-icon.svg'
import AppStoreIcon from '../../assets/appStoreIcon.svg'
import Image from 'next/image';


const Banner = () => {
    return (
        <div className='pt-20'>
            <div className="container mx-auto">
                <h2 className='text-[#001931] text-7xl font-extrabold text-center leading-[84px]'>We Build<br /> <span className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">Productive</span> Apps</h2>
                <p className='text-xl text-[#627382] w-full text-center mt-4'>At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting. <br />Our goal is to turn your ideas into digital experiences that truly make an impact.</p>
                <div className='w-full flex justify-center items-center mx-auto my-10'>
                    <button className='border-[1px] border-solid border-[#D2D2D2] px-[21px] py-[12px] rounded-[4px] mr-4 cursor-pointer active:scale-99 text-[#001931] text-[20px] font-semibold flex gap-1'><Image src={googlePlayIcon} alt="google Play Icon" />Google Play</button>
                    <button className='border-[1px] border-solid border-[#D2D2D2] px-[21px] py-[12px] rounded-[4px] cursor-pointer active:scale-99 text-[#001931] text-[20px] font-semibold flex gap-1'><Image src={AppStoreIcon} alt="google Play Icon" />App Store</button>
                </div>
                <Image className='mx-auto' src={heroBannerImage} alt="" />
            </div>
        </div>
    );
};

export default Banner;