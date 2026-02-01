"use client";

import { useTranslations } from "next-intl";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Sparkles, Construction } from "lucide-react";

export default function BalaghahPage() {
    return (
        <div className="container mx-auto px-4 py-16 text-center">
            <div className="max-w-2xl mx-auto space-y-6">
                <div className="bg-amber-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto">
                    <Sparkles className="h-10 w-10 text-amber-600" />
                </div>
                <h1 className="text-4xl font-bold">Rhetoric Module (Balāghah)</h1>
                <p className="text-xl text-muted-foreground">
                    Master the linguistic beauty and eloquence of the Holy Quran through our upcoming Rhetoric module.
                </p>
                <Card className="border-dashed">
                    <CardHeader>
                        <CardTitle>Concept Exploration</CardTitle>
                        <CardDescription>In Development</CardDescription>
                    </CardHeader>
                    <CardContent className="text-left">
                        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                            <li>Study of Similes and Metaphors in Quran</li>
                            <li>Understanding Word Choice and Precision</li>
                            <li>Rhetorical Devices and Their Meanings</li>
                            <li>Interactive Beauty Analysis</li>
                        </ul>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
