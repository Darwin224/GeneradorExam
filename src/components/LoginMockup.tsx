import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";
import { GraduationCap, Mail, Lock, AlertCircle } from "lucide-react";
import { useState } from "react";

interface LoginMockupProps {
  onLogin?: (userData: any) => void;
  onNavigate?: (page: string) => void;
}

export function LoginMockup({ onLogin, onNavigate }: LoginMockupProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  
  const API_BASE_URL = "http://localhost:8000/api"; // <-- api del back real 

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    
    if (value && !validateEmail(value)) {
      setEmailError("Por favor, ingresa un correo electrónico válido");
    } else {
      setEmailError("");
    }
  };

  const handleLogin = async () => {
    setIsLoading(true);
    setEmailError("");
    setPasswordError("");

    // Validaciones básicas
    if (!email) {
      setEmailError("El correo electrónico es requerido");
      setIsLoading(false);
      return;
    }
    
    if (!password) {
      setPasswordError("La contraseña es requerida");
      setIsLoading(false);
      return;
    }
    
    if (!validateEmail(email)) {
      setEmailError("Por favor, ingresa un correo electrónico válido");
      setIsLoading(false);
      return;
    }

    try {
      //LLAMADA AL BACKEND 
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email,
          password: password,
          remember_me: rememberMe
        })
      });

      const data = await response.json();

      if (response.ok) {
        // Login exitoso
        if (rememberMe) {
          localStorage.setItem('rememberedEmail', email);
        }
        
        // Guardar token y datos de usuario
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        
        if (onLogin) {
          onLogin(data.user);
        }
      } else {
        //  Error del backend
        setPasswordError(data.message || "Credenciales incorrectas");
      }
    } catch (error) {
      //  Error de conexión
      setPasswordError("Error de conexión con el servidor");
      console.error('Error en login:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center">
        {/* Left Side - Branding */}
        <div className="hidden lg:flex flex-col justify-center space-y-6 p-12">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
              <GraduationCap className="h-7 w-7 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              ExamAI
            </span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900">
            Generador de Exámenes con IA
          </h1>
          <p className="text-xl text-gray-600">
            Crea exámenes personalizados en minutos utilizando inteligencia artificial avanzada
          </p>
          
          <div className="space-y-4 pt-4">
            <div className="flex items-start gap-3">
              <div className="h-6 w-6 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <div className="h-2 w-2 rounded-full bg-indigo-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Generación automática</h3>
                <p className="text-sm text-gray-600">Carga PDFs y genera exámenes al instante</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="h-6 w-6 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <div className="h-2 w-2 rounded-full bg-purple-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Personalización total</h3>
                <p className="text-sm text-gray-600">Ajusta parámetros y edita preguntas</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
          <div className="flex lg:hidden items-center gap-3 mb-8">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              ExamAI
            </span>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold text-gray-900">Iniciar Sesión</h2>
              <p className="text-gray-600">Ingresa tus credenciales para continuar</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Correo Electrónico</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="correo@ejemplo.com"
                    className={`pl-10 h-12 ${emailError ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                    value={email}
                    onChange={handleEmailChange}
                    disabled={isLoading}
                  />
                  {emailError && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      <AlertCircle className="h-5 w-5 text-red-500" />
                    </div>
                  )}
                </div>
                {emailError && (
                  <p className="text-sm text-red-600 flex items-center gap-1">
                    {emailError}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Contraseña</Label>
                  <a href="#" className="text-sm text-indigo-600 hover:text-indigo-700">
                    ¿Olvidaste tu contraseña?
                  </a>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    className={`pl-10 h-12 ${passwordError ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isLoading}
                  />
                  {passwordError && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      <AlertCircle className="h-5 w-5 text-red-500" />
                    </div>
                  )}
                </div>
                {passwordError && (
                  <p className="text-sm text-red-600 flex items-center gap-1">
                    {passwordError}
                  </p>
                )}
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="remember" 
                  checked={rememberMe}
                  onCheckedChange={() => setRememberMe(!rememberMe)}
                  disabled={isLoading} 
                />
                <label
                  htmlFor="remember"
                  className="text-sm text-gray-700 cursor-pointer select-none"
                >
                  Recordar mi sesión
                </label>
              </div>

              <Button 
                className="w-full h-12 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
                onClick={handleLogin}
                disabled={isLoading}
              >
                {isLoading ? "Iniciando sesión..." : "Iniciar Sesión"}
              </Button>

              <div className="text-center text-sm text-gray-600">
                ¿No tienes una cuenta?{" "}
                <button 
                  onClick={() => onNavigate?.('register')}
                  className="text-indigo-600 hover:text-indigo-700 font-semibold"
                  disabled={isLoading}
                >
                  Regístrate aquí
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}