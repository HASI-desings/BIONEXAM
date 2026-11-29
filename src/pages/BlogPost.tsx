import { Link, useParams } from 'react-router-dom';
import { Seo, Eyebrow, Button } from '../components/ui';
import blog from '../data/blog.json';
import type { BlogPost as Post } from '../data/types';
import NotFound from './NotFound';

const posts = blog as Post[];

export default function BlogPost() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return <NotFound />;
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <Seo title={`${post.title} — BioNexam Blog`} description={post.excerpt} path={`/community/blog/${post.slug}`} />

      <article className="post">
        <div className="container post__head">
          <div className="breadcrumb">
            <Link to="/community/blog">Blog</Link> <span>/</span> <span>{post.category}</span>
          </div>
          <Eyebrow>{post.category}</Eyebrow>
          <h1 className="h1 post__title">{post.title}</h1>
          <p className="meta">
            {post.author} · {post.readTime}
          </p>
        </div>

        <div className="container">
          <div className="post__cover">
            <img src={post.image} alt="" width={1200} height={620} loading="lazy" />
          </div>
        </div>

        <div className="container post__body">
          <p className="post__lead">{post.excerpt}</p>
          {post.body.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
          <div className="post__cta">
            <p className="lead">Want help applying this in your own research?</p>
            <Button to="/services" variant="primary">
              Explore our services
            </Button>
          </div>
        </div>
      </article>

      <section className="section tight bg-mint">
        <div className="container">
          <Eyebrow>Keep reading</Eyebrow>
          <div className="bloggrid" style={{ marginTop: 28 }}>
            {more.map((p) => (
              <Link to={`/community/blog/${p.slug}`} className="blogcard" key={p.slug}>
                <div className="blogcard__img">
                  <img src={p.image} alt="" width={700} height={440} loading="lazy" />
                  <span className="tag tag--float">{p.category}</span>
                </div>
                <h3 className="h3">{p.title}</h3>
                <p>{p.excerpt}</p>
                <span className="meta">{p.readTime}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
