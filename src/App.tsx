import { motion } from 'framer-motion';
import { Zap, Shield, Coins } from 'lucide-react';
import WalletButton from './components/WalletButton';
import PrimaryButton from './components/PrimaryButton';
import PlaceholderSection from './components/PlaceholderSection';

function App() {
  const handleClick = () => {
    console.log('Button clicked!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      <motion.div
        className="absolute inset-0 opacity-30"
        animate={{
          background: [
            'radial-gradient(circle at 0% 0%, rgba(120, 119, 198, 0.3) 0%, transparent 50%)',
            'radial-gradient(circle at 100% 100%, rgba(74, 86, 226, 0.3) 0%, transparent 50%)',
            'radial-gradient(circle at 0% 0%, rgba(120, 119, 198, 0.3) 0%, transparent 50%)',
          ],
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="relative z-10">
        <nav className="container mx-auto px-6 py-6 flex justify-between items-center">
          <motion.div
            className="text-2xl font-bold text-white"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            Web3 App
          </motion.div>
          <WalletButton />
        </nav>

        <main className="container mx-auto px-6 py-20">
          <div className="text-center mb-16">
            <motion.h1
              className="text-6xl md:text-7xl font-bold text-white mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Welcome to the Future
            </motion.h1>
            <motion.p
              className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Experience the next generation of decentralized applications with
              seamless wallet integration and stunning animations
            </motion.p>
            <PrimaryButton onClick={handleClick} />
          </div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <PlaceholderSection
              title="Lightning Fast"
              description="Experience blazing fast transactions with cutting-edge blockchain technology"
              icon={Zap}
              delay={0.5}
            />
            <PlaceholderSection
              title="Secure & Safe"
              description="Your assets are protected with industry-leading security protocols"
              icon={Shield}
              delay={0.6}
            />
            <PlaceholderSection
              title="Earn Rewards"
              description="Stake your tokens and earn passive income through our platform"
              icon={Coins}
              delay={0.7}
            />
          </motion.div>

          <motion.div
            className="mt-20 bg-gradient-to-r from-purple-900/30 to-blue-900/30 backdrop-blur-sm rounded-3xl p-12 border border-white/10"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-white mb-4 text-center">
              Ready to Get Started?
            </h2>
            <p className="text-gray-300 text-center text-lg max-w-3xl mx-auto">
              Connect your wallet and explore the possibilities of decentralized
              finance. Join thousands of users already building their future.
            </p>
          </motion.div>
        </main>

        <footer className="container mx-auto px-6 py-8 mt-20">
          <motion.div
            className="text-center text-gray-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <p>Built with React, Tailwind CSS, and Framer Motion</p>
          </motion.div>
        </footer>
      </div>
    </div>
  );
}

export default App;
