import HeroSection from '../components/HeroSection';
import BlogGrid from '../components/BlogGrid';
import Card from '../components/common/Card';

export default function Home() {
    const blogs = [
        {
            title: 'Market Analysis: Q4 2025 Outlook',
            excerpt: 'A comprehensive analysis of the current market trends and what to expect in the final quarter of 2025.',
            date: 'Dec 20, 2025',
            category: 'Market Analysis',

        },
        {
            title: 'Risk Management Best Practices',
            excerpt: 'Learn the essential strategies for managing portfolio risk and protecting your investments during volatile markets.',
            date: 'Dec 15, 2025',
            category: 'Strategy',

        },
        {
            title: 'Diversification Strategies for 2026',
            excerpt: 'Explore effective diversification techniques to optimize your portfolio and minimize downside risk.',
            date: 'Dec 10, 2025',
            category: 'Portfolio',

        },
        {
            title: 'Machine Learning in Trading',
            excerpt: 'How artificial intelligence and machine learning are revolutionizing the way we approach portfolio management.',
            date: 'Dec 5, 2025',
            category: 'Technology',

        },
        {
            title: 'Sector Rotation Strategies',
            excerpt: 'Understanding sector rotation and how to leverage it for consistent returns across market cycles.',
            date: 'Nov 28, 2025',
            category: 'Strategy',

        },
        {
            title: 'Tax-Efficient Investing',
            excerpt: 'Maximize after-tax returns by implementing tax-efficient investment strategies for long-term wealth building.',
            date: 'Nov 22, 2025',
            category: 'Wealth',

        }
    ];

    return (
        <div>
            <HeroSection />

            <section className="py-16 bg-gray-50">
                <div className="px-6 mx-auto max-w-7xl">
                    <div className="grid grid-cols-1 gap-8 mb-16 md:grid-cols-3">
                        <Card>
                            <div className="text-center">
                                <div className="mb-2 text-4xl font-bold text-blue-600">2.5B+</div>
                                <p className="font-medium text-gray-600">Assets Under Management</p>
                            </div>
                        </Card>
                        <Card>
                            <div className="text-center">
                                <div className="mb-2 text-4xl font-bold text-green-600">18.5%</div>
                                <p className="font-medium text-gray-600">Average Annual Returns</p>
                            </div>
                        </Card>
                        <Card>
                            <div className="text-center">
                                <div className="mb-2 text-4xl font-bold text-purple-600">5000+</div>
                                <p className="font-medium text-gray-600">Active Clients</p>
                            </div>
                        </Card>
                    </div>
                </div>
            </section>

            <BlogGrid blogs={blogs} />

            <section className="py-16 my-16 text-white bg-blue-600">
                <div className="px-6 mx-auto text-center max-w-7xl">
                    <h2 className="mb-4 text-4xl font-bold">Ready to Manage Your Portfolio?</h2>
                    <p className="mb-8 text-xl text-blue-100">Start with our advanced analytics and portfolio management tools today</p>
                    <button className="px-8 py-4 font-bold text-blue-600 transition bg-white rounded-lg hover:bg-gray-100">
                        Get Started Free
                    </button>
                </div>
            </section>
        </div>
    );
}
