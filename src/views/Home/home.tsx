import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
    DatabaseZap,
    Activity,
    FileCheck2,
} from "lucide-react";
import { useRef, useState } from "react";
import JsonForm from "./components/form";
import Processing from "./components/processing";
import { useNavigate } from "react-router-dom";
import * as path from "@/router/path";

export default function Home() {
    const [jsonData, setJsonData] = useState<string>("");
    const [error, setError] = useState<string>("")
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [isProcessing, setIsProcessing] = useState<boolean>(false);
    const navigate = useNavigate();
    // Handle file upload
    console.log(error)
    const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0]
        if (!file) return

        const reader = new FileReader()
        reader.onload = (e) => {
            const text = e.target?.result
            if (typeof text === "string") {
                try {
                    // parse json to string
                    JSON.parse(text)
                    setJsonData(text)
                    setError("")
                } catch {
                    setError("Invalid JSON file. Please upload valid JSON.")
                }
            }
        }
        reader.readAsText(file)
    }

    const triggerProcess = () => {
        setIsProcessing(true);
        setTimeout(() => {
            navigate(path.REPORT, {
                replace: true
            });
        }, 5000);
    }
    return (
        <div className="bg-background">
            <header className="bg-background border-b py-4 lg:py-6">
                <div className="container mx-auto px-6 lg:px-20 flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4 lg:gap-6">
                    <div className="flex items-center gap-4">
                        <Button variant="outline" size="icon" className="hidden lg:flex">
                            <DatabaseZap className="h-4 w-4" />
                            <span className="sr-only">Database</span>
                        </Button>
                        <div className="flex flex-col gap-0.5">
                            <h1 className="text-2xl font-bold text-foreground">Barb - e-navigator</h1>
                            <p className="text-base text-muted-foreground">TypeDB Healthcare Compliance Demo</p>
                        </div>
                    </div>
                    <Badge className="bg-green-600 text-primary-foreground hover:bg-green-700 w-fit">
                        <Activity className="mr-1 h-3 w-3" />
                        System Active
                    </Badge>
                </div>
            </header>

            <main className="px-6 py-8">
                <div className="mx-auto flex max-w-3xl justify-center">
                    <Card className="w-full">
                        <CardContent className="p-7">
                            <div className="flex flex-col items-center gap-6">
                                <div className="flex flex-col items-center gap-6 text-center">
                                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-sky-600">
                                        <FileCheck2 className="h-8 w-8 text-white" />
                                    </div>
                                    <div className="flex flex-col items-center gap-3">
                                        <h2 className="text-2xl font-bold text-black sm:text-3xl">
                                            NDIS Compliance Verification
                                        </h2>
                                        <p className="max-w-md text-sm text-gray-500">
                                            Experience the power of TypeDB for real-time healthcare
                                            compliance checking. Upload your NDIS invoice data and get
                                            instant verification results.
                                        </p>
                                    </div>
                                </div>

                                <Separator />

                                {
                                    isProcessing ? (
                                        <>
                                            <Processing />
                                        </>
                                    ) : (
                                        <>
                                            <JsonForm
                                                jsonData={jsonData}
                                                setJsonData={setJsonData}
                                                fileInputRef={fileInputRef as React.RefObject<HTMLInputElement>}
                                                handleFileSelect={handleFileSelect}
                                                triggerProcess={triggerProcess}
                                            />
                                        </>
                                    )
                                }
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </main>
        </div>
    );
}
