"use client";

import { useState, useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
    Check,
    X,
    RotateCcw,
    Brain,
    Flame,
    Clock,
    ChevronRight,
    TrendingUp,
    History,
    CheckCircle,
    Loader2
} from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default function VocabularyPage() {
    const t = useTranslations("vocabulary");
    const locale = useLocale();
    const [mode, setMode] = useState<"list" | "study">("list");
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);
    const [completed, setCompleted] = useState(false);
    const [vocabList, setVocabList] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchVocab = async () => {
            try {
                const res = await fetch("/api/user/vocab");
                const data = await res.json();
                if (Array.isArray(data)) {
                    setVocabList(data);
                }
            } catch (err) {
                console.error("Failed to fetch vocab", err);
            } finally {
                setLoading(false);
            }
        };
        fetchVocab();
    }, []);

    const handleStudyResponse = async (correct: boolean) => {
        const currentVocab = vocabList[currentIndex];

        try {
            fetch("/api/user/vocab/update", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    wordFormId: currentVocab.wordFormId._id,
                    correct
                })
            });
        } catch (err) {
            console.error("Failed to update mastery", err);
        }

        setIsFlipped(false);
        if (currentIndex < vocabList.length - 1) {
            setCurrentIndex(currentIndex + 1);
        } else {
            setCompleted(true);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[calc(100vh-64px)]">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
        );
    }

    if (mode === "study") {
        if (completed) {
            return (
                <div className="flex min-h-[calc(100vh-64px)] items-center justify-center p-4">
                    <Card className="w-full max-w-md text-center p-8 space-y-6 animate-in zoom-in duration-300">
                        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                            <TrendingUp className="w-10 h-10 text-primary" />
                        </div>
                        <div className="space-y-2">
                            <h2 className="text-3xl font-bold font-arabic">Study Session Complete!</h2>
                            <p className="text-muted-foreground">MashaAllah! You've reviewed {vocabList.length} words today.</p>
                        </div>
                        <div className="bg-muted p-4 rounded-xl flex justify-between items-center">
                            <span className="text-sm font-medium">New Mastery Score</span>
                            <Badge variant="default" className="bg-primary text-lg">+15%</Badge>
                        </div>
                        <Button onClick={() => { setMode("list"); setCompleted(false); setCurrentIndex(0); }} className="w-full h-12 text-lg bg-primary">
                            Return to Vocabulary
                        </Button>
                    </Card>
                </div>
            );
        }

        const currentVocab = vocabList[currentIndex];
        const wordForm = currentVocab?.wordFormId;

        if (!wordForm) return null;

        return (
            <div className="container mx-auto px-4 py-8 max-w-2xl h-[calc(100vh-64px)] flex flex-col justify-center gap-12">
                <div className="space-y-4">
                    <div className="flex justify-between items-center text-sm font-bold">
                        <span className="text-primary uppercase tracking-widest">Card {currentIndex + 1} of {vocabList.length}</span>
                        <span className="text-muted-foreground">{Math.round(((currentIndex + 1) / vocabList.length) * 100)}%</span>
                    </div>
                    <Progress value={((currentIndex + 1) / vocabList.length) * 100} className="h-2" />
                </div>

                {/* Flashcard */}
                <div
                    className="relative h-96 w-full cursor-pointer perspective-1000 group"
                    onClick={() => setIsFlipped(!isFlipped)}
                >
                    <div className={cn(
                        "relative w-full h-full transition-all duration-500 preserve-3d shadow-xl rounded-2xl border-2 border-primary/20",
                        isFlipped ? "rotate-y-180" : ""
                    )}>
                        {/* Front Side */}
                        <div className="absolute inset-0 backface-hidden bg-card flex flex-col items-center justify-center p-12 space-y-8">
                            <span className="text-8xl font-arabic text-primary">{wordForm.wordArabic}</span>
                            <span className="text-2xl text-muted-foreground font-mono">{wordForm.transliteration}</span>
                            <p className="text-xs text-muted-foreground uppercase tracking-widest bg-muted px-4 py-1 rounded-full">
                                Click to flip
                            </p>
                        </div>

                        {/* Back Side */}
                        <div className="absolute inset-0 backface-hidden rotate-y-180 bg-primary/5 flex flex-col items-center justify-center p-12 space-y-8">
                            <h3 className="text-4xl font-bold text-center text-primary">
                                {locale === "ar" ? wordForm.meanings_ar?.join(", ") : wordForm.meanings_en?.join(", ")}
                            </h3>
                            <div className="flex flex-col items-center gap-2">
                                <span className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Pattern</span>
                                <span className="text-3xl font-arabic">{wordForm.pattern}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Action Controls */}
                <div className="flex justify-center gap-6 h-16">
                    {isFlipped ? (
                        <>
                            <Button onClick={() => handleStudyResponse(false)} variant="outline" className="flex-1 h-full border-red-200 text-red-600 hover:bg-red-50 hover:border-red-500 gap-2 text-lg">
                                <X className="h-6 w-6" /> Again
                            </Button>
                            <Button onClick={() => handleStudyResponse(true)} variant="outline" className="flex-1 h-full border-green-200 text-green-600 hover:bg-green-50 hover:border-green-500 gap-2 text-lg">
                                <Check className="h-6 w-6" /> Correct
                            </Button>
                        </>
                    ) : (
                        <Button onClick={() => setIsFlipped(true)} variant="secondary" className="w-full h-full text-lg gap-2">
                            Show Answer <RotateCcw className="h-5 w-5" />
                        </Button>
                    )}
                </div>
            </div>
        );
    }

    const masteredCount = vocabList.filter(v => v.masteryScore >= 80).length;

    return (
        <div className="container mx-auto px-4 py-8 max-w-5xl space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <h1 className="text-4xl font-bold text-foreground">{t("title")}</h1>
                    <p className="text-muted-foreground mt-2">Personal glossary and spaced repetition tracking</p>
                </div>
                <Button
                    onClick={() => setMode("study")}
                    disabled={vocabList.length === 0}
                    className="bg-primary hover:bg-primary/90 h-14 px-8 text-lg font-bold gap-3 rounded-xl shadow-lg shadow-primary/20"
                >
                    <Brain className="h-6 w-6" /> {t("studyFlashcards")}
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="md:col-span-1 bg-primary/5 border-none shadow-none">
                    <CardHeader>
                        <CardTitle className="text-lg">Spaced Repetition Stats</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <Flame className="h-5 w-5 text-accent" />
                                <span className="text-sm font-medium">Daily Streak</span>
                            </div>
                            <span className="text-xl font-bold">7 Days</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <Clock className="h-5 w-5 text-primary" />
                                <span className="text-sm font-medium">Review Due</span>
                            </div>
                            <span className="text-xl font-bold">{vocabList.length} Words</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <CheckCircle className="h-5 w-5 text-emerald-600" />
                                <span className="text-sm font-medium">Mastered</span>
                            </div>
                            <span className="text-xl font-bold">{masteredCount}</span>
                        </div>
                    </CardContent>
                </Card>

                <div className="md:col-span-2 space-y-4">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                        <History className="h-5 w-5 text-muted-foreground" />
                        Recently Saved
                    </h3>
                    <div className="grid gap-3">
                        {vocabList.map(item => (
                            <Card key={item._id} className="hover:shadow-md transition-shadow group">
                                <CardContent className="p-4 flex items-center justify-between">
                                    <div className="flex items-center gap-6">
                                        <span className="text-4xl font-arabic text-primary w-16">{item.wordFormId?.wordArabic}</span>
                                        <div className="space-y-1">
                                            <p className="font-bold text-lg">
                                                {locale === "ar" ? item.wordFormId?.meanings_ar?.join(", ") : item.wordFormId?.meanings_en?.join(", ")}
                                            </p>
                                            <div className="flex gap-2">
                                                <Badge variant="outline" className="text-[10px] uppercase font-mono tracking-widest">{item.wordFormId?.transliteration}</Badge>
                                                <Badge variant="secondary" className="text-[10px] uppercase tracking-widest">Pattern: {item.wordFormId?.pattern}</Badge>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-right space-y-1">
                                        <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground">
                                            Mastery {item.masteryScore}%
                                        </div>
                                        <div className="w-24 bg-muted h-1 rounded-full overflow-hidden">
                                            <div className="bg-primary h-full" style={{ width: `${item.masteryScore}%` }} />
                                        </div>
                                        <p className="text-[10px] text-muted-foreground italic">
                                            Next Review: {item.nextReviewAt ? new Date(item.nextReviewAt).toLocaleDateString() : 'Today'}
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                        {vocabList.length === 0 && (
                            <p className="text-muted-foreground text-center py-10">No words saved in your vocabulary yet.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

// Custom CSS for flip effect (add to globals.css if possible, but keep here for demo)
const style = `
  .perspective-1000 {
    perspective: 1000px;
  }
  .preserve-3d {
    transform-style: preserve-3d;
  }
  .backface-hidden {
    backface-visibility: hidden;
  }
  .rotate-y-180 {
    transform: rotateY(180deg);
  }
`;
