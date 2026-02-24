import Link from "next/link";
import React from "react";

const AppDownload = () => {
  return (
    <section className="w-full bg-blue-900 px-8 pt-10">
      <div className="flex w-full max-w-[1181px] mx-auto flex-col-reverse md:flex-row items-center justify-between">
        {/* Left Section */}
        <div className="md:max-w-lg text-center md:text-left max-md:pt-4">
          <h1 className="text-4xl font-semibold text-white leading-tight">
            Download the app now to <br /> elevate your experience
          </h1>
          <p className="mt-6 text-md text-zinc-200">
            Unlock exclusive features, get real-time notifications, and manage
            your finances seamlessly on the go.
          </p>
          <div className="flex justify-center md:justify-start gap-4 mt-8 pb-16">
            {/* App Store Button */}
            <Link
              href="https://apps.apple.com/dz/app/curnance/id6476458034"
              className="flex items-center h-[69px] px-4 py-2 bg-black text-white rounded-lg hover:opacity-90 transition"
              target="_blank"
            >
              <img src="/images/apple.png" alt="Download on the App Store" />
            </Link>
            {/* Google Play Button */}
            <Link
              href="https://play.google.com/store/apps/details?id=com.curnance.first&hl=en_ZA"
              className="flex h-[69px] items-center px-4 py-2 bg-black text-white rounded-lg hover:opacity-90 transition"
              target="_blank"
            >
              <img src="/images/google.png" alt="Get it on Google Play" />
            </Link>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex justify-center md:justify-end">
          <img
            src="/images/app-download.png"
            alt="Mobile App Mockup"
            className="w-[300px] md:w-[400px]"
          />
        </div>
      </div>
    </section>
  );
};

export default AppDownload;
