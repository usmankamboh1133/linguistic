"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { BookOpen, FileText, Languages, MessageSquare, Sparkles, Target } from "lucide-react";

export default function LandingPage() {
    const t = useTranslations("landing");

    const features = [
        {
            icon: BookOpen,
            title: t("features.rootExplorer.title"),
            description: t("features.rootExplorer.description"),
        },
        {
            icon: FileText,
            title: t("features.morphology.title"),
            description: t("features.morphology.description"),
        },
        {
            icon: Languages,
            title: t("features.syntax.title"),
            description: t("features.syntax.description"),
        },
        {
            icon: Target,
            title: t("features.quizzes.title"),
            description: t("features.quizzes.description"),
        },
        {
            icon: Sparkles,
            title: t("features.vocabulary.title"),
            description: t("features.vocabulary.description"),
        },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-b from-background via-primary/5 to-background">
            {/* Hero Section */}
            <section className="container mx-auto px-4 py-20 text-center">
                <div className="max-w-4xl mx-auto space-y-8">
                    <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                        {t("hero.title")}
                    </h1>
                    <p className="text-2xl md:text-3xl text-accent font-semibold">
                        {t("hero.subtitle")}
                    </p>
                    <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                        {t("hero.description")}
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-wrap gap-4 justify-center pt-8">
                        <Link href="/dashboard">
                            <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8">
                                {t("hero.cta.start")}
                            </Button>
                        </Link>
                        <Link href="/roots">
                            <Button size="lg" variant="outline" className="text-lg px-8">
                                {t("hero.cta.explore")}
                            </Button>
                        </Link>
                        <Link href="/quizzes">
                            <Button size="lg" variant="secondary" className="text-lg px-8">
                                {t("hero.cta.quiz")}
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="container mx-auto px-4 py-16">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                    {features.map((feature, index) => (
                        <Card
                            key={index}
                            className="border-2 hover:border-primary/50 transition-all hover:shadow-lg hover:-translate-y-1"
                        >
                            <CardHeader>
                                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                                    <feature.icon className="w-6 h-6 text-primary" />
                                </div>
                                <CardTitle className="text-xl">{feature.title}</CardTitle>
                                <CardDescription className="text-base">
                                    {feature.description}
                                </CardDescription>
                            </CardHeader>
                        </Card>
                    ))}
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t mt-20">
                <div className="container mx-auto px-4 py-8 text-center text-sm text-muted-foreground">
                    <p>© 2024 Qur'anic Linguistics Academy. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}
