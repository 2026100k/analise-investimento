"use client";

import { useState } from "react";
import { 
  TrendingUp, 
  CheckCircle, 
  ArrowRight, 
  Star,
  Shield,
  Zap,
  Users,
  Award,
  BarChart3,
  DollarSign,
  Target,
  Sparkles,
  Lock
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from "recharts";

// Tipos
interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
}

interface QuizResult {
  score: number;
  recommendation: string;
  plan: "pro" | "premium";
}

// Dados dos gráficos
const marketTrendData = [
  { month: "Jan", value: 4000, volume: 2400 },
  { month: "Fev", value: 3000, volume: 1398 },
  { month: "Mar", value: 5000, volume: 9800 },
  { month: "Abr", value: 4500, volume: 3908 },
  { month: "Mai", value: 6000, volume: 4800 },
  { month: "Jun", value: 5500, volume: 3800 },
  { month: "Jul", value: 7000, volume: 4300 },
  { month: "Ago", value: 6500, volume: 5200 },
  { month: "Set", value: 8000, volume: 6100 },
  { month: "Out", value: 7500, volume: 5800 },
  { month: "Nov", value: 9000, volume: 7200 },
  { month: "Dez", value: 8500, volume: 6800 }
];

const sectorPerformanceData = [
  { sector: "Tecnologia", return: 23.5 },
  { sector: "Saúde", return: 18.2 },
  { sector: "Financeiro", return: 15.8 },
  { sector: "Energia", return: 12.4 },
  { sector: "Consumo", return: 10.1 }
];

const portfolioAllocationData = [
  { name: "Ações", value: 45, color: "#3b82f6" },
  { name: "Renda Fixa", value: 30, color: "#10b981" },
  { name: "Fundos", value: 15, color: "#f59e0b" },
  { name: "Cripto", value: 10, color: "#8b5cf6" }
];

const volatilityData = [
  { day: "Seg", index: 98 },
  { day: "Ter", index: 102 },
  { day: "Qua", index: 95 },
  { day: "Qui", index: 108 },
  { day: "Sex", index: 105 }
];

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "Qual é o seu nível de experiência com investimentos?",
    options: [
      "Iniciante - Nunca investi antes",
      "Intermediário - Tenho alguns investimentos",
      "Avançado - Invisto regularmente",
      "Expert - Gerencio portfólio complexo"
    ]
  },
  {
    id: 2,
    question: "Qual é o seu objetivo principal com investimentos?",
    options: [
      "Aprender sobre o mercado financeiro",
      "Construir patrimônio a longo prazo",
      "Gerar renda passiva",
      "Maximizar retornos com análise avançada"
    ]
  },
  {
    id: 3,
    question: "Quanto você pretende investir mensalmente?",
    options: [
      "Menos de $500",
      "Entre $500 e $2.000",
      "Entre $2.000 e $5.000",
      "Mais de $5.000"
    ]
  },
  {
    id: 4,
    question: "Quais ferramentas são mais importantes para você?",
    options: [
      "Simulador de investimentos básico",
      "Gráficos e análise de mercado",
      "Alertas e notificações em tempo real",
      "Análise avançada com IA e recomendações personalizadas"
    ]
  }
];

export default function SalesPage() {
  const [currentStep, setCurrentStep] = useState<"landing" | "quiz" | "result" | "payment" | "dashboard">("landing");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [currency, setCurrency] = useState("USD");

  // Símbolos de moeda
  const currencySymbols: { [key: string]: string } = {
    USD: "$",
    EUR: "€",
    BRL: "R$",
    GBP: "£",
    JPY: "¥",
    CAD: "C$",
    AUD: "A$",
    CHF: "Fr"
  };

  // Calcular resultado do quiz
  const calculateResult = (finalAnswers: number[]): QuizResult => {
    const score = finalAnswers.reduce((acc, answer) => acc + answer, 0);
    
    if (score <= 6) {
      return {
        score,
        recommendation: "Você tem experiência intermediária e busca crescimento. O plano Pro oferece as ferramentas que você precisa!",
        plan: "pro"
      };
    } else {
      return {
        score,
        recommendation: "Você é um investidor sério que busca máximo desempenho. O plano Premium foi feito para você!",
        plan: "premium"
      };
    }
  };

  // Responder pergunta do quiz
  const handleQuizAnswer = (answerIndex: number) => {
    const newAnswers = [...answers, answerIndex];
    setAnswers(newAnswers);

    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const result = calculateResult(newAnswers);
      setQuizResult(result);
      setCurrentStep("result");
    }
  };

  // Reiniciar quiz
  const restartQuiz = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setQuizResult(null);
    setCurrentStep("quiz");
  };

  // Processar pagamento
  const handlePayment = (planName: string) => {
    setSelectedPlan(planName);
    setCurrentStep("payment");
  };

  // Confirmar pagamento e liberar acesso
  const confirmPayment = () => {
    setCurrentStep("dashboard");
  };

  // Planos de preço
  const plans = [
    {
      name: "Pro",
      price: 79,
      description: "Para investidores sérios",
      features: [
        "Dashboard completo de investimentos",
        "Gráficos avançados e análise técnica",
        "Alertas em tempo real",
        "Análise de risco personalizada",
        "Portfólio ilimitado",
        "Suporte prioritário 24/7"
      ],
      highlighted: true,
      color: "from-emerald-600 to-emerald-700"
    },
    {
      name: "Premium",
      price: 149,
      description: "Máximo desempenho",
      features: [
        "Tudo do Pro +",
        "Análise com Inteligência Artificial",
        "Recomendações personalizadas",
        "Acesso a relatórios exclusivos",
        "API para integração",
        "Consultoria mensal com especialista",
        "Acesso antecipado a novos recursos"
      ],
      highlighted: false,
      color: "from-purple-600 to-purple-700"
    }
  ];

  // Dashboard (após pagamento)
  if (currentStep === "dashboard") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 p-4 sm:p-6">
        <div className="container mx-auto max-w-7xl">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
                Dashboard de Investimentos
              </h1>
              <p className="text-slate-600 dark:text-slate-400 mt-1">
                Bem-vindo ao seu painel profissional
              </p>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 font-medium"
              >
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="BRL">BRL (R$)</option>
                <option value="GBP">GBP (£)</option>
                <option value="JPY">JPY (¥)</option>
                <option value="CAD">CAD (C$)</option>
                <option value="AUD">AUD (A$)</option>
                <option value="CHF">CHF (Fr)</option>
              </select>
              <Badge className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white border-0 px-4 py-2">
                Plano {selectedPlan}
              </Badge>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <Card className="shadow-lg">
              <CardHeader className="pb-3">
                <CardDescription>Valor Total</CardDescription>
                <CardTitle className="text-2xl sm:text-3xl text-blue-600">
                  {currencySymbols[currency]}127,450
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center text-sm text-emerald-600">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  +12.5% este mês
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader className="pb-3">
                <CardDescription>Retorno Total</CardDescription>
                <CardTitle className="text-2xl sm:text-3xl text-emerald-600">
                  +23.8%
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                  <DollarSign className="w-4 h-4 mr-1" />
                  {currencySymbols[currency]}24,580 lucro
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader className="pb-3">
                <CardDescription>Ativos</CardDescription>
                <CardTitle className="text-2xl sm:text-3xl text-purple-600">
                  47
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                  <BarChart3 className="w-4 h-4 mr-1" />
                  12 setores diferentes
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader className="pb-3">
                <CardDescription>Risco</CardDescription>
                <CardTitle className="text-2xl sm:text-3xl text-orange-600">
                  Moderado
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                  <Shield className="w-4 h-4 mr-1" />
                  Score: 6.8/10
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Market Trend Chart */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle>Tendência do Mercado</CardTitle>
                <CardDescription>Evolução de valor e volume nos últimos 12 meses</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={marketTrendData}>
                    <defs>
                      <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
                    <XAxis dataKey="month" className="text-xs" />
                    <YAxis className="text-xs" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px'
                      }} 
                    />
                    <Area type="monotone" dataKey="value" stroke="#3b82f6" fillOpacity={1} fill="url(#colorValue)" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Sector Performance Chart */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle>Performance por Setor</CardTitle>
                <CardDescription>Retorno percentual dos principais setores</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={sectorPerformanceData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
                    <XAxis dataKey="sector" className="text-xs" />
                    <YAxis className="text-xs" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px'
                      }} 
                    />
                    <Bar dataKey="return" fill="#10b981" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Portfolio Allocation Chart */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle>Alocação de Portfólio</CardTitle>
                <CardDescription>Distribuição dos seus investimentos</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={portfolioAllocationData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {portfolioAllocationData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px'
                      }} 
                    />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Volatility Chart */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle>Volatilidade Semanal</CardTitle>
                <CardDescription>Índice de volatilidade dos últimos 5 dias</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={volatilityData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
                    <XAxis dataKey="day" className="text-xs" />
                    <YAxis className="text-xs" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px'
                      }} 
                    />
                    <Line type="monotone" dataKey="index" stroke="#f59e0b" strokeWidth={2} dot={{ fill: '#f59e0b', r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  // Payment Page
  if (currentStep === "payment") {
    const plan = plans.find(p => p.name === selectedPlan);
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-2xl">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-white" />
            </div>
            <CardTitle className="text-2xl">Confirmar Pagamento</CardTitle>
            <CardDescription>
              Complete o pagamento para acessar o dashboard
            </CardDescription>
          </CardHeader>
          <CardContent>
            {plan && (
              <div className="space-y-6">
                <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-slate-900 dark:text-slate-100">Plano {plan.name}</span>
                    <span className="text-2xl font-bold text-slate-900 dark:text-slate-100">${plan.price}/mês</span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{plan.description}</p>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300">
                      Número do Cartão
                    </label>
                    <input
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300">
                        Validade
                      </label>
                      <input
                        type="text"
                        placeholder="MM/AA"
                        className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300">
                        CVV
                      </label>
                      <input
                        type="text"
                        placeholder="123"
                        className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300">
                      Nome no Cartão
                    </label>
                    <input
                      type="text"
                      placeholder="João Silva"
                      className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                    />
                  </div>
                </div>

                <div className="bg-blue-50 dark:bg-blue-950/30 rounded-lg p-4 flex items-start gap-3">
                  <Shield className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-blue-900 dark:text-blue-300">
                    <p className="font-semibold mb-1">Pagamento 100% Seguro</p>
                    <p className="text-xs">Seus dados são protegidos com criptografia de nível bancário</p>
                  </div>
                </div>

                <Button 
                  size="lg"
                  className="w-full bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white"
                  onClick={confirmPayment}
                >
                  Confirmar Pagamento de ${plan.price}
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>

                <Button 
                  variant="ghost"
                  className="w-full"
                  onClick={() => setCurrentStep("result")}
                >
                  Voltar
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  // Landing Page
  if (currentStep === "landing") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-emerald-600/10" />
          <div className="container mx-auto px-4 py-16 sm:py-24 relative">
            <div className="text-center max-w-4xl mx-auto">
              <Badge className="mb-4 bg-gradient-to-r from-blue-600 to-emerald-600 text-white border-0">
                <Sparkles className="w-3 h-3 mr-1" />
                Plataforma #1 de Análise de Investimentos
              </Badge>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
                Transforme Seus Investimentos com Inteligência
              </h1>
              
              <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
                Análise avançada, gráficos em tempo real e recomendações personalizadas para você tomar decisões inteligentes no mercado financeiro.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white px-8 py-6 text-lg shadow-xl"
                  onClick={() => setCurrentStep("quiz")}
                >
                  Começar Quiz Gratuito
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="px-8 py-6 text-lg"
                  onClick={() => {
                    const plansSection = document.getElementById("plans");
                    plansSection?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Ver Planos
                </Button>
              </div>

              <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-slate-600 dark:text-slate-400">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                  <span>Sem cartão de crédito</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                  <span>Cancele quando quiser</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                  <span>Garantia de 30 dias</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Social Proof */}
        <section className="py-12 bg-white dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-blue-600 mb-2">50K+</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">Investidores Ativos</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-emerald-600 mb-2">$2.5B+</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">Em Ativos Gerenciados</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-purple-600 mb-2">4.9/5</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">Avaliação Média</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-orange-600 mb-2">24/7</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">Suporte Disponível</div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 sm:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-slate-900 dark:text-slate-100">
                Tudo Que Você Precisa Para Investir Melhor
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                Ferramentas profissionais que transformam dados complexos em decisões simples
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center mb-4">
                    <BarChart3 className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle>Gráficos Avançados</CardTitle>
                  <CardDescription>
                    Visualize tendências de mercado com gráficos interativos e análise técnica profissional
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-xl flex items-center justify-center mb-4">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle>Alertas em Tempo Real</CardTitle>
                  <CardDescription>
                    Receba notificações instantâneas sobre movimentos importantes no mercado
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl flex items-center justify-center mb-4">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle>Análise de Risco</CardTitle>
                  <CardDescription>
                    Entenda o perfil de risco do seu portfólio com análises detalhadas
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-orange-700 rounded-xl flex items-center justify-center mb-4">
                    <DollarSign className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle>Simulador de Investimentos</CardTitle>
                  <CardDescription>
                    Teste diferentes cenários antes de investir seu dinheiro real
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-600 to-pink-700 rounded-xl flex items-center justify-center mb-4">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle>Segurança Máxima</CardTitle>
                  <CardDescription>
                    Seus dados protegidos com criptografia de nível bancário
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-600 to-cyan-700 rounded-xl flex items-center justify-center mb-4">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle>Suporte Especializado</CardTitle>
                  <CardDescription>
                    Equipe de especialistas disponível para ajudar você a crescer
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="plans" className="py-16 sm:py-24 bg-slate-50 dark:bg-slate-900">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-slate-900 dark:text-slate-100">
                Escolha o Plano Ideal Para Você
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                Faça nosso quiz gratuito e descubra qual plano se encaixa melhor no seu perfil
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {plans.map((plan) => (
                <Card 
                  key={plan.name} 
                  className={`shadow-lg hover:shadow-2xl transition-all ${
                    plan.highlighted 
                      ? "border-2 border-emerald-500 dark:border-emerald-600 scale-105" 
                      : ""
                  }`}
                >
                  {plan.highlighted && (
                    <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white text-center py-2 text-sm font-semibold">
                      MAIS POPULAR
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="text-2xl">{plan.name}</CardTitle>
                    <CardDescription>{plan.description}</CardDescription>
                    <div className="mt-4">
                      <span className="text-4xl font-bold text-slate-900 dark:text-slate-100">
                        ${plan.price}
                      </span>
                      <span className="text-slate-600 dark:text-slate-400">/mês</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 mb-6">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-slate-700 dark:text-slate-300">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button 
                      className={`w-full ${
                        plan.highlighted 
                          ? "bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800" 
                          : `bg-gradient-to-r ${plan.color}`
                      } text-white`}
                      onClick={() => setCurrentStep("quiz")}
                    >
                      Começar Agora
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white px-8"
                onClick={() => setCurrentStep("quiz")}
              >
                Fazer Quiz e Descobrir Meu Plano Ideal
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 sm:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-slate-900 dark:text-slate-100">
                O Que Nossos Clientes Dizem
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              <Card className="shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 mb-4">
                    "Aumentei meus retornos em 35% no primeiro ano usando a plataforma. As análises são incríveis!"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center text-white font-bold">
                      JM
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-slate-100">João Martins</div>
                      <div className="text-sm text-slate-500 dark:text-slate-400">Investidor Pro</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 mb-4">
                    "Finalmente entendo o mercado! A interface é intuitiva e o suporte é excepcional."
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-full flex items-center justify-center text-white font-bold">
                      MS
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-slate-100">Maria Silva</div>
                      <div className="text-sm text-slate-500 dark:text-slate-400">Investidora Pro</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 mb-4">
                    "As recomendações da IA são precisas. Meu portfólio nunca esteve tão diversificado e rentável."
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-purple-700 rounded-full flex items-center justify-center text-white font-bold">
                      PC
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-slate-100">Pedro Costa</div>
                      <div className="text-sm text-slate-500 dark:text-slate-400">Investidor Premium</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Final */}
        <section className="py-16 sm:py-24 bg-gradient-to-br from-blue-600 to-emerald-600">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Pronto Para Transformar Seus Investimentos?
            </h2>
            <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
              Junte-se a milhares de investidores que já estão tomando decisões mais inteligentes
            </p>
            <Button 
              size="lg"
              className="bg-white text-blue-600 hover:bg-slate-100 px-8 py-6 text-lg shadow-xl"
              onClick={() => setCurrentStep("quiz")}
            >
              Começar Meu Quiz Gratuito Agora
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-slate-900 text-slate-400 py-8">
          <div className="container mx-auto px-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <TrendingUp className="w-6 h-6 text-emerald-500" />
              <span className="text-xl font-bold text-white">InvestSmart</span>
            </div>
            <p className="text-sm">© 2024 InvestSmart. Todos os direitos reservados.</p>
          </div>
        </footer>
      </div>
    );
  }

  // Quiz Page
  if (currentStep === "quiz") {
    const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;
    const question = quizQuestions[currentQuestion];

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl shadow-2xl">
          <CardHeader>
            <div className="flex items-center justify-between mb-4">
              <Badge variant="outline" className="bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800">
                Pergunta {currentQuestion + 1} de {quizQuestions.length}
              </Badge>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setCurrentStep("landing")}
              >
                Voltar
              </Button>
            </div>
            <Progress value={progress} className="mb-4" />
            <CardTitle className="text-2xl sm:text-3xl">{question.question}</CardTitle>
            <CardDescription>Escolha a opção que melhor descreve você</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {question.options.map((option, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="w-full justify-start text-left h-auto py-4 px-6 hover:bg-gradient-to-r hover:from-blue-50 hover:to-emerald-50 dark:hover:from-blue-950 dark:hover:to-emerald-950 hover:border-blue-300 dark:hover:border-blue-700 transition-all"
                  onClick={() => handleQuizAnswer(index)}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-emerald-600 flex items-center justify-center text-white font-bold flex-shrink-0">
                      {index + 1}
                    </div>
                    <span className="text-sm sm:text-base">{option}</span>
                  </div>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Result Page
  if (currentStep === "result" && quizResult) {
    const recommendedPlan = plans.find(p => p.name.toLowerCase() === quizResult.plan);

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          {/* Result Card */}
          <Card className="shadow-2xl mb-8">
            <CardHeader className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-10 h-10 text-white" />
              </div>
              <CardTitle className="text-3xl sm:text-4xl mb-2">Quiz Completo!</CardTitle>
              <CardDescription className="text-lg">
                Baseado nas suas respostas, identificamos o plano perfeito para você
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-gradient-to-br from-blue-50 to-emerald-50 dark:from-blue-950/30 dark:to-emerald-950/30 rounded-xl p-6 mb-6">
                <p className="text-lg text-slate-700 dark:text-slate-300 text-center">
                  {quizResult.recommendation}
                </p>
              </div>

              {recommendedPlan && (
                <div className="border-2 border-emerald-500 dark:border-emerald-600 rounded-xl p-6 bg-white dark:bg-slate-900">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                        Plano {recommendedPlan.name}
                      </h3>
                      <p className="text-slate-600 dark:text-slate-400">{recommendedPlan.description}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-4xl font-bold text-emerald-600">
                        ${recommendedPlan.price}
                      </div>
                      <div className="text-sm text-slate-600 dark:text-slate-400">/mês</div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-semibold mb-3 text-slate-900 dark:text-slate-100">Recursos inclusos:</h4>
                    <ul className="space-y-2">
                      {recommendedPlan.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-slate-700 dark:text-slate-300">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button 
                    size="lg"
                    className="w-full bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white"
                    onClick={() => handlePayment(recommendedPlan.name)}
                  >
                    Começar com {recommendedPlan.name}
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </div>
              )}

              <div className="mt-6 text-center">
                <Button 
                  variant="outline"
                  onClick={restartQuiz}
                >
                  Refazer Quiz
                </Button>
                <Button 
                  variant="ghost"
                  onClick={() => setCurrentStep("landing")}
                  className="ml-2"
                >
                  Ver Todos os Planos
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Other Plans */}
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
              Ou Escolha Outro Plano
            </h3>
            <p className="text-slate-600 dark:text-slate-400">
              Todos os planos incluem garantia de 30 dias
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {plans.filter(p => p.name.toLowerCase() !== quizResult.plan).map((plan) => (
              <Card key={plan.name} className="shadow-lg">
                <CardHeader>
                  <CardTitle>{plan.name}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                  <div className="mt-2">
                    <span className="text-3xl font-bold text-slate-900 dark:text-slate-100">
                      ${plan.price}
                    </span>
                    <span className="text-slate-600 dark:text-slate-400">/mês</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <Button 
                    className={`w-full bg-gradient-to-r ${plan.color} text-white`}
                    onClick={() => handlePayment(plan.name)}
                  >
                    Escolher {plan.name}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return null;
}
