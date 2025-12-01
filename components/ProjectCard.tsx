interface ProjectCardProps {
  title: string;
  category: string;
  description: string;
  tech: string[];
  demo: string;
  github: string;
}

export default function ProjectCard({ title, category, description, tech, demo, github }: ProjectCardProps) {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Security Tool': return '🛡️';
      case 'Full-Stack Application': return '🌐';
      case 'DevOps/Security': return '⚙️';
      case 'Open Source': return '🔓';
      default: return '🚀';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Security Tool': return 'from-red-500 to-orange-500';
      case 'Full-Stack Application': return 'from-blue-500 to-purple-500';
      case 'DevOps/Security': return 'from-green-500 to-teal-500';
      case 'Open Source': return 'from-purple-500 to-pink-500';
      default: return 'from-blue-500 to-purple-500';
    }
  };

  return (
    <div className="bg-gray-800 rounded-xl shadow-lg overflow-hidden card-hover border border-gray-700">
      <div className={`h-48 bg-gradient-to-br ${getCategoryColor(category)} flex items-center justify-center`}>
        <span className="text-6xl">{getCategoryIcon(category)}</span>
      </div>
      
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm font-medium">
            {category}
          </span>
        </div>
        
        <h3 className="text-xl font-semibold mb-3 text-white">{title}</h3>
        <p className="text-gray-300 mb-4 leading-relaxed">{description}</p>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {tech.map((techItem, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-gray-700 text-gray-300 rounded text-sm"
            >
              {techItem}
            </span>
          ))}
        </div>
        
        <div className="flex space-x-3">
          <a
            href={demo}
            className="flex-1 text-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Live Demo
          </a>
          <a
            href={github}
            className="flex-1 text-center px-4 py-2 border border-gray-600 rounded-lg hover:bg-gray-700 transition-colors font-medium text-gray-300 hover:text-white"
          >
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
}