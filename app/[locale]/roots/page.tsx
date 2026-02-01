"use client";

import { useTranslations } from "next-intl";
import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Book, Bookmark, ExternalLink, Loader2 } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function RootsPage() {
    const t = useTranslations("roots");
    const [searchQuery, setSearchQuery] = useState("");
    const [roots, setRoots] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRoots = async () => {
            setLoading(true);
            try {
                const res = await fetch(`/api/roots${searchQuery ? `?q=${encodeURIComponent(searchQuery)}` : ""}`);
                const data = await res.json();
                setRoots(data);
            } catch (err) {
                console.error("Failed to fetch roots", err);
            } finally {
                setLoading(false);
            }
        };

        const timer = setTimeout(fetchRoots, 300);
        return () => clearTimeout(timer);
    }, [searchQuery]);

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="max-w-4xl mx-auto space-y-8">
                {/* Header & Search */}
                <div className="text-center space-y-4">
                    <h1 className="text-4xl font-bold text-foreground font-arabic rtl:text-5xl">
                        {t("title")}
                    </h1>
                    <div className="relative max-w-2xl mx-auto">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground rtl:left-auto rtl:right-3" />
                        <Input
                            placeholder={t("searchPlaceholder")}
                            className="pl-10 h-12 text-lg rtl:pl-3 rtl:pr-10"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>

                {/* Categories/Tags (Optional UI enhancement) */}
                <div className="flex flex-wrap gap-2 justify-center">
                    {["Theology", "Law", "Nature", "Guidance", "Humanity"].map((tag) => (
                        <Badge key={tag} variant="secondary" className="cursor-pointer hover:bg-primary hover:text-white transition-colors">
                            {tag}
                        </Badge>
                    ))}
                </div>

                {/* Results Grid */}
                {loading ? (
                    <div className="flex justify-center py-20">
                        <Loader2 className="h-12 w-12 animate-spin text-primary" />
                    </div>
                ) : (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {roots.map((root) => (
                            <Card key={root._id} className="group hover:border-primary transition-all hover:shadow-md cursor-pointer">
                                <Link href={`/roots/${root._id}`}>
                                    <CardHeader className="text-center pb-2">
                                        <span className="text-5xl font-arabic text-primary mb-2 block group-hover:scale-110 transition-transform">
                                            {root.rootArabic}
                                        </span>
                                        <CardTitle className="text-lg text-muted-foreground italic">
                                            {root.transliteration}
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="flex flex-wrap gap-1 justify-center">
                                            {(root.meanings_en || []).map((m: string) => (
                                                <Badge key={m} variant="outline" className="text-xs bg-accent/5">
                                                    {m}
                                                </Badge>
                                            ))}
                                        </div>
                                        <div className="flex justify-between items-center text-sm border-t pt-4">
                                            <span className="text-muted-foreground flex items-center gap-1 font-arabic">
                                                <Book className="h-4 w-4" /> {root.semanticTags?.join(", ")}
                                            </span>
                                            <Button variant="ghost" size="sm" className="h-8 gap-1">
                                                Details <ExternalLink className="h-3 w-3" />
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Link>
                            </Card>
                        ))}
                    </div>
                )}

                {/* Empty State / No Results placeholder */}
                {!loading && roots.length === 0 && (
                    <div className="text-center py-20 opacity-50">
                        <Search className="h-12 w-12 mx-auto mb-4" />
                        <p>No roots found for your query.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
