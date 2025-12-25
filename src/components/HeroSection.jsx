import Button from './common/Button';

export default function HeroSection() {
  return (
    <section className="text-white bg-gradient-to-r from-blue-600 to-purple-600">
      <div className="px-6 py-20 mx-auto text-center max-w-7xl">
        <h1 className="mb-6 text-5xl font-bold md:text-6xl">
          Smart Portfolio Management
        </h1>
        <p className="max-w-3xl mx-auto mb-8 text-xl text-blue-100 md:text-2xl">
          Maximize your returns with data-driven insights and real-time portfolio analytics
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button variant="primary" className="px-8 font-bold text-purple-900 bg-white hover:bg-purple-500 hover:text-white">
            Get Started
          </Button>
          <Button variant="outline" className="px-8 font-bold text-white border-2 border-white hover:bg-white hover:text-blue-600">
            Learn More
          </Button>
        </div>
      </div>
    </section>
  );
}
