import { Moon } from 'lucide-react'; // Optional icon

export default function Header() {
  return (
    <header className="header-container">
      <div className="header-content">
        <h1 className="header-title">Where in the world?</h1>
        
        {/* Dark Mode Toggle */}
        <button className="theme-toggle">
          <Moon size={18} />
          <span>Dark Mode</span>
        </button>
      </div>
    </header>
  )
}

