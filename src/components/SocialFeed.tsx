import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Heart, MessageCircle, Share2, Plus, Camera } from 'lucide-react';
import { Post } from '../types';

export const SocialFeed: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    fetch('/api/posts')
      .then(res => res.json())
      .then(setPosts);
  }, []);

  return (
    <div className="max-w-2xl mx-auto p-4 md:p-6 space-y-6 md:space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-xl md:text-2xl font-display font-bold">Comunidade</h2>
        <button className="bg-nebula-violet p-3 rounded-full hover:scale-110 transition-transform shadow-lg shadow-nebula-violet/20">
          <Plus size={20} className="md:w-6 md:h-6" />
        </button>
      </div>

      <div className="space-y-8 md:space-y-12">
        {posts.length === 0 && (
          <div className="glass-panel p-8 md:p-12 text-center space-y-4">
            <Camera className="mx-auto text-star-white/20" size={32} />
            <p className="text-sm md:text-base text-star-white/40">Nenhuma foto compartilhada ainda. Seja o primeiro!</p>
          </div>
        )}

        {posts.map((post) => (
          <motion.article
            key={post.id}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="glass-panel overflow-hidden"
          >
            <div className="p-3 md:p-4 flex items-center gap-3">
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-nebula-violet/20 flex items-center justify-center font-bold text-nebula-violet text-sm">
                {post.username[0].toUpperCase()}
              </div>
              <div>
                <div className="text-xs md:text-sm font-bold">{post.username}</div>
                <div className="text-[9px] md:text-[10px] text-star-white/40">{new Date(post.created_at).toLocaleDateString()}</div>
              </div>
            </div>

            <img 
              src={post.image_url} 
              alt={post.caption}
              className="w-full aspect-square object-cover"
              referrerPolicy="no-referrer"
            />

            <div className="p-3 md:p-4 space-y-3">
              <div className="flex items-center gap-4">
                <button 
                    onClick={() => alert('Você curtiu esta foto!')}
                    className="hover:text-rose-500 transition-colors flex items-center gap-1"
                >
                  <Heart size={18} className="md:w-5 md:h-5" />
                  <span className="text-xs">{post.likes}</span>
                </button>
                <button 
                    onClick={() => alert('Abrindo comentários...')}
                    className="hover:text-nebula-violet transition-colors"
                >
                  <MessageCircle size={18} className="md:w-5 md:h-5" />
                </button>
                <button 
                    onClick={() => alert('Compartilhando...')}
                    className="hover:text-nebula-violet transition-colors ml-auto"
                >
                  <Share2 size={18} className="md:w-5 md:h-5" />
                </button>
              </div>
              <p className="text-xs md:text-sm">
                <span className="font-bold mr-2">{post.username}</span>
                {post.caption}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
};
