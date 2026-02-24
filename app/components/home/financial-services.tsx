import { ServiceCard } from "./service-card";

export const FinancialServices = () => {
  const services = [
    {
      number: '1',
      title: 'Seamless Money Transfer',
      description: 'Transfer money quickly and securely with ease. Enjoy seamless transactions wherever you are.',
      imageSrc: '/images/money-transfer.png',
      imageAlt: 'Person using mobile banking app'
    },
    {
      number: '2',
      title: 'Debit Card',
      description: 'Effortlessly manage your finances with our debit card—shop online, withdraw cash, and make purchases with ease',
      imageSrc: '/images/money-transfer.png',
      imageAlt: 'Person holding debit card'
    },
    {
      number: '3',
      title: 'Fundlyf',
      description: 'Effortlessly manage tuition, cover medical bills, and access ATMs globally—no matter where your journey takes you.',
      imageSrc: '/images/money-transfer.png',
      imageAlt: 'Person using ATM'
    },
    {
      number: '4',
      title: 'Credit Services',
      description: 'Get access to credits or loans from Curnance or fellow Curnancers with just a few clicks',
      imageSrc: '/images/money-transfer.png',
      imageAlt: 'Hands exchanging money'
    }
  ];

  return (
    <section className="px-4 py-8 md:px-8 max-w-7xl mx-auto bg-white">
      <h2 className="text-2xl font-semibold text-center text-gray-900 mb-8">
        We offer a wide range of financial services tailored to your needs
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {services.map((service) => (
          <ServiceCard
            key={service.number}
            number={service.number}
            title={service.title}
            description={service.description}
            imageSrc={service.imageSrc}
            imageAlt={service.imageAlt}
          />
        ))}
      </div>
    </section>
  );
};