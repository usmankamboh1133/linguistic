"use client";

import { useTranslations, useLocale } from "next-intl";
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Check, X, HelpCircle, Trophy, Home, Repeat, Loader2, PlayCircle } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function QuizViewPage() {
    const t = useTranslations("quiz");
    const locale = useLocale();
    const [step, setStep] = useState(0); // 0: select, 1: start, 2: questions, 3: results
    const [quizzes, setQuizzes] = useState<any[]>([]);
    const [selectedQuiz, setSelectedQuiz] = useState<any>(null);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [answers, setAnswers] = useState<boolean[]>([]);
    const [userAnswers, setUserAnswers] = useState<any[]>([]);
    const [startedAt, setStartedAt] = useState<Date | null>(null);
    const [showExplanation, setShowExplanation] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchQuizzes = async () => {
            try {
                const res = await fetch("/api/quizzes");
                const data = await res.json();
                if (Array.isArray(data)) {
                    setQuizzes(data);
                }
            } catch (err) {
                console.error("Failed to fetch quizzes", err);
            } finally {
                setLoading(false);
            }
        };
        fetchQuizzes();
    }, []);

    const startQuiz = async (quizId: string) => {
        setLoading(true);
        try {
            const res = await fetch(`/api/quizzes/${quizId}`);
            const data = await res.json();
            setSelectedQuiz(data);
            setStartedAt(new Date());
            setStep(1);
        } catch (err) {
            console.error("Failed to fetch quiz details", err);
        } finally {
            setLoading(false);
        }
    };

    const handleAnswer = (index: number) => {
        if (selectedAnswer !== null) return;
        setSelectedAnswer(index);
        const q = selectedQuiz.questions[currentQuestion];
        const isCorrect = index.toString() === q.correctAnswer;
        setAnswers([...answers, isCorrect]);
        setUserAnswers([...userAnswers, {
            questionId: q._id,
            userAnswer: index.toString(),
            correct: isCorrect
        }]);
        setShowExplanation(true);
    };

    const nextQuestion = async () => {
        if (currentQuestion < selectedQuiz.questions.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
            setSelectedAnswer(null);
            setShowExplanation(false);
        } else {
            // Submit results
            const score = answers.filter(a => a).length;
            try {
                await fetch("/api/quizzes/submit", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        quizId: selectedQuiz._id,
                        score,
                        total: selectedQuiz.questions.length,
                        answers: userAnswers,
                        startedAt: startedAt?.toISOString()
                    })
                });
            } catch (err) {
                console.error("Failed to submit quiz results", err);
            }
            setStep(3);
        }
    };

    const resetQuiz = () => {
        setStep(0);
        setSelectedQuiz(null);
        setCurrentQuestion(0);
        setSelectedAnswer(null);
        setAnswers([]);
        setUserAnswers([]);
        setStartedAt(null);
        setShowExplanation(false);
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[calc(100vh-64px)]">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
        );
    }

    if (step === 0) {
        return (
            <div className="container mx-auto px-4 py-8 max-w-5xl space-y-8">
                <div className="text-center space-y-4">
                    <h1 className="text-4xl font-bold text-foreground">Linguistic Challenges</h1>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Test your understanding of Quranic roots, patterns, and grammar through interactive quizzes.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {quizzes.map((quiz) => (
                        <Card key={quiz._id} className="hover:shadow-lg transition-all border-2 hover:border-primary/20">
                            <CardHeader>
                                <div className="flex justify-between items-start">
                                    <Badge variant="secondary" className="uppercase tracking-widest text-[10px]">{quiz.level}</Badge>
                                    <Badge variant="outline" className="capitalize">{quiz.topic}</Badge>
                                </div>
                                <CardTitle className="text-xl mt-4">
                                    {locale === "ar" ? quiz.title_ar : quiz.title_en}
                                </CardTitle>
                                <CardDescription>
                                    {quiz.modeDefault === "exam" ? "Comprehensive Exam" : "Practice Mode"}
                                </CardDescription>
                            </CardHeader>
                            <CardFooter>
                                <Button onClick={() => startQuiz(quiz._id)} className="w-full gap-2">
                                    <PlayCircle className="h-4 w-4" /> Start Challenge
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                    {quizzes.length === 0 && (
                        <p className="col-span-full text-center py-20 text-muted-foreground">No quizzes available yet.</p>
                    )}
                </div>
            </div>
        );
    }

    if (step === 1) {
        return (
            <div className="flex h-[calc(100vh-64px)] items-center justify-center p-4">
                <Card className="w-full max-w-lg text-center p-8 space-y-6">
                    <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                        <HelpCircle className="w-10 h-10 text-primary" />
                    </div>
                    <div className="space-y-2">
                        <h1 className="text-3xl font-bold font-arabic">
                            {locale === "ar" ? selectedQuiz.title_ar : selectedQuiz.title_en}
                        </h1>
                        <p className="text-muted-foreground">Prepare yourself. Good luck!</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="p-4 rounded-lg bg-muted flex flex-col items-center gap-1">
                            <span className="font-bold">{selectedQuiz.questions.length}</span>
                            <span>Questions</span>
                        </div>
                        <div className="p-4 rounded-lg bg-muted flex flex-col items-center gap-1">
                            <span className="font-bold">{selectedQuiz.level}</span>
                            <span>Difficulty</span>
                        </div>
                    </div>
                    <Button onClick={() => setStep(2)} className="w-full bg-primary h-12 text-lg">
                        Begin Now
                    </Button>
                </Card>
            </div>
        );
    }

    if (step === 3) {
        const score = answers.filter(a => a).length;
        return (
            <div className="flex h-[calc(100vh-64px)] items-center justify-center p-4">
                <Card className="w-full max-w-lg text-center p-8 space-y-8">
                    <div className="relative inline-block">
                        <div className="w-32 h-32 bg-accent/10 rounded-full flex items-center justify-center mx-auto border-4 border-accent">
                            <Trophy className="w-16 h-16 text-accent" />
                        </div>
                        <div className="absolute -bottom-2 -right-2 bg-primary text-white p-2 rounded-full">
                            <Check className="h-6 w-6" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <h2 className="text-4xl font-bold font-arabic">MashaAllah!</h2>
                        <p className="text-muted-foreground text-lg">Challenge Complete.</p>
                    </div>

                    <div className="bg-muted/50 p-6 rounded-2xl">
                        <p className="text-sm font-medium text-muted-foreground mb-1 uppercase tracking-wider">{t("score")}</p>
                        <p className="text-6xl font-black text-primary">{score} / {selectedQuiz.questions.length}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-4">
                        <Button onClick={resetQuiz} variant="outline" className="gap-2 h-12">
                            <Repeat className="h-4 w-4" /> Other Quizzes
                        </Button>
                        <Link href="/dashboard" className="w-full">
                            <Button className="w-full gap-2 h-12 bg-primary">
                                <Home className="h-4 w-4" /> Go Home
                            </Button>
                        </Link>
                    </div>
                </Card>
            </div>
        );
    }

    const q = selectedQuiz.questions[currentQuestion];
    const qProgress = ((currentQuestion + 1) / selectedQuiz.questions.length) * 100;

    return (
        <div className="container mx-auto px-4 py-8 max-w-3xl space-y-8">
            <div className="space-y-4">
                <div className="flex justify-between items-center text-sm font-bold">
                    <span className="text-primary uppercase tracking-widest">Question {currentQuestion + 1} of {selectedQuiz.questions.length}</span>
                    <span className="text-muted-foreground">{Math.round(qProgress)}% Complete</span>
                </div>
                <Progress value={qProgress} className="h-3" />
            </div>

            <Card className="shadow-xl overflow-hidden animate-in fade-in zoom-in duration-300">
                <CardHeader className="bg-primary/5 pb-10 pt-12 text-center">
                    <CardTitle className="text-2xl md:text-3xl font-medium leading-relaxed">
                        {locale === "ar" ? q.prompt_ar : q.prompt_en}
                    </CardTitle>
                </CardHeader>
                <CardContent className="p-8 -mt-6">
                    <div className="grid gap-3">
                        {(locale === "ar" ? q.options_ar : q.options_en).map((option: string, index: number) => {
                            const works = selectedAnswer === index;
                            const isCorrect = q.correctAnswer === index.toString();
                            const isWrong = works && !isCorrect;

                            return (
                                <button
                                    key={index}
                                    onClick={() => handleAnswer(index)}
                                    disabled={selectedAnswer !== null}
                                    className={cn(
                                        "flex items-center justify-between p-4 rounded-xl border-2 transition-all text-left font-medium",
                                        selectedAnswer === null ? "hover:border-primary hover:bg-primary/5 border-border" : "cursor-default",
                                        isCorrect && selectedAnswer !== null ? "border-green-500 bg-green-50 text-green-700" : "",
                                        isWrong ? "border-red-500 bg-red-50 text-red-700" : "",
                                        selectedAnswer !== null && !isCorrect && !isWrong ? "opacity-50 grayscale-50" : ""
                                    )}
                                >
                                    <span>{option}</span>
                                    {selectedAnswer !== null && isCorrect && <Check className="h-5 w-5" />}
                                    {isWrong && <X className="h-5 w-5" />}
                                </button>
                            );
                        })}
                    </div>

                    {showExplanation && (
                        <div className="mt-8 p-6 rounded-xl bg-accent/5 border border-accent/20 animate-in slide-in-from-bottom-2">
                            <div className="flex items-center gap-2 font-bold mb-2 text-accent">
                                <HelpCircle className="h-4 w-4" />
                                {t("explanation")}
                            </div>
                            <p className="text-sm leading-relaxed text-muted-foreground">
                                {locale === "ar" ? q.explanation_ar : q.explanation_en}
                            </p>
                            <Button onClick={nextQuestion} className="w-full mt-6 bg-primary">
                                {currentQuestion === selectedQuiz.questions.length - 1 ? "Finish Results" : "Next Question"}
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
