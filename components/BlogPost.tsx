import { Calendar, Clock, User, Tag, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import type { BlogPost as BlogPostType } from '@/lib/blog';
import { formatDate } from '@/lib/utils';
import ReactMarkdown from 'react-markdown';
import Image from 'next/image';
import rehypeRaw from 'rehype-raw';
import ScrollHighlight from './ScrollHighlight';
import ReadingIndicator from './ReadingIndicator';
import { FadeInWrapper, ScrollTransformWrapper, HoverCardWrapper } from './ClientWrappers';

interface BlogPostProps {
    post: BlogPostType;
    relatedPosts: BlogPostType[];
}

export default function BlogPost({ post, relatedPosts }: BlogPostProps) {
    return (
        <div className="relative bg-zinc-950 overflow-hidden">

            {/* Reading Progress Indicator (desktop only) */}
            <ReadingIndicator />

            {/* Matrix Background */}
            <div className="fixed inset-0 z-0">
                <Image
                    src="/matrix-bg.png"
                    alt=""
                    fill
                    className="object-cover opacity-20"
                    style={{ transform: 'rotate(180deg)' }}
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/70 via-zinc-950/50 to-zinc-950/80" />
            </div>

            {/* Back Button */}
            <div className="max-w-6xl mx-auto px-6 md:px-12 pt-8 relative z-10">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-zinc-400 hover:text-purple-400 transition-colors mb-8 group"
                >
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    <span className="font-medium">Back to All Posts</span>
                </Link>
            </div>

            {/* Article Header */}
            <article className="max-w-6xl mx-auto px-6 md:px-12 pb-20 relative z-10">
                <FadeInWrapper>
                    {/* Category Badge */}
                    <div className="mb-8">
                        <span
                            className={`inline-block px-5 py-2 text-sm font-semibold rounded-full ${post.category === 'cybersecurity'
                                ? 'bg-gradient-to-r from-purple-600 to-purple-700 text-white'
                                : 'bg-gradient-to-r from-cyan-600 to-cyan-700 text-white'
                                } shadow-lg`}
                        >
                            {post.category.toUpperCase()}
                        </span>
                    </div>

                    {/* Title - Ebook Style */}
                    <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-[1.1] tracking-tight">
                        <span className="bg-gradient-to-r from-slate-100 via-white to-slate-100 bg-clip-text text-transparent">
                            {post.title}
                        </span>
                    </h1>

                    {/* Meta Information */}
                    <div className="flex flex-wrap items-center gap-8 text-zinc-400 mb-6 pb-4 border-b border-zinc-800/50">
                        <div className="flex items-center gap-2">
                            <Calendar className="w-5 h-5 text-purple-400" />
                            <span className="text-base font-medium">{formatDate(post.date)}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock className="w-5 h-5 text-cyan-400" />
                            <span className="text-base font-medium">{post.readingTime}</span>
                        </div>
                        {post.author && (
                            <div className="flex items-center gap-2">
                                <User className="w-5 h-5 text-slate-400" />
                                <span className="text-base font-medium">
                                    <a href="https://cyberneurix.com/about" style={{ color: 'inherit', textDecoration: 'none' }}>
                                        {post.author === 'TAOCS' ? 'Kaushik Sundararajan' : (post.author || 'CNX')}
                                    </a>
                                </span>
                            </div>
                        )}
                    </div>

                    {/* Article Content - Rich Ebook Typography with Scroll Highlighting */}
                    <ScrollTransformWrapper
                        className="prose-custom blog-content scroll-highlight-container"
                    >
                        <ReactMarkdown
                            rehypePlugins={[rehypeRaw]}
                            components={{
                                h2: ({ node, children, ...props }) => (
                                    <h2
                                        className="scroll-highlight-section text-3xl md:text-4xl font-bold text-white mt-8 mb-6 pb-3 border-b border-purple-900/30"
                                        data-section="true"
                                        {...props}
                                    >
                                        {children}
                                    </h2>
                                ),
                                h3: ({ node, children, ...props }) => (
                                    <h3
                                        className="scroll-highlight-section text-2xl md:text-3xl font-bold text-slate-200 mt-8 mb-5"
                                        data-section="true"
                                        {...props}
                                    >
                                        {children}
                                    </h3>
                                ),
                                p: ({ node, children, ...props }) => (
                                    <p
                                        className="scroll-highlight-section mb-6 leading-[1.9] text-lg text-zinc-300 font-light tracking-wide"
                                        data-section="true"
                                        {...props}
                                    >
                                        {children}
                                    </p>
                                ),
                                ul: ({ node, children, ...props }) => (
                                    <ul
                                        className="scroll-highlight-section mb-8 space-y-3 text-zinc-300"
                                        data-section="true"
                                        {...props}
                                    >
                                        {children}
                                    </ul>
                                ),
                                blockquote: ({ node, children, ...props }) => (
                                    <div className="scroll-highlight-section my-12" data-section="true">
                                        <h3 className="text-2xl md:text-3xl font-bold mb-4">
                                            <span className="bg-gradient-to-r from-purple-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
                                                CyberNeurix Unique Angle
                                            </span>
                                        </h3>
                                        <blockquote
                                            className="pl-6 border-l-4 border-purple-500 bg-purple-900/10 py-6 pr-6 rounded-r-lg italic"
                                            {...props}
                                        >
                                            {children}
                                        </blockquote>
                                    </div>
                                ),
                            }}
                        >
                            {post.content}
                        </ReactMarkdown>
                        <ScrollHighlight />
                    </ScrollTransformWrapper>

                    {/* Tags */}
                    {post.tags && post.tags.length > 0 && (
                        <div className="flex items-center gap-3 mt-16 pt-8 border-t border-zinc-800/50">
                            <Tag className="w-5 h-5 text-zinc-500" />
                            <div className="flex flex-wrap gap-3">
                                {post.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="px-4 py-2 text-sm bg-zinc-800/50 text-zinc-300 rounded-lg hover:bg-zinc-700/50 transition-colors border border-zinc-700/30"
                                    >
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </FadeInWrapper>
            </article>

            {/* Related Posts */}
            <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 border-t border-zinc-800/50 relative z-10">
                <h2 className="text-4xl font-bold text-white mb-12">Continue Reading</h2>
                
                {relatedPosts.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                        {relatedPosts.map((relatedPost) => (
                            <Link key={relatedPost.slug} href={`/blog/${relatedPost.slug}`}>
                                <HoverCardWrapper
                                    className="blog-card bg-zinc-900/50 border border-zinc-800 rounded-xl p-8 hover:border-purple-500/50 transition-all h-full backdrop-blur-sm"
                                >
                                    <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-purple-400 transition-colors">
                                        {relatedPost.title}
                                    </h3>
                                    <p className="text-zinc-400 text-base mb-6 line-clamp-3 leading-relaxed">
                                        {relatedPost.excerpt}
                                    </p>
                                    <div className="flex items-center gap-4 text-sm text-zinc-500">
                                        <div className="flex items-center gap-1">
                                            <Calendar className="w-4 h-4" />
                                            <span>{relatedPost.date}</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Clock className="w-4 h-4" />
                                            <span>{relatedPost.readingTime}</span>
                                        </div>
                                    </div>
                                </HoverCardWrapper>
                            </Link>
                        ))}
                    </div>
                )}
                
                <div className="flex flex-col md:flex-row gap-4 items-center justify-between border-t border-zinc-800 pt-8 mt-8">
                    <Link href="/" className="text-zinc-400 hover:text-purple-400 transition-colors inline-flex items-center gap-2">
                        <span>&larr;</span> Back to CyberNeurix Blog
                    </Link>
                    <Link
                        href={post.category === 'cybersecurity' ? 'https://cybersecurity.cyberneurix.com' : 'https://neurotechnology.cyberneurix.com'}
                        className="text-zinc-400 hover:text-cyan-400 transition-colors inline-flex items-center gap-2"
                    >
                        Explore {post.category === 'cybersecurity' ? 'Cybersecurity' : 'Neurotechnology'} Hub <span>&rarr;</span>
                    </Link>
                </div>
            </section>
        </div>
    );
}
