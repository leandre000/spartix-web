import { FC } from 'react';
import LargeHeading from '../ui/LargeHeading';
import Paragraph from '../Paragraph';
import GetAppBtn from './GetAppBtn';
import { Icons } from '../Icons';
import Image from 'next/image';
import { bannerCreep } from '@/assets/images';

interface BannerProps { }

const Banner: FC<BannerProps> = ({ }) => {
  return (
    <div className="relative flex w-full flex-col md:flex-row overflow-hidden min-h-screen">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-secondary-50 to-accent-50 -z-10" />
      <div className="absolute inset-0 bg-mesh-gradient opacity-30 -z-10" />

      {/* Left Content Section */}
      <div className="flex w-full flex-col items-center justify-center px-6 md:px-10 py-20 md:w-1/2 md:items-start lg:w-2/5 lg:items-center lg:p-5 lg:py-32">
        <div className="max-w-2xl space-y-6 animate-fade-up">
          <LargeHeading
            size={'sm'}
            className="text-center md:text-start leading-tight"
          >
            <span className="text-gradient font-extrabold">Provide</span> a Safe and comfortable place for your
            child
          </LargeHeading>

          <h2 className="text-lg md:text-xl font-semibold text-gray-700">
            Place your order right now
          </h2>

          <button className="group relative mt-6 w-fit rounded-xl bg-gradient-primary px-8 py-3 text-white font-semibold shadow-glow transition-all duration-300 hover:scale-105 hover:shadow-glow-lg">
            <span className="relative z-10">Order now</span>
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary-600 to-secondary-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>

          {/* Mobile App Download Section */}
          <div className="lg:hidden space-y-4 pt-6">
            <Paragraph size={'large'} className="text-gray-600">
              Download app || available on
            </Paragraph>
            <div className="flex flex-wrap items-center gap-4">
              <GetAppBtn
                className="bg-gray-900 text-white hover:bg-gray-800 transition-all duration-300 hover:scale-105"
                Icon={Icons.playstore}
                desc="GET IT ON"
                app="Google play"
              />
              <GetAppBtn
                className="bg-gray-900 text-white hover:bg-gray-800 transition-all duration-300 hover:scale-105"
                Icon={Icons.apple}
                desc="Download on the"
                app="App Store"
              />
              <a href="/spartan.apk">
                <GetAppBtn
                  className="bg-gray-900 text-white hover:bg-gray-800 transition-all duration-300 hover:scale-105"
                  Icon={Icons.downIcon}
                  desc="Download"
                  app="Download here"
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Right Content Section */}
      <div className="relative order-first flex w-full flex-col space-y-8 pt-10 md:order-last md:w-1/2 lg:w-3/5 lg:px-20 lg:py-32">
        {/* Glassmorphism Card */}
        <div className="hidden lg:block glass backdrop-blur-xl bg-gradient-to-br from-primary-500/10 to-secondary-500/10 rounded-3xl p-12 shadow-glass animate-fade-in">
          <LargeHeading className="font-extrabold text-gray-900 mb-6">
            AI-Powered Child Sleep Safety System
          </LargeHeading>

          <Paragraph size={'large'} className="text-gray-700 leading-relaxed">
            Provide parents with a reliable, technologically advanced solution that addresses multiple
            risk factors associated with SIDS, offers peace of mind, and supports better sleep for
            both children and parents.
          </Paragraph>

          <Paragraph size={'large'} className="mt-8 text-gray-600 font-semibold">
            Available on
          </Paragraph>

          <div className="mt-6 flex items-center gap-4 flex-wrap">
            <GetAppBtn
              Icon={Icons.playstore}
              desc="GET IT ON"
              app="Google play"
              className="hover:scale-105 transition-transform duration-300"
            />
            <GetAppBtn
              Icon={Icons.apple}
              desc="Download on the"
              app="App Store"
              className="hover:scale-105 transition-transform duration-300"
            />
            <a href="/spartan.apk">
              <GetAppBtn
                Icon={Icons.downIcon}
                desc="Download"
                app="Download here"
                className="hover:scale-105 transition-transform duration-300"
              />
            </a>
          </div>
        </div>

        {/* Decorative Lines */}
        <div className="absolute -bottom-12 right-10 hidden lg:block opacity-20">
          <Icons.bannerLines />
        </div>

        {/* Baby Image with Float Animation */}
        <div className="self-center px-10 sm:px-0 lg:absolute lg:-bottom-24 lg:-left-48 animate-float">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary-500/20 to-secondary-500/20 rounded-full blur-3xl" />
            <Image
              src={bannerCreep}
              alt="baby creep"
              width={400}
              quality={100}
              height={400}
              className="relative z-10 drop-shadow-2xl"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
