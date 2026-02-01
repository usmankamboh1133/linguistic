"use client";

import { useTranslations, useLocale } from "next-intl";
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, Layers, Search, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import Link from "next/link";

export default function MorphologyPage() {
    const t = useTranslations("common");
    const locale = useLocale();
    const [patterns, setPatterns] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        const fetchPatterns = async () => {
            try {
                const res = await fetch("/api/morphology/patterns");
                const data = await res.json();
                setPatterns(data);
            } catch (err) {
                console.error("Failed to fetch patterns", err);
            } finally {
                setLoading(false);
            }
        };
        fetchPatterns();
    }, []);

    const filteredPatterns = patterns.filter(p =>
        p.pattern.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[calc(100vh-64px)]">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-4xl font-bold text-foreground">Morphology Trainer</h1>
                    <p className="text-muted-foreground">Master the weight and patterns (wazn) of Arabic words</p>
                </div>
                <div className="relative w-full md:w-64">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search patterns..."
                        className="pl-8"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPatterns.map((p) => (
                    <Card key={p.pattern} className="group hover:border-primary transition-all">
                        <CardHeader className="pb-2">
                            <div className="flex justify-between items-start">
                                <Badge variant="secondary" className="font-mono tracking-widest text-lg px-3 py-1">
                                    {p.pattern}
                                </Badge>
                                <span className="text-xs text-muted-foreground">{p.count} words</span>
                            </div>
                            <CardTitle className="mt-4 text-3xl font-arabic text-primary">
                                {p.example}
                            </CardTitle>
                            <CardDescription>
                                Common pattern used in {p.count} words in our database.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Link href={`/roots?pattern=${p.pattern}`}>
                                <Button variant="ghost" className="w-full justify-between group-hover:bg-primary/5">
                                    View examples <ArrowRight className="h-4 w-4" />
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {filteredPatterns.length === 0 && (
                <div className="text-center py-20">
                    <Layers className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-20" />
                    <p className="text-muted-foreground">No patterns found matching your search.</p>
                </div>
            )}
        </div>
    );
}

function Button({ children, className, variant, ...props }: any) {
    const base = "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 h-9 px-4 py-2";
    const variants: any = {
        ghost: "hover:bg-accent hover:text-accent-foreground",
    };
    return (
        <button className={`${base} ${variants[variant]} ${className}`} {...props}>
            {children}
        </button>
    );
}
