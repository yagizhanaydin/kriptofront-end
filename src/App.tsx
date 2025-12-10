import { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, Shield, Coins } from 'lucide-react';
import PrimaryButton from './components/PrimaryButton';
import PlaceholderSection from './components/PlaceholderSection';
import WalletButton from './components/WalletButton';

type ApiResponse = {
  success: boolean;
  message?: string;
  hash?: string;
};

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');
  const [loading, setLoading] = useState(false);

  const API_ENDPOINT = 'http://localhost:3000/api/client/tokenalma';

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setWalletAddress('');
  };

  const handleSubmit = async () => {
    if (!walletAddress.trim()) {
      alert('⚠️ Adres boş olamaz!');
      return;
    }
    setLoading(true);

    try {
      const res = await fetch(API_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ address: walletAddress.trim() }),
      });

      const data: ApiResponse = await res.json();
      setLoading(false);

      if (!data.success) {
        alert('❌ Backend hata: ' + (data.message || 'Bilinmeyen hata'));
        return;
      }

      alert(`✅ Başarılı! Transaction hash: ${data.hash}`);
      handleCloseModal();
    } catch (err) {
      console.error(err);
      setLoading(false);
      alert('🚨 Sunucuya bağlanamadı veya hata oluştu.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      <motion.div
        className="absolute inset-0 opacity-30"
        animate={{
          background: [
            'radial-gradient(circle at 0% 0%, rgba(120,119,198,0.3) 0%, transparent 50%)',
            'radial-gradient(circle at 100% 100%, rgba(74,86,226,0.3) 0%, transparent 50%)',
            'radial-gradient(circle at 0% 0%, rgba(120,119,198,0.3) 0%, transparent 50%)',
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
            OBAĞIŞ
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
              Experience the next generation of decentralized applications with seamless wallet integration and stunning animations
            </motion.p>
            <PrimaryButton onClick={handleOpenModal}>Cüzdan Adresini Gönder</PrimaryButton>
          </div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <PlaceholderSection title="Lightning Fast" description="Experience blazing fast transactions with cutting-edge blockchain technology" icon={Zap} delay={0.5} />
            <PlaceholderSection title="Secure & Safe" description="Your assets are protected with industry-leading security protocols" icon={Shield} delay={0.6} />
            <PlaceholderSection title="Earn Rewards" description="Stake your tokens and earn passive income through our platform" icon={Coins} delay={0.7} />
          </motion.div>
        </main>

        <footer className="container mx-auto px-6 py-8 mt-20">
          <motion.div className="text-center text-gray-400" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 1 }}>
            © 2025 OBAĞIŞ. All rights reserved.
          </motion.div>
        </footer>

        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <motion.div initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 50 }} className="bg-slate-900 rounded-xl p-8 w-full max-w-md text-white">
              <h3 className="text-2xl font-bold mb-4">Cüzdan Adresinizi Girin</h3>
              <input
                type="text"
                value={walletAddress}
                onChange={(e) => setWalletAddress(e.target.value)}
                className="w-full p-3 rounded-lg bg-slate-800 border border-gray-700 mb-4 focus:outline-none"
                placeholder="rLgjyuuc6TuAXzrN5VLttNoTL4ANb38pf2"
              />
              <div className="flex justify-end gap-2">
                <button onClick={handleCloseModal} className="px-4 py-2 bg-gray-700 rounded-lg hover:bg-gray-600">İptal</button>
                <button onClick={handleSubmit} disabled={loading} className="px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-500 disabled:opacity-50">
                  {loading ? 'Gönderiliyor...' : 'Gönder'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
