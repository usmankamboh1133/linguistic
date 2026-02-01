"use client";

import { useTranslations } from "next-intl";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BookOpen, Construction } from "lucide-react";

export default function SyntaxPage() {
    return (
        <div className="container mx-auto px-4 py-16 text-center">
            <div className="max-w-2xl mx-auto space-y-6">
                <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto">
                    <Construction className="h-10 w-10 text-primary" />
                </div>
                <h1 className="text-4xl font-bold">Syntax Lab (Naḥw)</h1>
                <p className="text-xl text-muted-foreground">
                    Our advanced grammatical parsing lab is currently under development.
                    Soon you will be able to interactively parse Quranic verses and master Arabic sentence structure.
                </p>
                <Card className="border-dashed">
                    <CardHeader>
                        <CardTitle>Coming Soon</CardTitle>
                        <CardDescription>Estimated release: Q2 2026</CardDescription>
                    </CardHeader>
                    <CardContent className="text-left">
                        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                            <li>Interactive I'rab (Parsing) Simulator</li>
                            <li>Sentence Structure Visualizer</li>
                            <li>Case Ending Mastery Trainer</li>
                            <li>Quranic Syntax Database</li>
                        </ul>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
