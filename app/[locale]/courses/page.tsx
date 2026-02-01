"use client";

import { useState, useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader2 } from "lucide-react";
import Link from "next/link";

export default function CoursesPage() {
    const t = useTranslations("courses");
    const locale = useLocale();
    const [courses, setCourses] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const res = await fetch("/api/courses");
                const data = await res.json();
                setCourses(Array.isArray(data) ? data : []);
            } catch (err) {
                console.error("Failed to fetch courses", err);
            } finally {
                setLoading(false);
            }
        };
        fetchCourses();
    }, []);

    const levels = ["all", "beginner", "intermediate", "advanced"] as const;

    const getBadgeColor = (level: string) => {
        switch (level) {
            case "beginner":
                return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
            case "intermediate":
                return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
            case "advanced":
                return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200";
            default:
                return "";
        }
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="max-w-7xl mx-auto space-y-8">
                <div>
                    <h1 className="text-4xl font-bold text-foreground">{t("title")}</h1>
                    <p className="text-muted-foreground mt-2">
                        Choose a course to begin your linguistic journey
                    </p>
                </div>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <Loader2 className="h-12 w-12 animate-spin text-primary" />
                    </div>
                ) : (
                    <Tabs defaultValue="all" className="w-full">
                        <TabsList className="grid w-full md:w-auto grid-cols-4 md:inline-grid">
                            {levels.map((level) => (
                                <TabsTrigger key={level} value={level} className="capitalize">
                                    {t(level)}
                                </TabsTrigger>
                            ))}
                        </TabsList>

                        {levels.map((level) => (
                            <TabsContent key={level} value={level} className="mt-6">
                                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {courses
                                        .filter((course) => level === "all" || course.level === level)
                                        .map((course) => (
                                            <Card
                                                key={course._id}
                                                className="hover:border-primary/50 hover:shadow-lg transition-all"
                                            >
                                                <CardHeader>
                                                    <div className="flex items-start justify-between mb-2">
                                                        <Badge className={getBadgeColor(course.level)}>
                                                            {t(course.level)}
                                                        </Badge>
                                                        <span className="text-sm text-muted-foreground">
                                                            {course.lessonsCount || 0} {t("lessons")}
                                                        </span>
                                                    </div>
                                                    <CardTitle className="text-xl">
                                                        {locale === "ar" ? course.title_ar : course.title_en}
                                                    </CardTitle>
                                                    <CardDescription className="font-arabic text-arabic-base mt-1">
                                                        {locale === "ar" ? course.title_en : course.title_ar}
                                                    </CardDescription>
                                                </CardHeader>
                                                <CardContent className="space-y-4">
                                                    <p className="text-sm text-muted-foreground">
                                                        {locale === "ar" ? course.description_ar : course.description_en}
                                                    </p>

                                                    {course.progress > 0 && (
                                                        <div>
                                                            <div className="flex justify-between text-sm mb-1">
                                                                <span className="text-muted-foreground">Progress</span>
                                                                <span className="text-primary font-semibold">
                                                                    {course.progress}%
                                                                </span>
                                                            </div>
                                                            <div className="w-full bg-muted rounded-full h-2">
                                                                <div
                                                                    className="bg-primary h-2 rounded-full"
                                                                    style={{ width: `${course.progress}%` }}
                                                                />
                                                            </div>
                                                        </div>
                                                    )}

                                                    <Link href={`/courses/${course._id}`}>
                                                        <Button
                                                            className="w-full"
                                                            variant={course.progress > 0 ? "default" : "outline"}
                                                        >
                                                            {course.progress > 0 ? t("continue") : t("start")}
                                                        </Button>
                                                    </Link>
                                                </CardContent>
                                            </Card>
                                        ))}
                                </div>
                            </TabsContent>
                        ))}
                    </Tabs>
                )}
            </div>
        </div>
    );
}
