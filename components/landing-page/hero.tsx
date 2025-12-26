'use client';

import { redirect } from 'next/navigation';
import { LiquidButton } from '../animate-ui/primitives/buttons/liquid';
import BlurText from '../BlurText'
import { ProductCardOne } from '../product-card-01';
import { ProductCardTwo } from '../product-card-02';
import MainCard from "./main-card";

const Hero = () => {
    const productData = [
        {
            name: "Handmade Leather Purple Bag",
            category: "wearable",
            bio: "Turning insights into the impact with creative content.",
            followers: "2.5K",
            following: "522",
            profileImage:
                "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1742",
            isVerified: true,
            isFollowing: false,
            price: 180.0,
        }, 
        {
            name: "Handmade Leather Purple Bag",
            category: "wearable",
            bio: "Turning insights into the impact with creative content.",
            followers: "2.5K",
            following: "522",
            profileImage:
                "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1742",
            isVerified: true,
            isFollowing: false,
            price: 180.0,
        }, 
        {
            name: "Handmade Leather Purple Bag",
            category: "wearable",
            bio: "Turning insights into the impact with creative content.",
            followers: "2.5K",
            following: "522",
            profileImage:
                "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1742",
            isVerified: true,
            isFollowing: false,
            price: 180.0,
        }
    ];

  return (
    <div className='mx-auto w-[90vw] md:w-[80vw] h-[80vh] mt-8 flex flex-col md:flex-row-reverse gap-5 md:gap-14 bg-transparent'>

        <div className='flex flex-col'>
            {/* CTA */}
            <div className='mb-10'>
              <BlurText
                  text="Buy your loved ones a cute gift!"
                  delay={150}
                  animateBy="words"
                  direction="top"
                  className="text-[50px] mb-4 leading-[120%]" 
                  animationFrom={undefined} 
                  animationTo={undefined} 
                  onAnimationComplete={undefined}
                />
              <BlurText
                  text="Explore our wide range of keychains and all sorts of shenanigans!"
                  delay={150}
                  animateBy="words"
                  direction="top"
                  animationFrom={undefined} 
                  animationTo={undefined} 
                  onAnimationComplete={undefined}
                />
            </div>

            {/* products */}
            <div className='flex flex-col'>
                  <div className="flex justify-between w-full">
                      <BlurText
                          text="Checkout some of our items"
                          delay={150}
                          animateBy="words"
                          direction="top"
                          animationFrom={undefined}
                          animationTo={undefined}
                          onAnimationComplete={undefined}
                      />
                      <LiquidButton
                          className='cursor-pointer px-4 py-1 bg-transparent rounded-sm border hover:text-black whitespace-nowrap'
                          onClick={() => redirect('/products')}
                      >
                          See all
                      </LiquidButton>
                  </div>
                <div className='flex gap-6 mt-3 p-0 w-[90vw] md:w-[80vw] md:w-auto overflow-x-scroll md:overflow-hidden'>
                    {productData.map((product, index) => (
                        <div key={`${product.name}-${index}`}>
                            <ProductCardTwo productData={product} />
                        </div>
                    ))}
                </div>
            </div>
        </div>

        <MainCard />

    </div>
  )
}

export default Hero