import Card from './common/Card';

export default function BlogCard({ title, excerpt, date, category, image }) {
  return (
    <Card className="cursor-pointer hover:shadow-xl transform hover:-translate-y-1">
      {image && (
        <div className="mb-4 h-48 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center overflow-hidden">
          <img src={image} alt={title} className="w-full h-full object-cover" />
        </div>
      )}
      <div className="flex items-center gap-2 mb-3">
        <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full">
          {category}
        </span>
        <span className="text-sm text-gray-500">{date}</span>
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{excerpt}</p>
      <a href="#" className="inline-block mt-4 text-blue-600 font-medium hover:text-blue-800 transition">
        Read More →
      </a>
    </Card>
  );
}
