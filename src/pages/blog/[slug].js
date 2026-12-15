import React from "react";
import fs from "fs/promises";
import path from "path";
import grayMatter from "gray-matter";
import ReactMarkdown from "react-markdown";
import '../../app/globals.css';
import Footer from '../../Sections/PortfolioFooter';
import { FiArrowLeft } from "react-icons/fi";
import Link from "next/link";
import Head from "next/head";
import { OG_IMAGE, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '../../lib/seo';
import TopBar from '../../Components/TopBar';
import Image from 'next/image';
import { fontVariables } from '../../lib/fonts';

const markdownComponents = {
  h2: ({ node, ...props }) => (
    <h2 className="font-display text-[28px] font-medium tracking-[-0.02em] text-paper pt-4" {...props} />
  ),
  h3: ({ node, ...props }) => (
    <h3 className="font-display text-xl font-medium text-paper" {...props} />
  ),
  p: ({ node, ...props }) => <p {...props} />,
  strong: ({ node, ...props }) => <strong className="text-paper font-semibold" {...props} />,
  ul: ({ node, ordered, ...props }) => (
    <ul className="list-disc marker:text-signal space-y-2" {...props} />
  ),
  li: ({ node, ...props }) => <li className="ml-6 pl-1" {...props} />,
  a: ({ node, ...props }) => (
    <a className="text-paper underline underline-offset-4 decoration-signal" target="_blank" rel="noopener noreferrer" {...props} />
  ),
  code: ({ node, ...props }) => (
    <code className="font-mono text-[0.9em] text-paper bg-surface border border-line rounded px-1.5 py-0.5" {...props} />
  ),
  img: ({ src, alt }) => (
    <Image
      src={src}
      alt={alt}
      width={1240}
      height={920}
      unoptimized={src.endsWith(".gif")}
      className="w-full h-auto rounded-[14px] border border-line"
    />
  ),
};

const BlogPost = ({ frontmatter, content, slug }) => {
  const paragraphs = content.split("\n\n");
  const title = `${frontmatter.title} · ${SITE_NAME}`;
  const url = `${SITE_URL}/blog/${slug}`;
  const image = `${SITE_URL}${OG_IMAGE.url}`;

  return (
    <div className={`${fontVariables} font-sans`}>
      <Head>
        <title>{title}</title>
        <meta name="description" content={SITE_DESCRIPTION} />
        <link rel="icon" href="/icon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-icon.png" />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content={SITE_NAME} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={SITE_DESCRIPTION} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={image} />
        <meta property="og:image:width" content={String(OG_IMAGE.width)} />
        <meta property="og:image:height" content={String(OG_IMAGE.height)} />
        <meta property="og:image:alt" content={OG_IMAGE.alt} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={SITE_DESCRIPTION} />
        <meta name="twitter:image" content={image} />
      </Head>
      <main className="max-w-[1040px] mx-auto px-6 pb-24">
        <TopBar />
        <Link href="/portfolio" className="inline-flex items-center gap-2 mt-12 font-mono text-xs uppercase tracking-[0.04em] text-muted hover:text-paper transition-colors">
          <FiArrowLeft className="size-4" aria-hidden="true" />
          All projects
        </Link>
        <h1 className="mt-8 font-display font-medium text-5xl lg:text-7xl tracking-[-0.035em] leading-[1.02]">
          {frontmatter.title}
        </h1>
        <p className="mt-4 font-mono text-xs uppercase tracking-[0.04em] text-muted">{frontmatter.date}</p>
        <div className="mt-10 aspect-[1240/525] overflow-hidden rounded-[14px] border border-line relative bg-surface">
          <Image
            src={frontmatter.image}
            alt={`${frontmatter.title} cover`}
            className="object-cover object-top"
            fill
            quality={100}
            priority
          />
        </div>

        <article className="max-w-[680px] mt-14 text-lg leading-relaxed text-body space-y-7">
          {paragraphs.map((paragraph, index) => (
            <ReactMarkdown key={index} components={markdownComponents}>
              {paragraph}
            </ReactMarkdown>
          ))}
        </article>
      </main>
      <Footer />
    </div>
  );
};

export async function getStaticPaths() {
  const postsDirectory = path.join(process.cwd(), "src", "posts");
  const filenames = await fs.readdir(postsDirectory);
  const paths = filenames.map((filename) => ({
    params: { slug: filename.replace(/\.md$/, "") },
  }));

  return {
    paths,
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const { slug } = params;
  const filePath = path.join(process.cwd(), "src", "posts", `${slug}.md`);
  const fileContents = await fs.readFile(filePath, "utf8");
  const { data, content } = grayMatter(fileContents);

  return {
    props: {
      frontmatter: {
        ...data,
        date: data.date.toString(),
      },
      content,
      slug,
    },
  };
}

export default BlogPost;
