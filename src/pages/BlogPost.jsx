import { Link, useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Icon from '../components/Icons';
import { posts, findPost } from '../data/blog';

export default function BlogPost() {
  const { slug } = useParams();
  const post = findPost(slug);
  if (!post) return <Navigate to="/blog" replace />;

  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <section className="pagehead">
        <span className="pagehead__glow" aria-hidden="true" />
        <div className="shell pagehead__inner">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <Icon name="chevronRight" size={12} strokeWidth={2} />
            <Link to="/blog">Blog</Link>
            <Icon name="chevronRight" size={12} strokeWidth={2} />
            <span>{post.category}</span>
          </div>
          <span className="eyebrow" style={{ marginTop: 18 }}>
            {post.category}
          </span>
          <h1 className="h1 pagehead__title" style={{ maxWidth: '20ch' }}>
            {post.title}
          </h1>
          <div className="article__meta" style={{ marginTop: 22 }}>
            <span>{post.author}</span>
            <span>{post.date}</span>
            <span>{post.read} read</span>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="shell">
          <article className="article">
            <motion.div
              className="article__cover"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <img src={post.cover} alt="" />
            </motion.div>

            {post.body.map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-8% 0px' }}
                transition={{ duration: 0.6, delay: Math.min(i, 4) * 0.06, ease: [0.16, 1, 0.3, 1] }}
              >
                {para}
              </motion.p>
            ))}

            <div className="hr" style={{ margin: '42px 0 30px' }} />

            <div className="spread" style={{ flexWrap: 'wrap', gap: 16 }}>
              <Link to="/blog" className="btn btn--sm btn--ghost">
                <span>All articles</span>
                <span className="btn__icon">
                  <Icon name="arrowLeft" size={15} strokeWidth={2} />
                </span>
              </Link>
              <Link to="/contact" className="btn btn--sm">
                <span>Talk to the team</span>
                <span className="btn__icon">
                  <Icon name="arrowRight" size={15} strokeWidth={2} />
                </span>
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <h2 className="h3" style={{ marginBottom: 24 }}>
            Keep reading
          </h2>
          <div className="bloggrid">
            {related.map((p, i) => (
              <motion.article
                className="postcard"
                key={p.slug}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link to={`/blog/${p.slug}`} className="postcard__cover">
                  <img src={p.cover} alt="" loading="lazy" />
                </Link>
                <div className="postcard__body">
                  <div className="postcard__meta">
                    <span className="postcard__cat">{p.category}</span>
                    <span>{p.read}</span>
                  </div>
                  <h3 className="postcard__title">{p.title}</h3>
                  <div className="postcard__foot">
                    <span className="link-arrow">
                      Read
                      <Icon name="arrowRight" size={15} strokeWidth={2} />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
