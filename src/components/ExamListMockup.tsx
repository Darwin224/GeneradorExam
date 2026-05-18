import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { 
  GraduationCap,
  Home,
  BarChart3,
  FileStack,
  ChevronDown,
  LogOut,
  User,
  Plus,
  FileText,
  Calendar,
  Clock,
  Edit3,
  Eye,
  Trash2,
  Search
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Input } from "./ui/input";

interface ExamListMockupProps {
  onNavigate: (page: string) => void;
  savedExams: any[];
}

export function ExamListMockup({ onNavigate, savedExams }: ExamListMockupProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
                  <GraduationCap className="h-6 w-6 text-white" />
                </div>
                <span className="font-bold text-xl bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  ExamAI
                </span>
              </div>

              {/* Navigation Menu */}
              <nav className="hidden md:flex items-center gap-1">
                <Button 
                  variant="ghost" 
                  className="gap-2 bg-indigo-50 text-indigo-700"
                >
                  <Home className="h-4 w-4" />
                  Inicio
                </Button>
                <Button 
                  variant="ghost" 
                  className="gap-2"
                  onClick={() => onNavigate('generator')}
                >
                  <FileStack className="h-4 w-4" />
                  Mis Exámenes
                </Button>
                <Button variant="ghost" className="gap-2">
                  <BarChart3 className="h-4 w-4" />
                  Reportes
                </Button>
              </nav>
            </div>

            {/* User Profile */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-2">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-indigo-100 text-indigo-700">
                      JP
                    </AvatarFallback>
                  </Avatar>
                  <div className="hidden sm:block text-left">
                    <p className="text-sm font-medium">Dr. Juan Pérez</p>
                    <p className="text-xs text-gray-500">Profesor</p>
                  </div>
                  <ChevronDown className="h-4 w-4 text-gray-500" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem>
                  <User className="h-4 w-4 mr-2" />
                  Mi Perfil
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-red-600">
                  <LogOut className="h-4 w-4 mr-2" />
                  Cerrar Sesión
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Mis Exámenes</h1>
            <p className="text-gray-600 mt-1">Gestiona y visualiza todos tus exámenes generados</p>
          </div>
          <Button 
            className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 gap-2"
            onClick={() => onNavigate('generator')}
          >
            <Plus className="h-5 w-5" />
            Nuevo Examen
          </Button>
        </div>

        {/* Search and Filter */}
        <Card className="p-4 mb-6">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                placeholder="Buscar exámenes por materia, temática..."
                className="pl-10"
              />
            </div>
            <Button variant="outline">Filtrar</Button>
          </div>
        </Card>

        {/* Exams List */}
        <div className="space-y-4">
          {savedExams.length === 0 ? (
            <Card className="p-12 text-center">
              <div className="flex flex-col items-center gap-4">
                <div className="h-20 w-20 rounded-full bg-gray-100 flex items-center justify-center">
                  <FileText className="h-10 w-10 text-gray-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">No hay exámenes generados</h3>
                  <p className="text-gray-600 mb-4">Comienza creando tu primer examen con IA</p>
                  <Button 
                    className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 gap-2"
                    onClick={() => onNavigate('generator')}
                  >
                    <Plus className="h-5 w-5" />
                    Crear Primer Examen
                  </Button>
                </div>
              </div>
            </Card>
          ) : (
            savedExams.map((exam, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center flex-shrink-0">
                        <FileText className="h-6 w-6 text-indigo-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-2">{exam.materia} - {exam.tematica}</h3>
                        <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600 mb-3">
                          <div className="flex items-center gap-1">
                            <FileText className="h-4 w-4" />
                            <span>{exam.cantidadPreguntas} preguntas</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            <span>Creado: {exam.fechaCreacion}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 flex-wrap mb-2">
                          {exam.tiposArray && exam.tiposArray.length > 0 ? (
                            exam.tiposArray.map((tipo: string, idx: number) => {
                              const tipoLabels: any = {
                                'multiple': 'Opción Múltiple',
                                'true-false': 'Verdadero/Falso',
                                'completacion': 'Completación'
                              };
                              return (
                                <Badge key={idx} variant="outline" className="text-xs bg-indigo-50 text-indigo-700 border-indigo-200">
                                  {tipoLabels[tipo] || tipo}
                                </Badge>
                              );
                            })
                          ) : exam.tipoPreguntas && (
                            <Badge variant="outline" className="text-xs bg-indigo-50 text-indigo-700 border-indigo-200">
                              {exam.tipoPreguntas}
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className="bg-green-100 text-green-700 text-xs">
                            Completado
                          </Badge>
                          <span className="text-xs text-gray-500">
                            Archivo: {exam.archivo}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="gap-2"
                      onClick={() => onNavigate('preview')}
                    >
                      <Eye className="h-4 w-4" />
                      Ver
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="gap-2"
                    >
                      <Edit3 className="h-4 w-4" />
                      Editar
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>

        {/* Quick Stats */}
        {savedExams.length > 0 && (
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <Card className="p-6">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-lg bg-indigo-100 flex items-center justify-center">
                  <FileText className="h-6 w-6 text-indigo-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total de Exámenes</p>
                  <p className="text-2xl font-bold text-gray-900">{savedExams.length}</p>
                </div>
              </div>
            </Card>
            <Card className="p-6">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-lg bg-purple-100 flex items-center justify-center">
                  <Clock className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Este Mes</p>
                  <p className="text-2xl font-bold text-gray-900">{savedExams.length}</p>
                </div>
              </div>
            </Card>
            <Card className="p-6">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center">
                  <BarChart3 className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Más Usada</p>
                  <p className="text-lg font-bold text-gray-900">{savedExams[0]?.materia || 'N/A'}</p>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
