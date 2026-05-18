import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Slider } from "./ui/slider";
import { 
  Upload,
  FileText,
  Trash2,
  Sparkles
} from "lucide-react";
import { SetStateAction, useState } from "react";

interface ExamGeneratorMockupProps {
  onGenerateExam?: (examData: any) => void;
  onNavigate?: (page: string) => void;
}

export function ExamGeneratorMockup({ onGenerateExam, onNavigate }: ExamGeneratorMockupProps) {
  const [materia, setMateria] = useState("");
  const [tematica, setTematica] = useState("");
  const [cantidadPreguntas, setCantidadPreguntas] = useState(10);
  const [tipoPreguntas, setTipoPreguntas] = useState("mixto");
  const [archivos, setArchivos] = useState<File[]>([]);
  const [textoContexto, setTextoContexto] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      setArchivos(Array.from(files));
    }
  };

  const removeFile = (index: number) => {
    setArchivos(archivos.filter((_, i) => i !== index));
  };

  const handleGenerateExam = async () => {
    if (!materia || !tematica) {
      alert("Por favor, completa los campos obligatorios");
      return;
    }

    setIsGenerating(true);

    try {
      // 🚀 LLAMADA AL BACKEND REAL PARA GENERAR EXAMEN
      const formData = new FormData();
      
      // Agregar campos del formulario
      formData.append('materia', materia);
      formData.append('tematica', tematica);
      formData.append('cantidad_preguntas', cantidadPreguntas.toString());
      formData.append('tipo_preguntas', tipoPreguntas);
      formData.append('texto_contexto', textoContexto);
      
      // Agregar archivos
      archivos.forEach((archivo) => {
        formData.append(`archivos`, archivo);
      });

      const API_BASE_URL = "http://localhost:8000/api";
      const response = await fetch(`${API_BASE_URL}/exams/generate`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }

      const examData = await response.json();

      // ✅ Éxito - pasar datos al componente padre
      if (onGenerateExam) {
        onGenerateExam({
          ...examData,
          materia,
          tematica,
          cantidadPreguntas,
          tipoPreguntas
        });
      }

    } catch (error) {
      console.error('Error generando examen:', error);
      alert('Error al generar el examen. Por favor, intenta nuevamente.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-gray-900">Generador de Exámenes</h1>
                <p className="text-sm text-gray-500">Crea exámenes personalizados con IA</p>
              </div>
            </div>
            <Button 
              variant="outline"
              onClick={() => onNavigate?.('home')}
            >
              Volver al Inicio
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Information Card */}
            <Card className="p-6">
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="materia" className="text-base">Materia *</Label>
                  <Input
                    id="materia"
                    placeholder="Ej: Matemáticas, Historia, Programación, Física, Química..."
                    value={materia}
                    onChange={(e) => setMateria(e.target.value)}
                    className="h-12"
                  />
                  <p className="text-sm text-gray-500">
                    Escribe el nombre de la materia o área de conocimiento
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="tematica" className="text-base">Temática o Unidad *</Label>
                  <Input
                    id="tematica"
                    placeholder="Ej: Álgebra Lineal, Segunda Guerra Mundial, Python Básico, Leyes de Newton..."
                    value={tematica}
                    onChange={(e) => setTematica(e.target.value)}
                    className="h-12"
                  />
                  <p className="text-sm text-gray-500">
                    Especifica el tema específico o unidad de aprendizaje
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contexto" className="text-base">Contexto Adicional</Label>
                  <Textarea
                    id="contexto"
                    placeholder="Proporciona información adicional, conceptos clave, objetivos de aprendizaje..."
                    value={textoContexto}
                    onChange={(e) => setTextoContexto(e.target.value)}
                    rows={4}
                  />
                  <p className="text-sm text-gray-500">
                    Esta información ayudará a la IA a generar preguntas más precisas.
                  </p>
                </div>
              </div>
            </Card>

            {/* File Upload Card */}
            <Card className="p-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Upload className="h-5 w-5 text-gray-600" />
                  <Label className="text-base">Material de Referencia</Label>
                </div>
                
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-2">
                    Arrastra tus archivos aquí o haz clic para seleccionar
                  </p>
                  <p className="text-sm text-gray-500 mb-4">
                    Formatos soportados: PDF, DOC, DOCX, TXT (Máx. 10MB por archivo)
                  </p>
                  <Input
                    type="file"
                    multiple
                    accept=".pdf,.doc,.docx,.txt"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="file-upload"
                  />
                  <Label
                    htmlFor="file-upload"
                    className="cursor-pointer bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 inline-block"
                  >
                    Seleccionar Archivos
                  </Label>
                </div>

                {/* File List */}
                {archivos.length > 0 && (
                  <div className="space-y-2">
                    <Label>Archivos seleccionados:</Label>
                    {archivos.map((archivo, index) => (
                      <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                        <div className="flex items-center gap-3">
                          <FileText className="h-5 w-5 text-gray-600" />
                          <span className="text-sm font-medium">{archivo.name}</span>
                          <Badge variant="outline" className="text-xs">
                            {(archivo.size / 1024 / 1024).toFixed(2)} MB
                          </Badge>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFile(index)}
                        >
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </Card>
          </div>

          {/* Configuration Sidebar */}
          <div className="space-y-6">
            {/* Exam Settings Card */}
            <Card className="p-6">
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-base">Cantidad de Preguntas</Label>
                    <Badge variant="secondary">{cantidadPreguntas}</Badge>
                  </div>
                  <Slider
                    value={[cantidadPreguntas]}
                    onValueChange={(value: SetStateAction<number>[]) => setCantidadPreguntas(value[0])}
                    max={50}
                    min={5}
                    step={1}
                    className="my-4"
                  />
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>5</span>
                    <span>25</span>
                    <span>50</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-base">Tipo de Preguntas</Label>
                  <Select value={tipoPreguntas} onValueChange={setTipoPreguntas}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="mixto">Mixto (Recomendado)</SelectItem>
                      <SelectItem value="opcion_multiple">Opción Múltiple</SelectItem>
                      <SelectItem value="verdadero_falso">Verdadero/Falso</SelectItem>
                      <SelectItem value="completacion">Completación</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </Card>

            {/* Generate Button Card */}
            <Card className="p-6 bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-white border border-indigo-200 flex items-center justify-center">
                    <Sparkles className="h-5 w-5 text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Listo para generar</h3>
                    <p className="text-sm text-gray-600">Crea tu examen personalizado</p>
                  </div>
                </div>

                <Button 
                  className="w-full h-12 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
                  onClick={handleGenerateExam}
                  disabled={isGenerating || !materia || !tematica}
                >
                  {isGenerating ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Generando Examen...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 mr-2" />
                      Generar Examen
                    </>
                  )}
                </Button>

                <div className="text-xs text-gray-500 text-center">
                  Al generar, aceptas nuestros términos de servicio y política de privacidad.
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}