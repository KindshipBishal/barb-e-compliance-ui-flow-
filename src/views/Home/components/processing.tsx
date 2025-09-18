import { useEffect, useState } from "react"
import { Progress } from "@/components/ui/progress"
import { TextSearch } from "lucide-react"

const Processing = () => {
    const [progress, setProgress] = useState(0)

    useEffect(() => {
        let value = 0
        const interval = setInterval(() => {
            value += 2 // increase by 2% each step
            if (value > 100) {
                clearInterval(interval)
                value = 100
            }
            setProgress(value)
        }, 100) // every 100ms → ~5s total (100/2 * 100ms = 5000ms)

        return () => clearInterval(interval)
    }, [])

    return (
        <>
            <div className="flex flex-col gap-5 px-5 lg:px-9 w-full">
                <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                        <TextSearch className="h-5 w-5 text-foreground" />
                        <h3 className="text-xl font-semibold text-card-foreground">
                            Processing Started
                        </h3>
                    </div>
                    <p className="text-sm text-muted-foreground">
                        TypeDB is analyzing the NDIS claim data...
                    </p>
                </div>

                <div className="flex flex-col gap-3">
                    <Progress
                        value={progress}
                        aria-label={`Processing progress at ${progress}%`}
                    />
                    <p className="text-sm text-muted-foreground">{progress}%</p>
                </div>
            </div>
        </>
    )
}

export default Processing
