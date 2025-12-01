interface SkillBadgeProps {
  skill: string;
  type: 'security' | 'development';
}

export default function SkillBadge({ skill, type }: SkillBadgeProps) {
  const colorClasses = {
    security: 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200',
    development: 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
  };

  return (
    <span className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${colorClasses[type]}`}>
      {skill}
    </span>
  );
}