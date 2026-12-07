import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { setPageMeta } from '../lib/seo';
import { runViewTransition } from '../lib/utils';

export const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    setPageMeta('Page Not Found');
  }, []);

  return (
    <div className="py-24 sm:py-32 text-center max-w-xl mx-auto px-4">
      <span className="text-xs font-mono text-[var(--accent)] uppercase tracking-[0.14em]">
        Error 404
      </span>
      <h1 className="text-3xl sm:text-4xl font-semibold text-[var(--text-primary)] mt-2 mb-3">
        Page Not Found
      </h1>
      <p className="text-sm sm:text-base text-[var(--text-secondary)] mb-8 leading-relaxed">
        The page you are looking for does not exist or has been moved.
      </p>
      <div className="flex items-center justify-center gap-3">
        <Button
          onClick={() => runViewTransition(() => navigate('/'))}
          variant="primary"
          leftIcon={<Home className="w-4 h-4" />}
        >
          Back to Home
        </Button>
        <Button
          onClick={() => runViewTransition(() => navigate('/projects'))}
          variant="outline"
        >
          Browse Projects
        </Button>
      </div>
    </div>
  );
};
