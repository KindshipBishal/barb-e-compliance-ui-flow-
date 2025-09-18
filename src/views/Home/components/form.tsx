import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import {
    NotepadText,
    Upload,
    CircleCheck,
} from "lucide-react";
const JsonForm = ({
    jsonData,
    setJsonData,
    fileInputRef,
    handleFileSelect,
    triggerProcess
}: { jsonData: string, setJsonData: (value: string) => void, fileInputRef: React.RefObject<HTMLInputElement>, handleFileSelect: (event: React.ChangeEvent<HTMLInputElement>) => void, triggerProcess: () => void }) => {
    return (
        <>
            <div className="flex w-full flex-col gap-4 px-0 lg:px-7">
                <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                        <NotepadText className="h-5 w-5 text-card-foreground" />
                        <h3 className="text-xl font-semibold text-card-foreground">
                            NDIS Claim Data Input
                        </h3>
                    </div>
                    <p className="text-sm text-muted-foreground">
                        Paste your extracted PDF invoice data in JSON format for
                        compliance verification
                    </p>
                </div>
                <Textarea
                    placeholder="Paste your NDIS claim JSON data here..."
                    className="h-56 font-mono"
                    value={jsonData}
                    onChange={(e) => setJsonData(e.target.value)}
                />
            </div>

            <Separator />
            <div className="flex w-full flex-col-reverse items-start gap-2.5 px-0 lg:flex-row lg:gap-4 lg:px-7">
                <input
                    type="file"
                    accept=".json"
                    ref={fileInputRef}
                    className="hidden"
                    onChange={handleFileSelect}
                />
                <Button
                    variant="outline"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full lg:w-auto cursor-pointer"
                >
                    <Upload className="mr-2 h-4 w-4" />
                    Load Sample Data
                </Button>
                <Button
                    disabled={!jsonData}
                    onClick={triggerProcess}
                    className="w-full bg-sky-600 hover:bg-sky-600 lg:w-auto cursor-pointer"
                >
                    <CircleCheck className="mr-2 h-4 w-4" />
                    Analyze with TypeDB
                </Button>
            </div>
        </>
    )
}

export default JsonForm