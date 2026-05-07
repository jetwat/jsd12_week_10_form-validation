import { useState, useEffect } from 'react';

export default function App() {
  // 1. State สำหรับเก็บค่าจาก Form และสถานะ Login
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loggedInUser, setLoggedInUser] = useState(null);

  // 2. ตรวจสอบ Session จาก Local Storage เมื่อเปิดเว็บ (Refresh)
  useEffect(() => {
    const savedEmail = localStorage.getItem('userEmail');
    if (savedEmail) {
      setLoggedInUser(savedEmail);
    }
  }, []);

  // 3. ฟังก์ชัน Validate Email ด้วย Regex ตามที่โจทย์ให้มา
  const validateEmail = (value) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value);
  };

  const handleLogin = (e) => {
    e.preventDefault(); // ป้องกันหน้าเว็บรีเฟรชเอง

    // ตรวจสอบความถูกต้อง (Validation)
    if (!validateEmail(email)) {
      setError("รูปแบบอีเมลไม่ถูกต้อง");
      return;
    }
    if (password.length < 6) {
      setError("รหัสผ่านต้องมีความยาวอย่างน้อย 6 ตัวอักษร");
      return;
    }

    // ถ้าผ่านหมด ให้เก็บข้อมูลลง Local Storage 💾
    localStorage.setItem('userEmail', email);
    setLoggedInUser(email);
    setError('');
  };

  const handleLogout = () => {
    // ลบข้อมูลออกจาก Local Storage และ Reset State 🚪
    localStorage.removeItem('userEmail');
    setLoggedInUser(null);
    setEmail('');
    setPassword('');
  };

  // --- ส่วนการแสดงผล (UI) ---

  // ถ้าล็อกอินแล้ว ให้โชว์หน้า Welcome
  if (loggedInUser) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen space-y-4">
        <h1 className="text-3xl font-bold">ล็อกอินสำเร็จ! 🎉</h1>
        <p className="text-lg">ยินดีต้อนรับ: <span className="font-mono text-blue-600">{loggedInUser}</span></p>
        <button 
          onClick={handleLogout}
          className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>
    );
  }

  // ถ้ายังไม่ได้ล็อกอิน ให้โชว์ฟอร์ม
  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="w-full max-w-sm p-6 bg-white border rounded-2xl shadow-xl space-y-6">
        <h2 className="text-2xl font-bold text-center">Login Form</h2>
        
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input 
              type="email" 
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="you@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input 
              type="password" 
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <p className="text-red-500 text-sm italic text-center">{error}</p>}

          <button 
            type="submit" 
            className="w-full py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}