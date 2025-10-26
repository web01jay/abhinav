'use client';

import { useRouter } from 'next/navigation';

const HomeDSA = () => {
    const router = useRouter();
    const handleClick = (pathName: string) => {
        router.push(pathName);
    };

    return (
        <div className="sm:items-start grid lg:grid-cols-3 md:grid-cols-1 flex-grow">
            <div className="banner-artiflex flex flex-col items-center justify-center p-10">
                <h1 className="lexend-900 text-5xl">D</h1>
                <div onClick={() => handleClick('/sde')}>
                    <p className="poiret-one-regular text-center text-lg mt-4 font-bold">
                        Explore my work as a Software Developer
                    </p>
                </div>
            </div>
            <div className="banner-artiflex flex flex-col items-center justify-center p-10">
                <h1 className="lexend-900 text-5xl">S</h1>
                <div onClick={() => handleClick('/stories')}>
                    <p className="poiret-one-regular text-center text-lg mt-4 font-bold">
                        Stories and thoughts on my blog
                    </p>
                </div>
            </div>
            <div className="banner-artiflex flex flex-col items-center justify-center p-10">
                <h1 className="lexend-900 text-5xl">A</h1>
                <div onClick={() => handleClick('/ai')}>
                    <p className="poiret-one-regular text-center text-lg mt-4 font-bold">
                        AI Work and Projects
                    </p>
                </div>
            </div>
        </div>
    )
}

export default HomeDSA