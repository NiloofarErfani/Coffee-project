import React from 'react';
import WhyImg1 from "../assets/img/why-1.png"
import WhyImg2 from "../assets/img/why-2.png"
import WhyImg3 from "../assets/img/why-3.png"
import WhyImg4 from "../assets/img/why-4.png"
import coffeeBlast from "../assets/img/coffee_blast-2.png"



const WhyUs = () => {
    return (
        <div className='relative' >
                <div>
                    <img src={coffeeBlast} className='absolute top-[-100px] w-[30vh] lg:w-[50vh]' />
                </div>

            <div className='my-20 p-5 max-w-6xl mx-auto' >

                    <div className='text-center p-4' >
                        <h2 className='text-4xl text-amber-950' >Why Lotus CoffeeShope</h2>
                        <p className='text-sm text-gray-600' > Make your day with Cafe Corner!</p>
                    </div>
                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6' >
                            <div className='bg-[#FFF9F1] flex flex-col justify-center items-center px-2 py-4 mx-2 my-4 rounded-md border border-amber-500' >
                                <img src={WhyImg1} />
                                <h4 className='text-2xl text-amber-900' >Royal coffees</h4>
                                <p className='text-gray-700 text-sm' >With golden seeds</p>
                            </div>
                            <div className='bg-[#FFF9F1] flex flex-col justify-center items-center px-2 py-4 mx-2 my-4 rounded-md border border-amber-500' >
                                <img src={WhyImg2} />
                                <h4 className='text-2xl text-amber-900' >Perfect quality </h4>
                                <p className='text-gray-700 text-sm'>We provide the best quality </p>
                            </div>
                            <div className='bg-[#FFF9F1] flex flex-col justify-center items-center px-2 py-4 mx-2 my-4 rounded-md border border-amber-500' >
                                <img src={WhyImg3} />
                                <h4 className='text-2xl text-amber-900' >Amazing!! </h4>
                                <p className='text-gray-700 text-sm' >Experience an amazing coffee</p>
                            </div>
                            <div className='bg-[#FFF9F1] flex flex-col justify-center items-center px-2 py-4 mx-2 my-4 rounded-md border border-amber-500' >
                                <img src={WhyImg4} />
                                <h4 className='text-2xl text-amber-900 my-2' >Reasonable price </h4>
                                <p className='text-gray-700 text-sm my-4' >The best coffee at the lowest price!</p>
                            </div>
                            
                    </div>
                    <div className='text-center p-4 my-8' >
                    <p className='text-gray-700 text-sm my-2' >The best ideas start with the best coffees</p>
                        <h4 className='text-3xl text-amber-950 my-2' > Start today</h4>
                    
                        <button  className='mx-2 bg-cream px-4 py-2 rounded-3xl text-gray-950  shadow-sm shadow-cream border-none my-8' >
                             Join us
                    </button>
                    </div>
            </div>
        </div>
    );
}

export default WhyUs;
