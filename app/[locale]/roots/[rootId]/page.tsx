"use client";

import { use, useState, useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Book, Bookmark, Share2, PlayCircle, Layers, Quote, Loader2 } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function RootDetailPage({ params }: { params: Promise<{ rootId: string }> }) {
    const { rootId } = use(params);
    const t = useTranslations("roots");
    const locale = useLocale();
    const [rootData, setRootData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRootData = async () => {
            try {
                const res = await fetch(`/api/roots/${rootId}`);
                const data = await res.json();
                setRootData(data);
            } catch (err) {
                console.error("Failed to fetch root data", err);
            } finally {
                setLoading(false);
            }
        };
        fetchRootData();
    }, [rootId]);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
        );
    }

    if (!rootData) {
        return (
            <div className="container mx-auto px-4 py-8 text-center">
                <h1 className="text-2xl font-bold">Root not found</h1>
                <Link href="/roots">
                    <Button variant="link">Back to roots</Button>
                </Link>
            </div>
        );
    }

    const meanings = locale === "ar" ? rootData.meanings_ar : rootData.meanings_en;
    const notes = locale === "ar" ? rootData.notes_ar : rootData.notes_en;
    const derivedWords = rootData.derivedWords || [];

    return (
        <div className="container mx-auto px-4 py-8 max-w-6xl">
            <div className="grid lg:grid-cols-3 gap-8">

                {/* Left Column: Root Overview */}
                <div className="lg:col-span-1 space-y-6">
                    <Card className="border-primary/20 shadow-md sticky top-24">
                        <CardHeader className="text-center">
                            <div className="text-7xl font-arabic text-primary mb-4">{rootData.rootArabic}</div>
                            <CardTitle className="text-2xl italic text-muted-foreground">{rootData.transliteration}</CardTitle>
                            <div className="flex flex-wrap gap-2 justify-center mt-4">
                                {(rootData.semanticTags || []).map((tag: string) => (
                                    <Badge key={tag} variant="secondary">{tag}</Badge>
                                ))}
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-2">
                                <h3 className="font-semibold text-primary/80">{t("meanings") || "Meanings"}</h3>
                                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                                    {(meanings || []).map((m: string) => (
                                        <li key={m}>{m}</li>
                                    ))}
                                </ul>
                            </div>
                            {notes && (
                                <div className="space-y-2">
                                    <h3 className="font-semibold text-primary/80">Linguistic Note</h3>
                                    <p className="text-sm leading-relaxed text-muted-foreground">
                                        {notes}
                                    </p>
                                </div>
                            )}
                            <div className="flex gap-2">
                                <Button className="flex-1 bg-primary gap-2">
                                    <Bookmark className="h-4 w-4" /> {t("saveRoot")}
                                </Button>
                                <Button variant="outline" className="flex-1 gap-2">
                                    <PlayCircle className="h-4 w-4" /> {t("practiceQuiz")}
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Right Column: Derived Forms & Occurrences */}
                <div className="lg:col-span-2 space-y-8">

                    {/* Derived Forms */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-2 text-2xl font-bold">
                            <Layers className="h-6 w-6 text-accent" />
                            <h2>{t("derivedForms")}</h2>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-4">
                            {derivedWords.map((word: any, i: number) => (
                                <Card key={i} className="hover:bg-accent/5 transition-colors">
                                    <CardHeader className="p-4">
                                        <div className="flex justify-between items-start">
                                            <span className="text-3xl font-arabic text-foreground">{word.wordArabic}</span>
                                            <Badge variant="outline" className="font-mono text-[10px]">{word.pattern}</Badge>
                                        </div>
                                        <CardTitle className="text-base mt-2">{word.transliteration}</CardTitle>
                                        <CardDescription>
                                            {locale === "ar" ? word.meanings_ar?.join(", ") : word.meanings_en?.join(", ")}
                                        </CardDescription>
                                    </CardHeader>
                                </Card>
                            ))}
                            {derivedWords.length === 0 && (
                                <p className="text-muted-foreground">No derived forms found in the database.</p>
                            )}
                        </div>
                    </section>

                    {/* Occurrences */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-2 text-2xl font-bold">
                            <Quote className="h-6 w-6 text-accent" />
                            <h2>{t("occurrences")}</h2>
                        </div>
                        <div className="space-y-4">
                            {derivedWords.flatMap((word: any) => word.examples || []).map((occ: any, i: number) => (
                                <Card key={i} className="border-l-4 border-l-primary overflow-hidden">
                                    <CardHeader className="bg-muted/30 pb-2">
                                        <div className="flex justify-between items-center text-sm font-semibold">
                                            <span>Surah {occ.surah}, Ayah {occ.ayah}</span>
                                            <Button variant="ghost" size="sm" className="h-7 text-primary">View Context</Button>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="pt-4 space-y-3">
                                        <p className="text-2xl text-right font-arabic">
                                            {occ.snippet_ar}
                                        </p>
                                        <p className="text-muted-foreground border-t pt-2 italic text-sm">
                                            {occ.snippet_en}
                                        </p>
                                    </CardContent>
                                </Card>
                            ))}
                            {derivedWords.every((word: any) => !word.examples || word.examples.length === 0) && (
                                <p className="text-muted-foreground">No Quranic occurrences found in the database for this root.</p>
                            )}
                        </div>
                    </section>

                </div>
            </div>
        </div>
    );
}
