import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Calendar } from "./ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "./ui/popover";
import { Avatar, AvatarFallback } from "./ui/avatar";
import {
  GraduationCap,
  TrendingUp,
  Users,
  Calendar as CalendarIcon,
  Download,
  FileText,
  Cake,
  ChevronDown,
  LogOut,
  User,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const countryData = [
  { name: "México", value: 450, color: "#6366f1" },
  { name: "España", value: 280, color: "#8b5cf6" },
  { name: "Argentina", value: 210, color: "#ec4899" },
  { name: "Colombia", value: 180, color: "#f59e0b" },
  { name: "Perú", value: 150, color: "#10b981" },
  { name: "Chile", value: 120, color: "#3b82f6" },
  { name: "Otros", value: 90, color: "#6b7280" },
];

const temasPopularesData = [
  { tema: "Análisis de Sistemas", cantidad: 345 },
  { tema: "Cálculo I", cantidad: 298 },
  { tema: "Programación", cantidad: 276 },
  { tema: "Bases de Datos", cantidad: 234 },
  { tema: "Redes", cantidad: 198 },
  { tema: "Inteligencia Artificial", cantidad: 187 },
  { tema: "Álgebra", cantidad: 165 },
];

const temasMenosUsadosData = [
  { tema: "Teoría de Grafos", cantidad: 23 },
  { tema: "Compiladores", cantidad: 31 },
  { tema: "Sistemas Distribuidos", cantidad: 42 },
  { tema: "Computación Cuántica", cantidad: 48 },
  { tema: "Criptografía", cantidad: 56 },
];

export function DashboardMockup() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <div>
                <span className="font-bold text-xl bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  ExamAI
                </span>
                <p className="text-xs text-gray-500">
                  Panel de Gerencia
                </p>
              </div>
            </div>

            {/* User Profile */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-2">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-purple-100 text-purple-700">
                      GM
                    </AvatarFallback>
                  </Avatar>
                  <div className="hidden sm:block text-left">
                    <p className="text-sm font-medium">
                      Gerente Master
                    </p>
                    <p className="text-xs text-gray-500">
                      Administrador
                    </p>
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

      {/* Main Title */}
      <div className="bg-white border-b">
        <div className="px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Dashboard de Reportería
              </h1>
              <p className="text-gray-600 mt-1">
                Análisis general de usuarios y temas del sistema
              </p>
            </div>
            <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 gap-2 h-11">
              <Download className="h-5 w-5" />
              Generar PDF de Reporte
            </Button>
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-7xl mx-auto">
        {/* Filters */}
        <Card className="p-6 mb-8">
          <div className="flex flex-wrap items-end gap-4">
            <div className="flex-1 min-w-[200px]">
              <h3 className="font-semibold text-gray-900 mb-4">
                Filtros de Análisis
              </h3>
            </div>
          </div>
          <div className="flex flex-wrap items-end gap-4">
            <div className="min-w-[200px]">
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Fecha Inicial
              </label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start h-11"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    01/01/2025
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className="w-auto p-0"
                  align="start"
                >
                  <Calendar mode="single" />
                </PopoverContent>
              </Popover>
            </div>

            <div className="min-w-[200px]">
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Fecha Final
              </label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start h-11"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    26/10/2025
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className="w-auto p-0"
                  align="start"
                >
                  <Calendar mode="single" />
                </PopoverContent>
              </Popover>
            </div>

            <div className="min-w-[200px]">
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                País
              </label>
              <Select defaultValue="all">
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="Todos los países" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">
                    Todos los países
                  </SelectItem>
                  <SelectItem value="mx">México</SelectItem>
                  <SelectItem value="es">España</SelectItem>
                  <SelectItem value="ar">Argentina</SelectItem>
                  <SelectItem value="co">Colombia</SelectItem>
                  <SelectItem value="pe">Perú</SelectItem>
                  <SelectItem value="cl">Chile</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button className="bg-indigo-600 hover:bg-indigo-700 h-11 px-8">
              Aplicar Filtros
            </Button>
          </div>
        </Card>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card className="p-8">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm text-gray-600 mb-2">
                  Cantidad Total de Usuarios
                </p>
                <p className="text-5xl font-bold text-gray-900 mb-3">
                  2,478
                </p>
                <div className="flex items-center gap-2">
                  <Badge className="bg-green-100 text-green-700 gap-1">
                    <TrendingUp className="h-3 w-3" />
                    +18.2%
                  </Badge>
                  <span className="text-sm text-gray-500">
                    vs período anterior
                  </span>
                </div>
              </div>
              <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-indigo-100 to-indigo-200 flex items-center justify-center">
                <Users className="h-10 w-10 text-indigo-600" />
              </div>
            </div>
          </Card>

          <Card className="p-8">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm text-gray-600 mb-2">
                  Exámenes Promedio por Usuario
                </p>
                <p className="text-5xl font-bold text-gray-900 mb-3">
                  3.8
                </p>
                <div className="flex items-center gap-2">
                  <Badge className="bg-blue-100 text-blue-700 gap-1">
                    <TrendingUp className="h-3 w-3" />
                    +12.5%
                  </Badge>
                  <span className="text-sm text-gray-500">
                    vs período anterior
                  </span>
                </div>
              </div>
              <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-purple-100 to-purple-200 flex items-center justify-center">
                <FileText className="h-10 w-10 text-purple-600" />
              </div>
            </div>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Usuarios por País */}
          <Card className="p-6">
            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-indigo-600"></div>
                Usuarios por País
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                Distribución geográfica de usuarios registrados
              </p>
            </div>
            <div className="flex items-center justify-center">
              <ResponsiveContainer width="100%" height={320}>
                <PieChart>
                  <Pie
                    data={countryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) =>
                      `${name} ${(percent * 100).toFixed(0)}%`
                    }
                    outerRadius={110}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {countryData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.color}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {countryData.map((country, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 text-sm"
                >
                  <div
                    className="h-3 w-3 rounded-sm"
                    style={{ backgroundColor: country.color }}
                  ></div>
                  <span className="text-gray-700">
                    {country.name}: {country.value}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          {/* Temas Más Utilizados */}
          <Card className="p-6">
            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-green-600"></div>
                Temas Más Utilizados
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                Top 7 de temáticas con mayor actividad
              </p>
            </div>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart
                data={temasPopularesData}
                layout="horizontal"
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#e5e7eb"
                />
                <XAxis type="number" stroke="#6b7280" />
                <YAxis
                  dataKey="tema"
                  type="category"
                  width={150}
                  stroke="#6b7280"
                  tick={{ fontSize: 12 }}
                />
                <Tooltip />
                <Bar
                  dataKey="cantidad"
                  fill="#10b981"
                  name="Cantidad de Usuarios"
                  radius={[0, 8, 8, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Temas Menos Utilizados */}
        <Card className="p-6 mb-8">
          <div className="mb-6">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-amber-600"></div>
              Temas Menos Utilizados
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              Temáticas con menor actividad que podrían requerir
              atención
            </p>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={temasMenosUsadosData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#e5e7eb"
              />
              <XAxis
                dataKey="tema"
                stroke="#6b7280"
                angle={-15}
                textAnchor="end"
                height={80}
                tick={{ fontSize: 12 }}
              />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Legend />
              <Bar
                dataKey="cantidad"
                fill="#f59e0b"
                name="Cantidad de Usuarios"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Summary and Export */}
        <Card className="p-8 bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <FileText className="h-6 w-6 text-indigo-600" />
                <h3 className="font-semibold text-gray-900 text-lg">
                  Resumen del Reporte
                </h3>
              </div>
              <p className="text-gray-700 mb-4">
                Este reporte contiene análisis detallado de{" "}
                {countryData.reduce(
                  (acc, c) => acc + c.value,
                  0,
                )}{" "}
                usuarios distribuidos en {countryData.length}{" "}
                países, con información sobre{" "}
                {temasPopularesData.length +
                  temasMenosUsadosData.length}{" "}
                temáticas diferentes.
              </p>
              <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <CalendarIcon className="h-4 w-4" />
                  <span>Período: 01/01/2025 - 26/10/2025</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  <span>Total usuarios: 2,478</span>
                </div>
              </div>
            </div>
            <Button
              size="lg"
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 gap-2 h-14 px-8 shadow-lg"
            >
              <Download className="h-5 w-5" />
              Generar PDF de Reporte
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}