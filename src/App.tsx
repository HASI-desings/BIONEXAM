import { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Courses = lazy(() => import('./pages/Courses'));
const CourseDetail = lazy(() => import('./pages/CourseDetail'));
const Services = lazy(() => import('./pages/Services'));
const ServiceRequest = lazy(() => import('./pages/ServiceRequest'));
const Webinars = lazy(() => import('./pages/Webinars'));
const Careers = lazy(() => import('./pages/Careers'));
const Ceo = lazy(() => import('./pages/Ceo'));
const Contact = lazy(() => import('./pages/Contact'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const Forum = lazy(() => import('./pages/Forum'));
const Faqs = lazy(() => import('./pages/Faqs'));
const Tools = lazy(() => import('./pages/Tools'));
const Datasets = lazy(() => import('./pages/Datasets'));
const Login = lazy(() => import('./pages/Login'));
const Legal = lazy(() => import('./pages/Legal'));
const NotFound = lazy(() => import('./pages/NotFound'));

function Loader() {
  return (
    <div className="route-loader" aria-live="polite" aria-busy="true">
      <span className="route-loader__dot" />
      <span className="route-loader__dot" />
      <span className="route-loader__dot" />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route
          index
          element={
            <Suspense fallback={<Loader />}>
              <Home />
            </Suspense>
          }
        />
        <Route path="about" element={<Suspense fallback={<Loader />}><About /></Suspense>} />
        <Route path="courses" element={<Suspense fallback={<Loader />}><Courses /></Suspense>} />
        <Route path="courses/:slug" element={<Suspense fallback={<Loader />}><CourseDetail /></Suspense>} />
        <Route path="services" element={<Suspense fallback={<Loader />}><Services /></Suspense>} />
        <Route path="services/request" element={<Suspense fallback={<Loader />}><ServiceRequest /></Suspense>} />
        <Route path="webinars" element={<Suspense fallback={<Loader />}><Webinars /></Suspense>} />
        <Route path="careers" element={<Suspense fallback={<Loader />}><Careers /></Suspense>} />
        <Route path="ceo" element={<Suspense fallback={<Loader />}><Ceo /></Suspense>} />
        <Route path="contact" element={<Suspense fallback={<Loader />}><Contact /></Suspense>} />
        <Route path="community/blog" element={<Suspense fallback={<Loader />}><Blog /></Suspense>} />
        <Route path="community/blog/:slug" element={<Suspense fallback={<Loader />}><BlogPost /></Suspense>} />
        <Route path="community/forum" element={<Suspense fallback={<Loader />}><Forum /></Suspense>} />
        <Route path="community/faqs" element={<Suspense fallback={<Loader />}><Faqs /></Suspense>} />
        <Route path="resources/tools" element={<Suspense fallback={<Loader />}><Tools /></Suspense>} />
        <Route path="resources/datasets" element={<Suspense fallback={<Loader />}><Datasets /></Suspense>} />
        <Route path="login" element={<Suspense fallback={<Loader />}><Login /></Suspense>} />
        <Route path="privacy" element={<Suspense fallback={<Loader />}><Legal kind="privacy" /></Suspense>} />
        <Route path="refund-policy" element={<Suspense fallback={<Loader />}><Legal kind="refund" /></Suspense>} />
        <Route path="service-policy" element={<Suspense fallback={<Loader />}><Legal kind="service" /></Suspense>} />
        <Route path="terms" element={<Suspense fallback={<Loader />}><Legal kind="terms" /></Suspense>} />
        <Route path="*" element={<Suspense fallback={<Loader />}><NotFound /></Suspense>} />
      </Route>
    </Routes>
  );
}
