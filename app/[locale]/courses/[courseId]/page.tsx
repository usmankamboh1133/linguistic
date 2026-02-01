"use client";

import { useTranslations, useLocale } from "next-intl";
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PlayCircle, Clock, BookOpen, CheckCircle, Loader2 } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { use } from "react";

export default function CourseDetailPage({ params }: { params: Promise<{ courseId: string }> }) {
    const { courseId } = use(params);
    const t = useTranslations("courses");
    const locale = useLocale();
    const [course, setCourse] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCourse = async () => {
            try {
                const res = await fetch(`/api/courses/${courseId}`);
                const data = await res.json();
                setCourse(data);
            } catch (err) {
                console.error("Failed to fetch course", err);
            } finally {
                setLoading(false);
            }
        };
        fetchCourse();
    }, [courseId]);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
        );
    }

    if (!course) {
        return (
            <div className="container mx-auto px-4 py-8 text-center">
                <h1 className="text-2xl font-bold">Course not found</h1>
                <Link href="/courses">
                    <Button variant="link">Back to courses</Button>
                </Link>
            </div>
        );
    }

    const lessons = course.lessons || [];

    return (
        <div className="container mx-auto px-4 py-8 max-w-5xl">
            <div className="space-y-8">

                {/* Banner Section */}
                <div className="rounded-3xl bg-primary/5 border p-8 md:p-12 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-10">
                        <BookOpen className="w-48 h-48 text-primary" />
                    </div>
                    <div className="relative z-10 space-y-4 max-w-2xl">
                        <Badge className="bg-primary hover:bg-primary">{t(course.level)}</Badge>
                        <h1 className="text-4xl md:text-5xl font-bold font-arabic">
                            {locale === "ar" ? course.title_ar : course.title_en}
                        </h1>
                        <h2 className="text-2xl font-arabic text-primary/60">
                            {locale === "ar" ? course.title_en : course.title_ar}
                        </h2>
                        <p className="text-muted-foreground text-lg">
                            {locale === "ar" ? course.description_ar : course.description_en}
                        </p>
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-8">

                    {/* Main Content: Lessons List */}
                    <div className="md:col-span-2 space-y-6">
                        <h2 className="text-2xl font-bold flex items-center gap-2">
                            <PlayCircle className="h-6 w-6 text-accent" />
                            Course Curriculum
                        </h2>
                        <div className="space-y-3">
                            {lessons.map((lesson: any, index: number) => (
                                <Link key={lesson._id} href={`/lessons/${lesson._id}`}>
                                    <Card className="hover:border-primary transition-colors cursor-pointer group">
                                        <CardContent className="p-4 flex items-center justify-between">
                                            <div className="flex items-center gap-4">
                                                <div className={cn(
                                                    "w-10 h-10 rounded-full flex items-center justify-center font-bold bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary"
                                                )}>
                                                    {index + 1}
                                                </div>
                                                <div>
                                                    <h3 className="font-semibold">
                                                        {locale === "ar" ? lesson.title_ar : lesson.title_en}
                                                    </h3>
                                                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                                        <Clock className="h-3 w-3" /> {lesson.estimatedMinutes}m
                                                    </div>
                                                </div>
                                            </div>
                                            <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                                                Start <PlayCircle className="h-4 w-4 ml-2" />
                                            </Button>
                                        </CardContent>
                                    </Card>
                                </Link>
                            ))}
                            {lessons.length === 0 && (
                                <p className="text-muted-foreground">No lessons available yet.</p>
                            )}
                        </div>
                    </div>

                    {/* Sidebar: Course Stats/Info */}
                    <div className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>About this course</CardTitle>
                            </CardHeader>
                            <CardContent className="text-sm text-muted-foreground leading-relaxed">
                                {locale === "ar" ? course.description_ar : course.description_en}
                            </CardContent>
                        </Card>

                        <Card className="bg-accent/5">
                            <CardHeader className="pb-2">
                                <CardTitle className="text-lg">Your Progress</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex justify-between text-sm">
                                    <span>0 / {lessons.length} lessons completed</span>
                                    <span className="font-bold">0%</span>
                                </div>
                                <div className="w-full bg-muted rounded-full h-2">
                                    <div className="bg-primary h-2 rounded-full" style={{ width: '0%' }} />
                                </div>
                                <Button className="w-full bg-accent hover:bg-accent/90" disabled={lessons.length === 0}>
                                    Start Learning
                                </Button>
                            </CardContent>
                        </Card>
                    </div>

                </div>
            </div>
        </div>
    );
}
