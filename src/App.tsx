import { useState, useEffect } from "react";
import { LoginMockup } from "./components/LoginMockup";
import { RegisterMockup } from "./components/RegisterMockup";
import { ExamGeneratorMockup } from "./components/ExamGeneratorMockup";
import { ExamPreviewMockup } from "./components/ExamPreviewMockup";
import { DashboardMockup } from "./components/DashboardMockup";
import { ExamListMockup } from "./components/ExamListMockup";
import { Toaster } from "./components/ui/sonner";
import { toast } from "sonner";

export default function App() {
  const [currentPage, setCurrentPage] = useState("login");
  const [examData, setExamData] = useState<any>(null);
  const [savedExams, setSavedExams] = useState<any[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<any>(null);

  // Cargar datos de usuario al iniciar
  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      setIsLoggedIn(true);
      setUser(JSON.parse(userData));
      setCurrentPage("home");
    }
  }, []);

  const handleLogin = (userData: any) => {
    setIsLoggedIn(true);
    setUser(userData);
    setCurrentPage("home");
    toast.success("¡Inicio de sesión exitoso!", {
      description: `Bienvenido de vuelta, ${userData?.nombre || 'Usuario'}.`,
    });
  };

  const handleGenerateExam = (data: any) => {
    setExamData(data);
    setCurrentPage("preview");
    toast.success("¡Examen generado!", {
      description: "Tu examen ha sido creado y está listo para previsualizar.",
    });
  };

  const handleSaveExam = async (data: any) => {
    try {
      // LLAMADA AL BACKEND  PARA GUARDAR EXAMEN
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:8000/api/exams/save', { //<---api
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          ...data,
          usuario_id: user?.id,
          fechaCreacion: new Date().toISOString()
        })
      });

      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }

      const savedExam = await response.json();

      // Actualizar lista local de exámenes
      setSavedExams(prev => [...prev, savedExam]);
      
      toast.success("¡Examen guardado exitosamente!", {
        description: "Tu examen ha sido guardado y está listo para usarse.",
      });
      
      // Redirigir al home después de guardar
      setTimeout(() => {
        setCurrentPage("home");
      }, 1500);

    } catch (error) {
      console.error('Error guardando examen:', error);
      toast.error("Error al guardar el examen", {
        description: "Por favor, intenta nuevamente.",
      });
    }
  };

  const handleNavigate = (page: string) => {
    if (page === "login") {
      handleLogout();
    } else {
      setCurrentPage(page);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setCurrentPage("login");
    toast.info("Sesión cerrada", {
      description: "Has cerrado sesión exitosamente.",
    });
  };

  // Si no está logueado y trata de acceder a páginas protegidas, redirigir a login
  if (!isLoggedIn && !["login", "register"].includes(currentPage)) {
    return (
      <>
        <Toaster position="top-right" richColors />
        <LoginMockup 
          onLogin={handleLogin} 
          onNavigate={handleNavigate}
        />
      </>
    );
  }

  return (
    <>
      <Toaster position="top-right" richColors />
      <div className="min-h-screen">
        {/* Development Navigation Bar - Only visible in mockup */}
        <div className="bg-white border-b sticky top-0 z-50 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 py-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 overflow-x-auto">
                <span className="text-xs text-gray-500 mr-2">Dev Navigation:</span>
                {[
                  { id: 'login', label: '1. Login' },
                  { id: 'register', label: '2. Registro' },
                  { id: 'home', label: '3. Inicio' },
                  { id: 'generator', label: '4. Generador' },
                  { id: 'preview', label: '5. Previsualización' },
                  { id: 'dashboard', label: '6. Dashboard' },
                ].map((page) => (
                  <button
                    key={page.id}
                    onClick={() => setCurrentPage(page.id)}
                    className={`px-3 py-1 text-xs rounded-md transition-colors whitespace-nowrap ${
                      currentPage === page.id
                        ? 'bg-indigo-100 text-indigo-700 font-medium'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {page.label}
                  </button>
                ))}
              </div>
              
              {/* User Status */}
              <div className="flex items-center gap-4">
                {isLoggedIn && user && (
                  <span className="text-xs text-gray-600">
                    Usuario: <span className="font-medium text-green-600">{user.nombre}</span>
                  </span>
                )}
                <span className="text-xs text-gray-600">
                  Estado: {isLoggedIn ? 
                    <span className="text-green-600 font-medium">Logueado</span> : 
                    <span className="text-red-600 font-medium">No logueado</span>
                  }
                </span>
                {isLoggedIn && (
                  <button
                    onClick={handleLogout}
                    className="px-3 py-1 text-xs bg-red-100 text-red-700 rounded-md hover:bg-red-200 transition-colors"
                  >
                    Cerrar Sesión
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        {currentPage === "login" && (
          <LoginMockup 
            onLogin={handleLogin} 
            onNavigate={handleNavigate}
          />
        )}
        {currentPage === "register" && (
          <RegisterMockup onNavigate={handleNavigate} />
        )}
        {currentPage === "home" && (
          <ExamListMockup 
            onNavigate={handleNavigate} 
            savedExams={savedExams}
          />
        )}
        {currentPage === "generator" && (
          <ExamGeneratorMockup 
            onGenerateExam={handleGenerateExam}
            onNavigate={handleNavigate}
          />
        )}
        {currentPage === "preview" && (
          <ExamPreviewMockup 
            examData={examData}
            onSave={handleSaveExam}
            onNavigate={handleNavigate}
          />
        )}
        {currentPage === "dashboard" && <DashboardMockup />}
      </div>
    </>
  );
}