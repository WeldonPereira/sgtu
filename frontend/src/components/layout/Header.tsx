import { GraduationCap, Menu, X, LogOut, User } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { toast } from "react-toastify";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { isAuthenticated, user, logout, isAdmin } = useAuth();

  function handleLogout() {
    logout();
    toast.info("Sessão encerrada.");
    navigate("/");
  }

  return (
    <header className="w-full bg-municipal-green shadow-md">
      <div className="w-full bg-municipal-yellow h-1" />

      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <div className="bg-white rounded-full p-2">
            <GraduationCap className="text-muibg-municipal-green" size={28} />
          </div>
          <div className="leading-tight">
            <p className="text-white font-bold text-lg tracking-wide">SGTU</p>
            <p className="text-munibg-municipal-yellow text-xs font-medium">
              Sistema de Gestão do Transporte Universitário
            </p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          <Link
            to="/"
            className="text-white hover:text-munibg-municipal-yellow font-medium transition-colors"
          >
            Início
          </Link>

          {!isAuthenticated ? (
            <>
              <Link
                to="/login"
                className="text-white hover:text-munibg-municipal-yellow font-medium transition-colors"
              >
                Entrar
              </Link>
              <Link
                to="/register"
                className="bg-municipal-yellow text-muibg-municipal-green font-bold px-4 py-2 rounded-lg hover:bg-yellow-400 transition-colors"
              >
                Cadastrar-se
              </Link>
            </>
          ) : (
            <>
              <Link
                to={isAdmin ? "/admin" : "/dashboard"}
                className="text-white hover:text-munibg-municipal-yellow font-medium transition-colors flex items-center gap-1"
              >
                <User size={16} />
                {user?.name.split(" ")[0]}
              </Link>
              <button
                onClick={handleLogout}
                className="bg-red-500 text-white font-bold px-4 py-2 rounded-lg hover:bg-red-600 transition-colors flex items-center gap-2"
              >
                <LogOut size={16} />
                Sair
              </button>
            </>
          )}
        </nav>

        <button
          className="md:hidden text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[#245f2e] px-4 pb-4 flex flex-col gap-3">
          <Link
            to="/"
            className="text-white font-medium py-2 border-b border-green-700"
            onClick={() => setMenuOpen(false)}
          >
            Início
          </Link>
          {!isAuthenticated ? (
            <>
              <Link
                to="/login"
                className="text-white font-medium py-2 border-b border-green-700"
                onClick={() => setMenuOpen(false)}
              >
                Entrar
              </Link>
              <Link
                to="/register"
                className="bg-municipal-yellow text-muibg-municipal-green font-bold px-4 py-2 rounded-lg text-center"
                onClick={() => setMenuOpen(false)}
              >
                Cadastrar-se
              </Link>
            </>
          ) : (
            <>
              <Link
                to={isAdmin ? "/admin" : "/dashboard"}
                className="text-white font-medium py-2 border-b border-green-700"
                onClick={() => setMenuOpen(false)}
              >
                Minha Conta
              </Link>
              <button
                onClick={() => {
                  handleLogout();
                  setMenuOpen(false);
                }}
                className="bg-red-500 text-white font-bold px-4 py-2 rounded-lg text-center"
              >
                Sair
              </button>
            </>
          )}
        </div>
      )}

      <div className="w-full bg-municipal-yellow h-1" />
    </header>
  );
}
