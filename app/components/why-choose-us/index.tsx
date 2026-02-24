import React from "react";

const WhyChooseUs: React.FC = () => {
  const features = [
    {
      icon: "images/vector.png",
      title: "Robust Security",
      description:
        "Curnance employs advanced state-of-the-art encryption protocols and advanced fraud detection systems to safeguard customer information.",
    },
    {
      icon: "images/vector-1.png",
      title: "Fast Transactions",
      description:
        "Curnance offers lightning-fast transaction processing. Curnance ensures that financial transactions are executed quickly and efficiently.",
    },
    {
      icon: "images/vector-2.png",
      title: "Data Privacy & Transparency",
      description:
        "Curnance upholds strict data privacy standards and ensures transparency in its operations.",
    },
    {
      icon: "images/vector-3.png",
      title: "Seamless User Experience",
      description:
        "Curnance aims to provide a seamless and intuitive user experience.",
    },
  ];

  return (
    <section className="py-12 md:py-16 max-md:px-7 max-md:max-w-full w-full max-w-[1182px]">
      <div className="mx-auto flex flex-row max-md:flex-col gap-7">
        {/* Header Section */}
        <div className="mb-10">
          <h2 className="text-2xl font-medium text-[#044BD9]">Why choose us?</h2>
          <p className="mt-2 text-md text-gray-600">
            At Curnance, we know that choosing the right partner is essential
            for your success. Our dedication to quality and customer
            satisfaction makes us the top choice for clients who value
            innovation and reliability.
          </p>
        </div>

        {/* Features Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-6 border border-[#D0D5DD] border-solid shadow-lg rounded-lg"
            >
              {/* Icon */}
              <div className="w-12 h-12 mb-6 flex items-center justify-center rounded-full bg-blue-100 text-blue-600 text-2xl">
                <img src={feature.icon} />
              </div>
              {/* Content */}
              <div className="ml-4">
                <h3 className="text-lg font-medium text-gray-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
