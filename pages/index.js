import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
<<<<<<< HEAD
        <p>[Hello I am Liandrei Lumba. I am an aspiring millionaire. 2ND.]</p>
=======
        <p>[Hello I am Liandrei Lumba. I am an aspiring millionaire.]</p>
>>>>>>> 059647d22f682e7c8ef47f5d6c13fa059733380d
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}