import Helix from '../three/Helix';
import { Seo, Button } from '../components/ui';

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found — BioNexam" description="This sequence couldn't be aligned. The page you're looking for doesn't exist." path="/404" />
      <section className="notfound">
        <Helix orientation="vertical" bias="0%" />
        <div className="container notfound__inner">
          <span className="notfound__code">404</span>
          <h1 className="h1">This sequence couldn't be aligned.</h1>
          <p className="lead">The page you're looking for doesn't exist or has moved.</p>
          <Button to="/" variant="primary">
            Back home
          </Button>
        </div>
      </section>
    </>
  );
}
