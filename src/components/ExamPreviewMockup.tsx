import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { 
  GraduationCap,
  Download,
  Edit3,
  Save,
  Trash2,
  Plus,
  FileText,
  CheckCircle2
} from "lucide-react";
import { useState, useEffect } from "react";

interface ExamPreviewMockupProps {
  examData?: any;
  onSave?: (data: any) => void;
  onNavigate?: (page: string) => void;
}

interface Question {
  tipo_pregunta: string;
  pregunta: string;
  respuesta_correcta: string;
}

export function ExamPreviewMockup({ examData, onSave, onNavigate }: ExamPreviewMockupProps) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [examTitle, setExamTitle] = useState("");
  const [profesor, setProfesor] = useState("");
  const [fecha, setFecha] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  // Cargar datos del examen cuando el componente se monta
  useEffect(() => {
    if (examData) {
      setQuestions(examData.examen || []);
      setExamTitle(examData.titulo || `Examen - ${examData.materia || 'Sin título'}`);
      setProfesor(examData.profesor || "Dr. Juan Pérez García");
      setFecha(examData.fecha || new Date().toISOString().split('T')[0]);
    }
  }, [examData]);

  const getTipoLabel = (tipo: string) => {
    const tipos: any = {
      'opcion_multiple': 'Opción Múltiple',
      'verdadero_falso': 'Verdadero/Falso',
      'completacion': 'Completación'
    };
    return tipos[tipo] || tipo;
  };

  const getBadgeColor = (tipo: string) => {
    const colors: any = {
      'opcion_multiple': 'bg-indigo-100 text-indigo-700',
      'verdadero_falso': 'bg-purple-100 text-purple-700',
      'completacion': 'bg-amber-100 text-amber-700'
    };
    return colors[tipo] || 'bg-gray-100 text-gray-700';
  };

  const handleSave = async () => {
    if (!onSave) return;
    
    setIsSaving(true);

    try {
      const updatedExamData = {
        ...examData,
        examen: questions,
        titulo: examTitle,
        profesor: profesor,
        fecha: fecha,
        cantidadPreguntas: questions.length,
        estado: "guardado"
      };

      // LLama AL BACKEND  PARA GUARDAR
      const token = localStorage.getItem('token');
      const API_BASE_URL = "http://localhost:8000/api"; //<---api
      const response = await fetch(`${API_BASE_URL}/exams/save`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(updatedExamData)
      });

      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }

      const savedExam = await response.json();

      //  pasar datos al componente padre
      onSave(savedExam);

    } catch (error) {
      console.error('Error guardando examen:', error);
      alert('Error al guardar el examen. Por favor, intenta nuevamente.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleAddQuestion = () => {
    const newQuestion: Question = {
      tipo_pregunta: 'opcion_multiple',
      pregunta: 'Nueva pregunta\nA) Opción A\nB) Opción B\nC) Opción C\nD) Opción D',
      respuesta_correcta: 'A'
    };
    setQuestions([...questions, newQuestion]);
    setEditingIndex(questions.length);
  };

  const handleEditQuestion = (index: number) => {
    setEditingIndex(index);
  };

  const handleDeleteQuestion = (index: number) => {
    const newQuestions = questions.filter((_, i) => i !== index);
    setQuestions(newQuestions);
    if (editingIndex === index) {
      setEditingIndex(null);
    }
  };

  const handleUpdateQuestion = (index: number, field: string, value: string) => {
    const newQuestions = [...questions];
    newQuestions[index] = {
      ...newQuestions[index],
      [field]: value
    };
    setQuestions(newQuestions);
  };

  // Función para exportar a PDF
  const exportToPDF = () => {
    const content = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>${examTitle}</title>
          <meta charset="UTF-8">
          <style>
            body { 
              font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
              margin: 40px; 
              line-height: 1.6;
              color: #333;
            }
            .header { 
              text-align: center; 
              margin-bottom: 40px;
              border-bottom: 2px solid #4f46e5;
              padding-bottom: 20px;
            }
            .header h1 {
              color: #4f46e5;
              margin-bottom: 10px;
            }
            .exam-info {
              display: flex;
              justify-content: space-between;
              margin-top: 20px;
              flex-wrap: wrap;
            }
            .question { 
              margin-bottom: 30px; 
              page-break-inside: avoid;
            }
            .question-number {
              font-weight: bold;
              color: #4f46e5;
              margin-bottom: 8px;
            }
            .options { 
              margin-left: 20px; 
              margin-bottom: 15px;
            }
            .correct-answer { 
              background-color: #f0f9ff; 
              padding: 12px; 
              margin-top: 10px;
              border-left: 4px solid #10b981;
            }
            @media print {
              body { margin: 20px; }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>${examTitle}</h1>
            <div class="exam-info">
              <div><strong>Profesor:</strong> ${profesor}</div>
              <div><strong>Fecha:</strong> ${fecha}</div>
              <div><strong>Total de preguntas:</strong> ${questions.length}</div>
            </div>
          </div>
          
          <div class="instructions">
            <p><strong>Instrucciones:</strong> Lee cuidadosamente cada pregunta antes de responder.</p>
          </div>

          ${questions.map((question, index) => {
            const questionLines = question.pregunta.split('\n');
            const questionText = questionLines[0];
            const options = questionLines.slice(1);
            
            return `
              <div class="question">
                <div class="question-number">${index + 1}. ${questionText}</div>
                ${options.length > 0 ? 
                  `<div class="options">${options.map(opt => `<div>${opt}</div>`).join('')}</div>` : 
                  ''}
                <div class="correct-answer">
                  <strong>Respuesta correcta:</strong> ${question.respuesta_correcta}
                </div>
              </div>
            `;
          }).join('')}
        </body>
      </html>
    `;

    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(content);
      printWindow.document.close();
      
      setTimeout(() => {
        printWindow.print();
      }, 250);
    }
  };

  const renderQuestion = (question: Question, index: number) => {
    const isEditing = editingIndex === index;
    const questionLines = question.pregunta.split('\n');
    const questionText = questionLines[0];
    const options = questionLines.slice(1);

    return (
      <Card key={index} className="p-6 hover:shadow-md transition-shadow">
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex gap-3 flex-1">
              <Badge className={`${getBadgeColor(question.tipo_pregunta)} flex-shrink-0`}>
                {getTipoLabel(question.tipo_pregunta)}
              </Badge>
              <div className="flex-1">
                <div className="flex items-start gap-2">
                  <span className="font-semibold text-gray-900">{index + 1}.</span>
                  {isEditing ? (
                    <div className="flex-1 space-y-2">
                      <Textarea
                        value={questionText}
                        onChange={(e) => {
                          const newQuestion = e.target.value + '\n' + options.join('\n');
                          handleUpdateQuestion(index, 'pregunta', newQuestion);
                        }}
                        className="flex-1 resize-none focus-visible:ring-1"
                        rows={2}
                        placeholder="Escribe la pregunta aquí..."
                      />
                      {question.tipo_pregunta === 'opcion_multiple' && (
                        <div className="space-y-2 ml-4">
                          {options.map((option, optIndex) => (
                            <Input
                              key={optIndex}
                              value={option}
                              onChange={(e) => {
                                const newOptions = [...options];
                                newOptions[optIndex] = e.target.value;
                                const newQuestion = questionText + '\n' + newOptions.join('\n');
                                handleUpdateQuestion(index, 'pregunta', newQuestion);
                              }}
                              placeholder={`Opción ${String.fromCharCode(65 + optIndex)}`}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 mb-2">{questionText}</p>
                      {options.length > 0 && (
                        <div className="space-y-1 ml-4">
                          {options.map((option, optIndex) => (
                            <p key={optIndex} className="text-gray-700">{option}</p>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="flex gap-1 flex-shrink-0">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => isEditing ? setEditingIndex(null) : handleEditQuestion(index)}
              >
                <Edit3 className="h-4 w-4" />
              </Button>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => handleDeleteQuestion(index)}
              >
                <Trash2 className="h-4 w-4 text-red-600" />
              </Button>
            </div>
          </div>

          <div className="pl-8 pt-2 border-t">
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-700">Respuesta Correcta:</p>
              {isEditing ? (
                <div className="flex gap-2 items-center">
                  {question.tipo_pregunta === 'opcion_multiple' ? (
                    <select 
                      value={question.respuesta_correcta}
                      onChange={(e) => handleUpdateQuestion(index, 'respuesta_correcta', e.target.value)}
                      className="border rounded px-3 py-2"
                    >
                      {options.map((_, optIndex) => (
                        <option key={optIndex} value={String.fromCharCode(65 + optIndex)}>
                          {String.fromCharCode(65 + optIndex)}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <Input
                      value={question.respuesta_correcta}
                      onChange={(e) => handleUpdateQuestion(index, 'respuesta_correcta', e.target.value)}
                      className="max-w-xs"
                      placeholder="Respuesta correcta..."
                    />
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded px-3 py-2 max-w-xs">
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  <span className="text-gray-700"><strong>{question.respuesta_correcta}</strong></span>
                </div>
              )}
            </div>
          </div>
        </div>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="font-bold text-gray-900">Previsualización de Examen</h1>
                  <Badge variant="secondary" className="bg-green-100 text-green-700">
                    Editable
                  </Badge>
                </div>
                <p className="text-sm text-gray-500">{examTitle}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="gap-2" onClick={exportToPDF}>
                <Download className="h-4 w-4" />
                Exportar PDF
              </Button>
              <Button 
                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 gap-2"
                onClick={handleSave}
                disabled={isSaving}
              >
                <Save className="h-4 w-4" />
                {isSaving ? "Guardando..." : "Guardar Cambios"}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Exam Header Card */}
        <Card className="p-8 mb-6 bg-white">
          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <Input
                  value={examTitle}
                  onChange={(e) => setExamTitle(e.target.value)}
                  className="text-2xl font-bold border-0 p-0 h-auto focus-visible:ring-0"
                />
                <div className="flex items-center gap-4 mt-4 flex-wrap">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <FileText className="h-4 w-4" />
                    <span>{examData?.tematica || 'Sin temática'}</span>
                  </div>
                  <Badge variant="outline">{questions.length} preguntas</Badge>
                  {Array.from(new Set(questions.map(q => q.tipo_pregunta))).map((tipo, index) => (
                    <Badge key={index} variant="outline" className="bg-indigo-50 text-indigo-700 border-indigo-200">
                      {getTipoLabel(tipo as string)}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            <Textarea
              value={`Instrucciones: Lee cuidadosamente cada pregunta antes de responder. Este examen contiene ${questions.length} preguntas de diferentes tipos.`}
              rows={2}
              className="resize-none"
              readOnly
            />

            <div className="flex items-center gap-4 text-sm">
              <span className="text-gray-600">Profesor:</span>
              <Input 
                value={profesor} 
                onChange={(e) => setProfesor(e.target.value)}
                className="max-w-xs h-9" 
              />
              <span className="text-gray-600">Fecha:</span>
              <Input 
                type="date" 
                value={fecha}
                onChange={(e) => setFecha(e.target.value)}
                className="max-w-xs h-9" 
              />
            </div>
          </div>
        </Card>

        {/* Questions Section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-gray-900">Preguntas del Examen</h2>
            <Button variant="outline" size="sm" className="gap-2" onClick={handleAddQuestion}>
              <Plus className="h-4 w-4" />
              Agregar Pregunta
            </Button>
          </div>

          {questions.map((question, index) => renderQuestion(question, index))}

          {/* Summary Card */}
          <Card className="p-6 bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h3 className="font-semibold text-gray-900">Resumen del Examen</h3>
                <div className="flex items-center gap-6 text-sm text-gray-600 flex-wrap">
                  <span>Total de preguntas: <strong className="text-gray-900">{questions.length}</strong></span>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span>Tipos:</span>
                    {Array.from(new Set(questions.map(q => q.tipo_pregunta))).map((tipo, index) => (
                      <Badge key={index} className="bg-indigo-100 text-indigo-700 text-xs">
                        {getTipoLabel(tipo as string)}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <Button 
                  variant="outline"
                  onClick={() => onNavigate?.('generator')}
                >
                  Volver al Generador
                </Button>
                <Button 
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 gap-2"
                  onClick={() => {
                    handleSave();
                    onNavigate?.('home');
                  }}
                  disabled={isSaving}
                >
                  <Save className="h-4 w-4" />
                  {isSaving ? "Guardando..." : "Guardar y Publicar"}
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}