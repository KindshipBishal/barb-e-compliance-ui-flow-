

import {
  Activity,
  AlertCircle,
  CheckCheck,
  CircleCheck,
  CircleCheckBig,
  DatabaseZap,
  Download,
  FileCheck,
  FileLineChart,
  Info,
  NotepadText,
  Share2,
  Upload,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { compliaceDetails, complianceSections } from "@/constants/report";
import { Textarea } from "@/components/ui/textarea";
import { useRef, useState } from "react";
import Processing from "../Home/components/processing";
import { cn } from "@/lib/utils";
import ConfirmationCard from "./components/success";

const ComplianceRuleCard = ({ id, title, description, reasoning, showError, errorCount }: { id: string, title: string, description: string, reasoning: string, showError: boolean, errorCount: boolean }) => (
  <Card className={cn("bg-transparent",
    errorCount && showError && "border-red-500")}>
    <CardContent >
      <div className="flex flex-col gap-4 ">
        <div className="flex flex-col gap-1">
          {/* Mobile Layout */}
          <div className="flex flex-col gap-2 sm:hidden">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Badge variant="outline">{id}</Badge>
                <Badge className={cn("bg-green-600 text-primary-foreground hover:bg-green-700 whitespace-nowrap",
                  errorCount && showError && "bg-red-600 text-primary-foreground hover:bg-red-000")}>
                  {(errorCount && showError) ? "FAILED" : "PASSED"}
                </Badge>
              </div>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button aria-label="More info">
                      <Info className="h-4 w-4 text-muted-foreground" />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>More information about this rule.</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <p className="font-medium text-base">{title}</p>
          </div>

          {/* Tablet and Desktop Layout */}
          <div className="hidden sm:flex flex-wrap items-start justify-between gap-y-2 gap-x-2.5">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2">
              <Badge variant="outline">{id}</Badge>
              <p className="font-medium text-base">{title}</p>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button aria-label="More info">
                      <Info className="h-4 w-4 text-muted-foreground" />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>More information about this rule.</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <Badge className={cn("bg-green-600 text-primary-foreground hover:bg-green-700 whitespace-nowrap",
              errorCount && showError && "bg-red-600 text-primary-foreground hover:bg-red-000")}>
              {(errorCount && showError) ? "FAILED" : "PASSED"}
            </Badge>
          </div>

          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        <Alert>
          <AlertTitle className="font-medium text-foreground">Compliance Reasoning:</AlertTitle>
          <AlertDescription className="text-muted-foreground">{reasoning}</AlertDescription>
        </Alert>
      </div>
    </CardContent>
  </Card>
);

const RuleSection = (
  { title, subtitle, badgeText, failedBadgeText, rules, errorCount }: { title: string, subtitle: string, badgeText: string, failedBadgeText?: string, rules: any[], errorCount: boolean }) => (
  <div className="flex flex-col gap-4">
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 px-0 lg:px-1">
      <div className="space-y-0 lg:space-y-2">
        <h3 className="text-xl font-semibold text-card-foreground">{title}</h3>
        <p className="text-sm text-muted-foreground">{subtitle}</p>
      </div>
      <Badge variant="secondary" className="whitespace-nowrap">{errorCount ? failedBadgeText : badgeText}</Badge>
    </div>
    <div className="px-0 lg:px-1 flex flex-col gap-4 py-0">
      {rules.map((rule) => (
        <ComplianceRuleCard key={rule.id} {...rule} errorCount={errorCount} />
      ))}
    </div>
  </div>
);


const Report = () => {
  const sampleData = {
    "claim_id": "NDIS-2024-001234",
    "participant_id": "P123456789",
    "provider_id": "PROV-ABC123",
    "service_date": "2024-01-15",
    "line_items": [
      {
        "item_number": "01_011_0117_6_1",
        "description": "Assistance with personal care tasks",
        "quantity": 2,
        "unit_cost": 65.5,
        "total_cost": 131,
        "support_category": "Core Supports"
      }
    ],
    "total_claim_amount": 131,
    "invoice_number": "INV-2024-0156",
    "extracted_confidence": 0.98
  };

  const [jsonData, setJsonData] = useState<string>(JSON.stringify(sampleData, null, 2));
  const [error, setError] = useState<string>("")
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [errorCount, setErrorCount] = useState<boolean>(true);
  console.log(error)

  const setSampleJsonData = () => {
    fileInputRef.current?.click();
  };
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
      setIsProcessing(false);
      setErrorCount(!errorCount);
    }, 5000);
  }

  return (
    <>
      <div className="bg-gray-50">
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
        <main className="container mx-auto py-8 px-6 lg:px-20 space-y-5">
          {
            errorCount ? (
              <>
                <Accordion type="single" collapsible className="w-full bg-card rounded-xl border shadow-sm">
                  <AccordionItem value="item-1" className="border-none">
                    <div className="px-5 lg:px-7 py-3">
                      <AccordionTrigger className="no-underline hover:no-underline focus:no-underline">
                        <div className="flex flex-1 flex-col  text-left gap-2 cursor-pointer ">
                          <div className="flex items-center gap-2">
                            <NotepadText className="h-5 w-5 text-card-foreground" />
                            <h2 className="text-xl font-semibold text-card-foreground">NDIS Claim Data Input</h2>
                          </div>
                          <p className="text-sm text-muted-foreground lg:pl-0">
                            Paste your extracted PDF invoice data in JSON format for compliance verification
                          </p>
                        </div>
                      </AccordionTrigger>
                    </div>
                    <AccordionContent>

                      {isProcessing ? (
                        <>
                          <div className="w-full pb-5">
                            <Separator />
                            <div className="pt-5">
                              <Processing />
                            </div>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="px-5 lg:px-7 pb-5">
                            <div className="flex w-full flex-col gap-4 px-0 pb-6">
                              <Textarea
                                placeholder="Paste your NDIS claim JSON data here..."
                                className="h-56 font-mono"
                                value={jsonData}
                                onChange={(e) => setJsonData(e.target.value)}
                              />
                            </div>

                            <Separator />
                            <div className="mt-2 flex w-full flex-col-reverse items-start gap-2.5 px-0 pt-4 lg:flex-row lg:gap-4 ">
                              <input
                                type="file"
                                accept=".json"
                                ref={fileInputRef}
                                className="hidden"
                                onChange={handleFileSelect}
                              />
                              <Button
                                variant="outline"
                                onClick={setSampleJsonData}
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
                          </div>
                        </>
                      )}
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </>
            ) : (
              <>
                <ConfirmationCard />
              </>
            )
          }


          <Card className="w-full overflow-hidden">
            <CardContent className="pt-7 flex flex-col items-center gap-6">
              <div className="flex flex-col items-center gap-6 px-5 lg:px-7 text-center">
                <div className="h-16 w-16 rounded-full bg-sky-600 flex items-center justify-center">
                  <FileLineChart className="h-8 w-8 text-white" />
                </div>
                <div className="space-y-3">
                  <h2 className="text-3xl font-bold text-black">NDIS Transaction Compliance Report</h2>
                  <p className="text-sm text-gray-500">Comprehensive regulatory compliance verification</p>
                </div>
                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <Button variant="outline" onClick={() => { }}><Share2 className="mr-2 h-4 w-4" /> Share</Button>
                  <Button className="bg-sky-600 hover:bg-sky-700" onClick={() => { }}><Download className="mr-2 h-4 w-4" /> Download PDF</Button>
                </div>
                <p className="text-sm text-gray-500">Generated: 15 September 2025 at 02:08 pm</p>
              </div>

              <Separator />

              <div className="w-full px-0 lg:px-1 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 ">
                  <Card className="bg-gray-100">
                    <CardContent className="px-4 py-0  flex flex-col gap-2">
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-muted-foreground">Status</p>
                        <CheckCheck className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <p className="text-xl font-semibold text-card-foreground">
                        {errorCount ? compliaceDetails.nonCompliant.status : compliaceDetails.compliant.status}
                      </p>
                    </CardContent>
                  </Card>
                  <Card className="bg-gray-100">
                    <CardContent className="px-4 py-0 flex flex-col gap-2">
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-muted-foreground">Rules Checked</p>
                        <FileCheck className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <p className="text-xl font-semibold text-card-foreground">{errorCount ? compliaceDetails.nonCompliant.rulesChecked : compliaceDetails.compliant.rulesChecked}</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-gray-100">
                    <CardContent className="px-4 py-0 flex flex-col gap-2">
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-muted-foreground">Passed</p>
                        <CircleCheckBig className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <p className="text-xl font-semibold text-card-foreground"> {errorCount ? compliaceDetails.nonCompliant.passed : compliaceDetails.compliant.passed}</p>
                    </CardContent>
                  </Card>
                </div>
                <Alert className={`${errorCount && "border-red-500"}`}>
                  {
                    errorCount ? (
                      <AlertCircle className="h-4 w-4" color="red" />
                    ) : (
                      <>
                        <CircleCheck className="h-4 w-4" />
                      </>
                    )
                  }
                  <AlertTitle className={`${errorCount ? "text-red-500" : "text-muted-foreground"}`}>All Compliance Checks {errorCount ? "Did Not Passed" : "Passed"}</AlertTitle>
                  <AlertDescription className={`${errorCount ? "text-red-500" : "text-muted-foreground"}`}>
                    This transaction {errorCount && "doesn't"} meets all NDIS regulatory requirements with transparent verification.
                  </AlertDescription>
                </Alert>
              </div>

              <Separator />

              <div className="w-full px-0 lg:px-1 space-y-6 py-0">
                {complianceSections.map((section: any, index: number) => (
                  <>
                    <RuleSection key={section.title} {...section} errorCount={errorCount} />
                    {index < complianceSections.length - 1 && <Separator />}
                  </>
                ))}
              </div>

              <Separator />

              {errorCount && (
                <>

                  <div className="w-full px-0 lg:px-1 flex flex-col gap-4">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div className="flex items-center gap-2">
                        <NotepadText className="h-5 w-5 text-card-foreground" />
                        <h3 className="text-xl font-semibold text-card-foreground">Barb e-navigator Knowledge Graph Analysis</h3>
                      </div>
                      <div className="flex items-center gap-4">
                        <Button variant="outline" size="icon" aria-label="Share Graph">
                          <Share2 className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="icon" aria-label="Download Graph">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <div className="w-full aspect-[16/10] lg:aspect-[1224/665] relative bg-muted rounded-lg flex items-center justify-center overflow-hidden">
                      <img src="/graph.png" alt="Knowledge Graph Placeholder" className="object-cover" />
                      {/* <div className="answers-outer-container">
                    <div className="answers-container answers-structure-container">
                      <div id="structureView"
                      //  ref={graphViewRef}
                      ></div>
                    </div>
                  </div> */}
                    </div>
                  </div>

                  <div className="w-full px-0 lg:px-1">
                    <Card className="bg-transparent py-0 ">
                      <CardContent className="p-5">
                        <p className="text-sm text-muted-foreground">
                          Interactive visualization showing the relationships between participant data, service providers, compliance rules, and regulatory requirements analyzed through Barb e-navigator&apos;s knowledge graph engine.
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </main>
      </div>
    </>
  )
}

export default Report;