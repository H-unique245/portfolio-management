import BlogCard from './BlogCard';

export default function BlogGrid({ blogs }) {
  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <h2 className="text-4xl font-bold text-gray-900 mb-4">Latest Insights</h2>
      <p className="text-gray-600 text-lg mb-12">Stay updated with the latest portfolio management strategies and market insights</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs.map((blog, idx) => (
          <BlogCard key={idx} {...blog} />
        ))}
      </div>
    </section>
  );
}
