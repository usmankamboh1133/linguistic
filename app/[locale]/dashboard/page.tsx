"use client";

import { useTranslations } from "next-intl";
import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Brain, Target, TrendingUp, Flame, Clock, Loader2 } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
    const t = useTranslations("dashboard");
    const [stats, setStats] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await fetch("/api/user/stats");
                const data = await res.json();
                setStats(data);
            } catch (err) {
                console.error("Failed to fetch stats", err);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[calc(100vh-64px)]">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
        );
    }

    if (!stats || stats.error) {
        return (
            <div className="container mx-auto px-4 py-8 text-center">
                <h1 className="text-2xl font-bold">Please log in to view your dashboard</h1>
                <Link href="/auth/login">
                    <Button className="mt-4">Login</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-4xl font-bold text-foreground">{t("title")}</h1>
                        <p className="text-muted-foreground mt-2">
                            Welcome back! Continue your learning journey.
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <Flame className="w-6 h-6 text-accent" />
                        <div>
                            <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">{t("streak")}</p>
                            <p className="text-2xl font-bold text-accent">{stats.streak}</p>
                        </div>
                    </div>
                </div>

                {/* Daily Goal */}
                <Card className="border-2 border-primary/20">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <Clock className="w-5 h-5 text-primary" />
                                <CardTitle>{t("dailyGoal")}</CardTitle>
                            </div>
                            <span className="text-2xl font-bold text-primary">
                                {stats.dailyGoalProgress}%
                            </span>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="w-full bg-muted rounded-full h-3">
                            <div
                                className="bg-primary h-3 rounded-full transition-all"
                                style={{ width: `${stats.dailyGoalProgress}%` }}
                            />
                        </div>
                    </CardContent>
                </Card>

                {/* Progress Stats */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <Card className="hover:shadow-lg transition-shadow">
                        <CardHeader>
                            <div className="flex items-center gap-2">
                                <BookOpen className="w-5 h-5 text-primary" />
                                <CardDescription>{t("progress.rootsLearned")}</CardDescription>
                            </div>
                            <CardTitle className="text-3xl">{stats.rootsLearned}</CardTitle>
                        </CardHeader>
                    </Card>

                    <Card className="hover:shadow-lg transition-shadow">
                        <CardHeader>
                            <div className="flex items-center gap-2">
                                <Brain className="w-5 h-5 text-accent" />
                                <CardDescription>{t("progress.patternsMastered")}</CardDescription>
                            </div>
                            <CardTitle className="text-3xl">{stats.patternsMastered}</CardTitle>
                        </CardHeader>
                    </Card>

                    <Card className="hover:shadow-lg transition-shadow">
                        <CardHeader>
                            <div className="flex items-center gap-2">
                                <Target className="w-5 h-5 text-primary" />
                                <CardDescription>{t("progress.syntaxAccuracy")}</CardDescription>
                            </div>
                            <CardTitle className="text-3xl">{stats.syntaxAccuracy}%</CardTitle>
                        </CardHeader>
                    </Card>

                    <Card className="hover:shadow-lg transition-shadow">
                        <CardHeader>
                            <div className="flex items-center gap-2">
                                <TrendingUp className="w-5 h-5 text-accent" />
                                <CardDescription>{t("progress.quizAverage")}</CardDescription>
                            </div>
                            <CardTitle className="text-3xl">{stats.quizAverage}%</CardTitle>
                        </CardHeader>
                    </Card>
                </div>

                {/* Quick Actions */}
                <Card>
                    <CardHeader>
                        <CardTitle>{t("quickActions.title")}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid md:grid-cols-3 gap-4">
                            <Link href="/roots">
                                <Button
                                    variant="outline"
                                    className="w-full h-20 text-lg hover:bg-primary/10 transition-all font-medium"
                                >
                                    {t("quickActions.rootExplorer")}
                                </Button>
                            </Link>
                            <Link href="/vocabulary">
                                <Button
                                    variant="outline"
                                    className="w-full h-20 text-lg hover:bg-accent/10 transition-all font-medium"
                                >
                                    {t("quickActions.todayFlashcards")}
                                </Button>
                            </Link>
                            <Link href="/quizzes">
                                <Button
                                    variant="outline"
                                    className="w-full h-20 text-lg hover:bg-primary/10 transition-all font-medium"
                                >
                                    {t("quickActions.reviewMistakes")}
                                </Button>
                            </Link>
                        </div>
                    </CardContent>
                </Card>

                {/* Continue Learning */}
                <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-none">
                    <CardHeader>
                        <CardTitle className="text-2xl">{t("continueLesson")}</CardTitle>
                        <CardDescription>
                            {stats.totalLessonsCompleted > 0 ? "You're doing great! Keep it up." : "Ready to start your first lesson?"}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Link href="/courses">
                            <Button size="lg" className="bg-primary hover:bg-primary/90 px-10">
                                {stats.totalLessonsCompleted > 0 ? "Resume Learning →" : "Start Learning →"}
                            </Button>
                        </Link>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
