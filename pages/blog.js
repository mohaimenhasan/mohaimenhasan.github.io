import Layout from '../components/Layout';
import { motion } from 'framer-motion';
import { FaRegCalendarAlt, FaExternalLinkAlt } from 'react-icons/fa';
import { useState, useEffect } from 'react';

// We're no longer using getStaticProps - all fetching happens client-side

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Fetch posts on component mount (client-side only)
  useEffect(() => {
    const controller = new AbortController();
    // Fall back to the Substack link if the CORS proxy hangs.
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    async function fetchPosts() {
      try {
        setLoading(true);
        // Use a CORS proxy to fetch the RSS feed on the client side
        const response = await fetch('https://api.allorigins.win/get?url=' + 
          encodeURIComponent('https://mohaimenkhan.substack.com/feed'), { signal: controller.signal });
        
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        
        if (!data.contents) throw new Error('Empty feed response');

        // Parse the XML content
        const parser = new DOMParser();
        const xml = parser.parseFromString(data.contents, 'text/xml');
        const items = xml.querySelectorAll('item');
        
        const fetchedPosts = Array.from(items).slice(0, 5).map(item => {
          const title = item.querySelector('title')?.textContent || '';
          const link = item.querySelector('link')?.textContent || '';
          const pubDate = item.querySelector('pubDate')?.textContent || '';
          
          // Get content and create snippet
          let content = item.querySelector('description')?.textContent || '';
          // Remove HTML tags for a cleaner snippet
          const tempDiv = document.createElement('div');
          tempDiv.innerHTML = content;
          content = tempDiv.textContent || tempDiv.innerText || '';
          const contentSnippet = content.substring(0, 200) + '...';
          
          const parsedDate = new Date(pubDate);
          const date = Number.isNaN(parsedDate.getTime()) ? null : parsedDate;

          return { title, link, date, contentSnippet };
        }).filter(post => post.title && post.link);
        
        if (fetchedPosts.length > 0) {
          setPosts(fetchedPosts);
          setError(false);
        } else {
          setError(true);
        }
      } catch (error) {
        console.error('Client-side fetch failed:', error);
        setError(true);
      } finally {
        clearTimeout(timeoutId);
        setLoading(false);
      }
    }
    
    fetchPosts();

    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  return (
    <Layout title="Blog | Mohaimen Khan" description="Notes on LLM evaluation, coding agents, and developer infrastructure.">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold text-white mb-6">
            <span className="text-code-green">{"<"}</span>
            Blog
            <span className="text-code-green">{"/>"}</span>
          </h1>
          <p className="text-xl text-gray-300">
            Notes on LLM evaluation, coding agents, and developer infrastructure.
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {loading ? (
            <div className="text-center py-12 bg-gray-800 rounded-lg border border-gray-700">
              <h3 className="text-xl font-bold text-white mb-2">Loading posts...</h3>
              <p className="text-gray-300">
                Fetching the latest blog posts from Substack.
              </p>
            </div>
          ) : posts.length > 0 ? (
            <div className="space-y-10">
              {posts.map((post, index) => (
                <motion.article 
                  key={index}
                  className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700 hover:border-code-blue transition-colors"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <div className="p-6">
                    {post.date && (
                      <div className="flex items-center text-sm text-gray-400 mb-3 font-mono">
                        <FaRegCalendarAlt className="mr-2 text-code-green" />
                        <time dateTime={post.date.toISOString()}>
                          {post.date.toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </time>
                      </div>
                    )}
                    
                    <h2 className="text-2xl font-bold text-white mb-3 hover:text-code-blue transition-colors">
                      <a href={post.link} target="_blank" rel="noopener noreferrer">
                        {post.title}
                      </a>
                    </h2>
                    
                    <p className="text-gray-300 mb-4">{post.contentSnippet}</p>
                    
                    <a 
                      href={post.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-code-blue hover:underline font-medium"
                    >
                      Read full post <FaExternalLinkAlt className="ml-2" size={12} />
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-gray-800 rounded-lg border border-gray-700">
              <h3 className="text-xl font-bold text-white mb-2">
                {error ? "Couldn't load the feed" : 'No posts yet'}
              </h3>
              <a
                href="https://mohaimenkhan.substack.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-code-blue hover:underline font-mono"
              >
                Read posts directly on Substack -&gt;
              </a>
            </div>
          )}
          
          <motion.div 
            className="mt-12 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <a 
              href="https://mohaimenkhan.substack.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 bg-code-blue text-white rounded font-medium hover:bg-blue-700 transition"
            >
              View all posts on Substack <FaExternalLinkAlt className="ml-2" size={12} />
            </a>
          </motion.div>
        </motion.div>
        
        <motion.div 
          className="mt-24 bg-gray-800 rounded-lg p-8 border border-gray-700"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
            <span className="text-code-yellow mr-2">&gt;</span> Subscribe to my newsletter
          </h2>
          <p className="text-gray-300 mb-6">
            Subscribe on Substack for occasional deep dives on agent benchmarks, eval harnesses, and systems engineering.
          </p>
          <a 
            href="https://mohaimenkhan.substack.com/subscribe" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 bg-gray-700 text-white rounded font-medium hover:bg-gray-600 transition"
          >
            Subscribe on Substack
          </a>
        </motion.div>
      </div>
    </Layout>
  );
}