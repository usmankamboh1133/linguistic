"use client";

import { useTranslations, useLocale } from "next-intl";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
    ChevronRight,
    ChevronLeft,
    BookOpen,
    CheckCircle2,
    HelpCircle,
    Hash,
    MessageCircle,
    Bookmark,
    Loader2
} from "lucide-react";
import { cn } from "@/lib/utils";
import { use } from "react";

export default function LessonViewPage({ params }: { params: Promise<{ lessonId: string }> }) {
    const { lessonId } = use(params);
    const t = useTranslations("courses");
    const locale = useLocale();
    const [currentSection, setCurrentSection] = useState(0);
    const [lesson, setLesson] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLesson = async () => {
            try {
                const res = await fetch(`/api/lessons/${lessonId}`);
                const data = await res.json();
                setLesson(data);
            } catch (err) {
                console.error("Failed to fetch lesson", err);
            } finally {
                setLoading(false);
            }
        };
        fetchLesson();
    }, [lessonId]);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-[calc(100vh-64px)]">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
        );
    }

    if (!lesson) {
        return (
            <div className="flex items-center justify-center h-[calc(100vh-64px)]">
                <p className="text-xl text-muted-foreground">Lesson not found</p>
            </div>
        );
    }

    const sections = lesson.sections || [];
    const progress = sections.length > 0 ? ((currentSection + 1) / sections.length) * 100 : 0;
    const currentData = sections[currentSection];

    return (
        <div className="flex h-[calc(100vh-64px)] overflow-hidden">

            {/* Sidebar Navigation */}
            <aside className="hidden lg:flex w-72 flex-col border-r bg-muted/20 p-6 space-y-6">
                <div className="space-y-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">COURSE</p>
                    <h2 className="text-xl font-bold text-primary">
                        {locale === "ar" ? lesson.title_ar : lesson.title_en}
                    </h2>
                </div>

                <nav className="flex-1 space-y-2">
                    {sections.map((section: any, index: number) => (
                        <button
                            key={index}
                            onClick={() => setCurrentSection(index)}
                            className={cn(
                                "flex w-full items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors text-left",
                                index === currentSection
                                    ? "bg-primary text-primary-foreground shadow-sm"
                                    : "text-muted-foreground hover:bg-muted"
                            )}
                        >
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current text-[10px]">
                                {index + 1}
                            </span>
                            {locale === "ar" ? section.heading_ar : section.heading_en}
                        </button>
                    ))}
                </nav>

                <div className="pt-6 border-t">
                    <Button variant="outline" className="w-full justify-start gap-2 h-11 border-primary/20 hover:bg-primary/5">
                        <HelpCircle className="h-4 w-4" /> Help Center
                    </Button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="relative flex-1 overflow-y-auto bg-background p-4 md:p-10">
                <div className="max-w-3xl mx-auto space-y-10 pb-24">

                    {/* Progress Header */}
                    <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm pb-4">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-sm font-semibold">Section {currentSection + 1} of {sections.length}</span>
                            <span className="text-sm font-bold text-primary">{Math.round(progress)}%</span>
                        </div>
                        <Progress value={progress} className="h-2" />
                    </div>

                    {/* Current Section Content */}
                    <section className="animate-fade-in space-y-8">
                        <div className="space-y-4">
                            <Badge variant="outline" className="border-accent text-accent">Active Section</Badge>
                            <h1 className="text-4xl font-extrabold tracking-tight">
                                {locale === "ar" ? currentData?.heading_ar : currentData?.heading_en}
                            </h1>
                        </div>

                        <div className={cn(
                            "prose prose-emerald prose-lg max-w-none text-foreground leading-relaxed",
                            locale === "ar" && "font-arabic text-arabic-base rtl"
                        )}>
                            {locale === "ar" ? currentData?.content_ar : currentData?.content_en}
                        </div>

                        {currentData?.examples && currentData.examples.length > 0 && (
                            <div className="rounded-xl border bg-primary/5 p-6 space-y-4">
                                <div className="flex items-center gap-2 text-primary font-bold">
                                    <Hash className="h-5 w-5" />
                                    <h3>Key Examples</h3>
                                </div>
                                <div className="flex flex-wrap gap-4">
                                    {currentData.examples.map((ex: string) => (
                                        <Badge key={ex} className="text-lg py-1 px-4 font-arabic bg-card text-foreground border-primary/20">
                                            {ex}
                                        </Badge>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Interactive Exercise Mockup if any */}
                        <div className="border-t pt-10 space-y-6">
                            <h3 className="text-xl font-bold flex items-center gap-2">
                                <MessageCircle className="h-5 w-5 text-accent" />
                                Quick Knowledge Check
                            </h3>
                            <div className="p-6 rounded-xl border bg-accent/5 space-y-4 shadow-sm">
                                <p className="font-medium">What is the technical term for an Arabic root?</p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <Button variant="outline" className="justify-start px-4 h-12 hover:bg-primary hover:text-white border-primary/20 transition-all">
                                        A) I'rab
                                    </Button>
                                    <Button variant="outline" className="justify-start px-4 h-12 hover:bg-primary hover:text-white border-primary/20 transition-all">
                                        B) Asl
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Nav Controls */}
                    <div className="fixed bottom-0 left-0 lg:left-72 right-0 p-4 border-t bg-background flex justify-between items-center max-w-6xl mx-auto">
                        <Button
                            variant="ghost"
                            onClick={() => setCurrentSection(prev => Math.max(0, prev - 1))}
                            disabled={currentSection === 0}
                            className="gap-2"
                        >
                            <ChevronLeft className="h-4 w-4" /> Back
                        </Button>

                        <div className="flex items-center gap-2">
                            <Button variant="outline" size="icon" className="text-muted-foreground hover:text-primary">
                                <Bookmark className="h-5 w-5" />
                            </Button>
                            <Button
                                onClick={() => {
                                    if (currentSection < sections.length - 1) {
                                        setCurrentSection(prev => prev + 1);
                                    }
                                }}
                                className="bg-primary hover:bg-primary/90 px-8 gap-2"
                            >
                                {currentSection === sections.length - 1 ? "Finish Lesson" : "Continue"}
                                <ChevronRight className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
